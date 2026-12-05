import { DIFFICULTY, REL_MAX, REL_MIN, SHELTERS, STAT_MAX, STAT_MIN } from '../balance/config';
import { LOCATIONS } from '../world/locations';
import type { CharacterId, Effect, GameState, ItemId, LocationId, Loc, Stats, StatKey } from '../models/types';
import { clamp } from '../utils/math';
import { addItem, removeItem } from './inventory';

export interface EffectResult {
  statDelta: Partial<Stats>;
  itemDelta: Partial<Record<ItemId, number>>;
  relDelta: Partial<Record<CharacterId, number>>;
  discovered: LocationId[];
  learned: Loc[];
  leftBehind: ItemId[];
}

export function emptyResult(): EffectResult {
  return { statDelta: {}, itemDelta: {}, relDelta: {}, discovered: [], learned: [], leftBehind: [] };
}

/** Applies a stat delta with clamping; records the actually applied change. */
export function changeStat(s: GameState, k: StatKey, delta: number, r?: EffectResult) {
  const before = s.stats[k];
  s.stats[k] = clamp(Math.round(before + delta), STAT_MIN, STAT_MAX);
  const applied = s.stats[k] - before;
  if (r && applied !== 0) r.statDelta[k] = (r.statDelta[k] ?? 0) + applied;
}

export function discover(s: GameState, id: LocationId, r?: EffectResult) {
  if (!LOCATIONS[id]) return;
  if (!s.discovered.includes(id)) {
    s.discovered.push(id);
    r?.discovered.push(id);
  }
}

/**
 * Applies an Effect to a cloned state (mutating it).
 * `scaled` applies difficulty harm/gain multipliers (used for narrative outcomes).
 */
export function applyEffect(s: GameState, e: Effect, scaled = true, r: EffectResult = emptyResult()): EffectResult {
  const cfg = DIFFICULTY[s.difficulty];
  if (e.stats) {
    for (const [k, v] of Object.entries(e.stats)) {
      const d = v as number;
      const mult = !scaled ? 1 : d < 0 ? cfg.harmMult : cfg.gainMult;
      changeStat(s, k as StatKey, d * mult, r);
    }
  }
  if (e.removeItems) {
    for (const [id, q] of Object.entries(e.removeItems)) {
      const n = removeItem(s, id as ItemId, q as number);
      if (n) r.itemDelta[id as ItemId] = (r.itemDelta[id as ItemId] ?? 0) - n;
    }
  }
  if (e.addItems) {
    for (const [id, q] of Object.entries(e.addItems)) {
      const n = addItem(s, id as ItemId, q as number);
      if (n) {
        r.itemDelta[id as ItemId] = (r.itemDelta[id as ItemId] ?? 0) + n;
        s.runStats.itemsFound += n;
      }
      if (n < (q as number)) r.leftBehind.push(id as ItemId);
    }
  }
  if (e.rel) {
    for (const [id, v] of Object.entries(e.rel)) {
      const c = s.characters[id as CharacterId];
      if (!c) continue;
      const before = c.rel;
      c.rel = clamp(c.rel + (v as number), REL_MIN, REL_MAX);
      if (c.rel !== before) r.relDelta[id as CharacterId] = (r.relDelta[id as CharacterId] ?? 0) + (c.rel - before);
      if (c.state === 'unknown') c.state = 'met';
      c.lastSeenDay = s.day;
    }
  }
  if (e.trust) {
    for (const [id, v] of Object.entries(e.trust)) {
      const c = s.characters[id as CharacterId];
      if (c) c.trust = clamp(c.trust + (v as number), 0, 100);
    }
  }
  if (e.charState) {
    for (const [id, st] of Object.entries(e.charState)) {
      const c = s.characters[id as CharacterId];
      if (c && st) { c.state = st; c.lastSeenDay = s.day; }
    }
  }
  if (e.helped) for (const id of e.helped) if (!s.helped.includes(id)) s.helped.push(id);
  if (e.setFlags) for (const f of e.setFlags) if (!s.flags.includes(f)) s.flags.push(f);
  if (e.clearFlags) s.flags = s.flags.filter((f) => !e.clearFlags!.includes(f));
  if (e.discover) e.discover.forEach((l) => discover(s, l, r));
  if (e.moveTo) {
    discover(s, e.moveTo, r);
    s.location = e.moveTo;
    if (!s.visited.includes(e.moveTo)) { s.visited.push(e.moveTo); s.runStats.locationsVisited++; }
  }
  if (e.setShelter) s.shelter = { ...SHELTERS[e.setShelter] };
  if (e.shelter && s.shelter.id !== 'none') {
    for (const [k, v] of Object.entries(e.shelter)) {
      const key = k as 'safety' | 'condition' | 'comfort' | 'protection';
      s.shelter[key] = clamp(s.shelter[key] + (v as number), 0, 100);
    }
  }
  if (e.schedule) {
    for (const sc of e.schedule) {
      const day = s.day + Math.max(1, sc.inDays);
      if (!s.pending.some((p) => p.eventId === sc.eventId) && !s.completedEvents.includes(sc.eventId)) {
        s.pending.push({ eventId: sc.eventId, day });
      }
    }
  }
  if (e.weather) s.nextWeather = e.weather;
  if (e.learn) {
    if (!s.learned.some((l) => l.en === e.learn!.en)) s.learned.push(e.learn);
    r.learned.push(e.learn);
  }
  return r;
}
