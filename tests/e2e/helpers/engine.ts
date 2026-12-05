/**
 * Node-side helpers that use the REAL game engine (src/game) to build valid GameState
 * saves for injection into the browser. Nothing here is mocked: states are produced by
 * the same pure transitions the UI calls (newGame/beginDay/choose/...).
 */
import * as G from '../../../src/game/engine/game';
import { EVENT_MAP } from '../../../src/game/events';
import type { CharacterId, Difficulty, EndingId, GameState, ItemId } from '../../../src/game/models/types';
import { ENDING_TEXTS } from '../../../src/game/endings/endingTexts';

export { G, EVENT_MAP, ENDING_TEXTS };
export type { GameState, EndingId };

/** Index (among *visible* choices, i.e. as rendered in the UI) of the first enabled choice. */
export function firstEnabledVisibleIndex(s: GameState): number {
  const ev = EVENT_MAP[s.currentEventId!];
  const visible = ev.choices.map((c) => ({ c, st: G.choiceStatus(s, c) })).filter((x) => x.st.visible);
  const i = visible.findIndex((x) => x.st.enabled);
  if (i < 0) throw new Error(`no enabled choice on ${ev.id}`);
  return i;
}

/** Choice id the UI policy "click first enabled choice" would pick. */
export function firstEnabledChoiceId(s: GameState): string {
  const ev = EVENT_MAP[s.currentEventId!];
  const visible = ev.choices.filter((c) => G.choiceStatus(s, c).visible);
  return visible[firstEnabledVisibleIndex(s)].id;
}

/**
 * Plays the engine with a simple, UI-reproducible policy:
 * first enabled choice, camp action "rest", end day, next day.
 * `keepAlive` tops stats up each morning (used only to build late-game fixtures quickly).
 */
export function playTo(opts: { seed: number; difficulty: Difficulty; untilDay: number; keepAlive?: boolean }): GameState {
  let s = G.newGame(opts.difficulty, opts.seed);
  s.startedAt = 1_700_000_000_000;
  for (let guard = 0; guard < 1000; guard++) {
    if (s.phase === 'morning') {
      if (s.day >= opts.untilDay) return s;
      if (opts.keepAlive) s = { ...s, stats: { health: 80, food: 70, water: 70, energy: 70, morale: 70 } };
      s = G.beginDay(s);
    } else if (s.phase === 'event') s = G.choose(s, firstEnabledChoiceId(s));
    else if (s.phase === 'outcome') s = G.continueFromOutcome(s);
    else if (s.phase === 'camp') { s = G.campAction(s, { type: 'rest' }); s = G.endDay(s); }
    else if (s.phase === 'night') s = G.nextDay(s);
    else return s; // ended
  }
  throw new Error('playTo guard exceeded');
}

/** Plays the policy to the end, returning the final state (ending or game over). */
export function playToEnd(seed: number, difficulty: Difficulty): GameState {
  return playTo({ seed, difficulty, untilDay: 999 });
}

const meet = (s: GameState, id: CharacterId, rel: number) => {
  s.characters[id] = { ...s.characters[id], rel, trust: Math.max(s.characters[id].trust, 60), state: 'ally', lastSeenDay: s.day };
};
const addFlag = (s: GameState, ...f: string[]) => { s.flags = [...new Set([...s.flags, ...f])]; };
const delFlag = (s: GameState, ...f: string[]) => { s.flags = s.flags.filter((x) => !f.includes(x)); };

/** Final-event choice id (main_departure) that leads to each ending. */
export const ENDING_CHOICE: Record<EndingId, string> = {
  newBeginning: 'north', guardian: 'guard', evacuation: 'go_evac', lostSignal: 'go_evac', community: 'stay_camp', lone: 'stay_alone',
};

/**
 * A valid Day-30 MORNING save whose world state (flags, items, relationships, helped)
 * satisfies exactly the requirements of the requested ending's final choice.
 */
export function day30StateFor(ending: EndingId, seed = 4242): GameState {
  const s = playTo({ seed, difficulty: 'survivor', untilDay: 30, keepAlive: true });
  if (s.day !== 30 || s.phase !== 'morning') throw new Error(`fixture not at day 30 morning: ${s.day} ${s.phase}`);
  s.stats = { health: 80, food: 70, water: 70, energy: 70, morale: 70 };
  // Neutral baseline: remove everything that could unlock a different ending.
  delFlag(s, 'truth_found', 'radio_repaired', 'true_route', 'camp_member', 'camp_banned', 'final_evac', 'final_community', 'final_alone', 'final_guardian', 'final_newBeginning');
  s.helped = [];
  const inv: Partial<Record<ItemId, number>> = { ...s.inventory };
  delete inv.compass; delete inv.evacMap;
  s.inventory = inv;
  switch (ending) {
    case 'newBeginning':
      addFlag(s, 'truth_found', 'radio_repaired', 'true_route');
      meet(s, 'iris', 45);
      s.inventory = { ...s.inventory, compass: 1 };
      break;
    case 'guardian':
      s.helped = ['nadia', 'kai', 'novaks', 'teo'] as CharacterId[];
      break;
    case 'evacuation':
      addFlag(s, 'true_route');
      break;
    case 'lostSignal':
      break;
    case 'community':
      addFlag(s, 'camp_member');
      meet(s, 'marta', 40);
      break;
    case 'lone':
      break;
  }
  return s;
}

/** Sanity: applying the intended final choice to the fixture in the engine yields the ending. */
export function engineEndingFor(state: GameState, choiceId: string): EndingId | null {
  let s = G.beginDay(state);
  if (s.currentEventId !== 'main_departure') throw new Error(`day 30 event is ${s.currentEventId}`);
  s = G.choose(s, choiceId);
  s = G.continueFromOutcome(s);
  return s.ending;
}

/** A state in the OUTCOME phase with health 0, so "Continue" leads to game over. */
export function dyingOutcomeState(seed = 777): GameState {
  let s = playTo({ seed, difficulty: 'survivor', untilDay: 4, keepAlive: true });
  s = G.beginDay(s);
  s = G.choose(s, firstEnabledChoiceId(s));
  s.stats = { ...s.stats, health: 0, food: 0 };
  return s;
}

/** A CAMP-phase state on the brink: ending the day kills the player (night consumption). */
export function brinkCampState(seed = 778): GameState {
  let s = playTo({ seed, difficulty: 'nightmare', untilDay: 3, keepAlive: true });
  s = G.beginDay(s);
  s = G.choose(s, firstEnabledChoiceId(s));
  s = G.continueFromOutcome(s);
  s.stats = { health: 1, food: 0, water: 0, energy: 0, morale: 0 };
  s.shelter = { id: 'none', safety: 0, condition: 0, comfort: 0, protection: 0 };
  s.weather = 'storm';
  return s;
}
