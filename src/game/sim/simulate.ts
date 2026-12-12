/**
 * Headless campaign simulator used for balancing and ending-reachability tests.
 * Bots are simple heuristic policies; they are NOT a model of real human players.
 */
import * as G from '../engine/game';
import { EVENT_MAP } from '../events';
import { ITEMS } from '../items/items';
import type { Choice, Difficulty, EndingId, GameState, ItemId, ScenarioId, StatKey } from '../models/types';
import { Rng } from '../utils/rng';

export type Strategy = 'random' | 'resource' | 'relationship' | 'riskAverse' | 'explore' | 'goal';

export interface SimResult {
  scenario: ScenarioId;
  seed: number; difficulty: Difficulty; strategy: Strategy; target?: EndingId;
  ending: EndingId | null; died: boolean; day: number; score: number;
  events: string[]; choices: string[]; exhausted: StatKey[]; invalidInventory: boolean;
}

const statSum = (d: Partial<Record<StatKey, number>> = {}) => Object.values(d).reduce((a, b) => a + (b as number), 0);

const TARGET_FLAGS: Record<EndingId, string[]> = {
  evacuation: ['true_route', 'final_evac', 'radio_repaired', 'map_restored'],
  lostSignal: ['final_evac', 'false_route'],
  community: ['camp_member', 'final_community', 'promise_kept_marta'],
  guardian: ['final_guardian', 'novaks_sheltered', 'kai_companion'],
  lone: ['final_alone'],
  newBeginning: ['final_newBeginning', 'truth_found', 'radio_repaired', 'journal_found', 'true_route'],
  islandRescue: ['final_isl_signal', 'signal_fire', 'radio_fixed', 'ship_seen'],
  islandRaft: ['final_isl_raft', 'raft_built', 'raft_sail', 'raft_planned'],
  islandCastaway: ['final_isl_wait'],
  blizzardSafeZone: ['final_bz_march', 'route_known'],
  blizzardAirlift: ['final_bz_signal', 'radio_contact', 'radio_fixed'],
  blizzardThaw: ['final_bz_stay'],
  marsAscent: ['final_mars_launch', 'mav_found', 'mav_repaired', 'mav_fueled', 'ice_mined'],
  marsRescue: ['final_mars_ship', 'earth_contact', 'dish_repaired'],
  marsLastLog: ['final_mars_hold'],
};
const AVOID: Partial<Record<EndingId, string[]>> = { lostSignal: ['true_route'], community: ['camp_banned'] };

function scoreChoice(s: GameState, c: Choice, strat: Strategy, rng: Rng, target?: EndingId): number {
  const e = c.effect;
  const st = e.stats ?? {};
  let v = 0;
  // Every bot cares about survival when resources are critical.
  for (const k of ['health', 'food', 'water', 'energy'] as StatKey[]) {
    const need = s.stats[k] < 30 ? 2.5 : s.stats[k] < 50 ? 1.2 : 0.5;
    v += (st[k] ?? 0) * need;
  }
  v += (st.morale ?? 0) * 0.4;
  const items = Object.entries(e.addItems ?? {}).reduce((a, [, q]) => a + (q as number), 0) - Object.values(e.removeItems ?? {}).reduce((a, q) => a + (q as number), 0);
  const rel = statSum(e.rel as never);
  const risk = c.risk ? G.riskOf(s, c) : 0;
  switch (strat) {
    case 'random': return rng.next();
    case 'resource': v += items * 6 + statSum(st) * 0.3; break;
    case 'relationship': v += rel * 1.5 + (e.helped?.length ?? 0) * 25; break;
    case 'riskAverse': v -= risk * 60 + (c.tags?.includes('risky') ? 15 : 0); break;
    case 'explore': v += (e.discover?.length ?? 0) * 15 + (e.moveTo ? 8 : 0) + (c.tags?.includes('explore') ? 12 : 0) + items * 3; break;
    case 'goal': {
      const want = TARGET_FLAGS[target ?? 'evacuation'];
      v += (e.setFlags ?? []).filter((f) => want.includes(f)).length * 60;
      v -= (e.setFlags ?? []).filter((f) => AVOID[target ?? 'evacuation']?.includes(f)).length * 80;
      if (target === 'guardian' || target === 'newBeginning') v += (e.helped?.length ?? 0) * 30 + rel;
      if (target === 'community') v += (e.rel?.marta ?? 0) * 2;
      if (target === 'newBeginning') v += (e.rel?.iris ?? 0) * 2 + (e.addItems?.radioPart ? 50 : 0) + (e.addItems?.compass ? 30 : 0);
      if (target === 'evacuation') v += (e.addItems?.radioPart ? 40 : 0);
      v += items * 2 - risk * 20;
      break;
    }
  }
  return v + rng.next() * 4;
}

/** Sensible consumable use, as a reasonable player would do it. */
function autoUseItems(s: GameState): GameState {
  const rules: [StatKey, number, ItemId[]][] = [
    ['health', 45, ['firstAid', 'bandage', 'painkillers']],
    ['water', 40, ['waterPack', 'waterBottle', 'oxygenCanister', 'coconut', 'thermos', 'purifyTabs']],
    ['food', 40, ['cannedFood', 'ration', 'fish', 'driedFruit', 'coconut', 'energyBar']],
    ['energy', 25, ['energyBar', 'powerCell', 'thermos', 'painkillers']],
  ];
  for (const [k, th, ids] of rules) {
    let guard = 0;
    while (s.stats[k] < th && guard++ < 4) {
      const id = ids.find((i) => (s.inventory[i] ?? 0) > 0 && ITEMS[i].use);
      if (!id) break;
      s = G.useItem(s, id);
    }
  }
  return s;
}

function campChoice(s: GameState, strat: Strategy, rng: Rng): G.CampAction {
  if (strat === 'random') return [{ type: 'rest' }, { type: 'scavenge' }, { type: 'reflect' }, { type: 'repair' }][Math.floor(rng.next() * 4)] as G.CampAction;
  if (s.shelter.condition < 30 && s.shelter.id !== 'none') return { type: 'repair' };
  const better = G.unlockedShelters(s).find((id) => id !== s.shelter.id && s.shelter.condition < 25);
  if (better) return { type: 'relocate', to: better };
  if (s.stats.energy < 35) return { type: 'rest' };
  if (s.stats.morale < 30) return { type: 'reflect' };
  if ((s.stats.food < 55 || s.stats.water < 55) && s.stats.energy >= 30) return { type: 'scavenge' };
  return s.stats.energy < 70 ? { type: 'rest' } : { type: 'scavenge' };
}

export function simulate(seed: number, difficulty: Difficulty, strat: Strategy, target?: EndingId, scenario: ScenarioId = 'city'): SimResult {
  let s = G.newGame(difficulty, seed, scenario);
  const rng = new Rng((seed ^ 0x9e3779b9) >>> 0);
  const events: string[] = []; const choices: string[] = []; const exhausted = new Set<StatKey>();
  let invalidInventory = false;
  for (let guard = 0; guard < 400 && s.phase !== 'ended'; guard++) {
    if (s.phase === 'morning') { s = autoUseItems(s); s = G.beginDay(s); events.push(s.currentEventId!); continue; }
    if (s.phase === 'event') {
      const ev = EVENT_MAP[s.currentEventId!];
      const opts = ev.choices.filter((c) => { const st = G.choiceStatus(s, c); return st.visible && st.enabled; });
      if (!opts.length) throw new Error(`Blocked day ${s.day} at ${ev.id}`);
      const pick = opts.map((c) => [c, scoreChoice(s, c, strat, rng, target)] as const).sort((a, b) => b[1] - a[1])[0][0];
      choices.push(`${ev.id}:${pick.id}`);
      s = G.choose(s, pick.id); continue;
    }
    if (s.phase === 'outcome') { s = G.continueFromOutcome(s); continue; }
    if (s.phase === 'camp') { s = autoUseItems(s); s = G.campAction(s, campChoice(s, strat, rng)); s = autoUseItems(s); s = G.endDay(s); continue; }
    if (s.phase === 'night') {
      (['food', 'water', 'energy', 'health'] as StatKey[]).forEach((k) => { if (s.stats[k] <= 0) exhausted.add(k); });
      s = G.nextDay(s); continue;
    }
  }
  for (const [id, q] of Object.entries(s.inventory)) if (!q || q < 0 || q > ITEMS[id as ItemId].stackMax) invalidInventory = true;
  return {
    scenario, seed, difficulty, strategy: strat, target, ending: s.ending, died: !!s.gameOver, day: s.day,
    score: s.score ?? 0, events, choices, exhausted: [...exhausted], invalidInventory,
  };
}
