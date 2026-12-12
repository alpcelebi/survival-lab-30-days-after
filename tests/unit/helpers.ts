/** Shared test helpers (not a test file: excluded by the *.test.ts include pattern). */
import * as G from '../../src/game/engine/game';
import { EVENT_MAP } from '../../src/game/events';
import type { Choice, Difficulty, GameState, ScenarioId } from '../../src/game/models/types';

export const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/** Enabled + visible choices of the current event. */
export function availableChoices(s: GameState): Choice[] {
  const ev = EVENT_MAP[s.currentEventId!];
  return ev.choices.filter((c) => { const st = G.choiceStatus(s, c); return st.visible && st.enabled; });
}

/** Returns a state positioned on the morning of `day` (stats refilled, nothing else touched). */
export function morningOf(day: number, difficulty: Difficulty = 'story', seed = 42, scenario: ScenarioId = 'city'): GameState {
  const s = G.newGame(difficulty, seed, scenario);
  s.day = day;
  return s;
}

/**
 * Plays one full day with the public API. `pick` returns a choice id from the available choices.
 * Returns the state after nextDay (or the ended state).
 */
export function playDay(s: GameState, pick: (s: GameState, opts: Choice[]) => string = (_s, o) => o[0].id, camp: G.CampAction = { type: 'rest' }): GameState {
  s = G.beginDay(s);
  s = G.choose(s, pick(s, availableChoices(s)));
  s = G.continueFromOutcome(s);
  if (s.phase === 'ended') return s;
  s = G.campAction(s, camp);
  s = G.endDay(s);
  if (s.phase === 'ended') return s;
  return G.nextDay(s);
}

/** Keeps vital stats topped up so content-driven tests never die by accident. */
export function heal(s: GameState): GameState {
  const n = clone(s);
  n.stats = { health: 100, food: 100, water: 100, energy: 100, morale: 100 };
  return n;
}
