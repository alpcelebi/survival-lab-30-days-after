import type { CharacterId, Condition, GameState, ItemId, StatKey } from '../models/types';

const has = (s: GameState, id: ItemId) => (s.inventory[id] ?? 0) > 0;

/** Evaluates a declarative condition against the state. Undefined condition = true. */
export function checkCondition(s: GameState, c?: Condition): boolean {
  if (!c) return true;
  if (c.flags && !c.flags.every((f) => s.flags.includes(f))) return false;
  if (c.notFlags && c.notFlags.some((f) => s.flags.includes(f))) return false;
  if (c.anyFlags && !c.anyFlags.some((f) => s.flags.includes(f))) return false;
  if (c.items && !c.items.every((i) => has(s, i))) return false;
  if (c.notItems && c.notItems.some((i) => has(s, i))) return false;
  if (c.anyItems && !c.anyItems.some((i) => has(s, i))) return false;
  if (c.minStats) for (const [k, v] of Object.entries(c.minStats)) if (s.stats[k as StatKey] < (v as number)) return false;
  if (c.maxStats) for (const [k, v] of Object.entries(c.maxStats)) if (s.stats[k as StatKey] > (v as number)) return false;
  if (c.minRel) for (const [k, v] of Object.entries(c.minRel)) if (s.characters[k as CharacterId].rel < (v as number)) return false;
  if (c.maxRel) for (const [k, v] of Object.entries(c.maxRel)) if (s.characters[k as CharacterId].rel > (v as number)) return false;
  if (c.minTrust) for (const [k, v] of Object.entries(c.minTrust)) if (s.characters[k as CharacterId].trust < (v as number)) return false;
  if (c.charStates) for (const [k, v] of Object.entries(c.charStates)) if (!(v as string[]).includes(s.characters[k as CharacterId].state)) return false;
  if (c.notCharStates) for (const [k, v] of Object.entries(c.notCharStates)) if ((v as string[]).includes(s.characters[k as CharacterId].state)) return false;
  if (c.locations && !c.locations.includes(s.location)) return false;
  if (c.discovered && !c.discovered.every((l) => s.discovered.includes(l))) return false;
  if (c.weather && !c.weather.includes(s.weather)) return false;
  if (c.difficulty && !c.difficulty.includes(s.difficulty)) return false;
  if (c.minShelter !== undefined && s.shelter.condition < c.minShelter) return false;
  if (c.maxShelter !== undefined && s.shelter.condition > c.maxShelter) return false;
  if (c.shelterIds && !c.shelterIds.includes(s.shelter.id)) return false;
  if (c.eventsDone && !c.eventsDone.every((e) => s.completedEvents.includes(e))) return false;
  if (c.eventsNotDone && c.eventsNotDone.some((e) => s.completedEvents.includes(e))) return false;
  if (c.minHelped !== undefined && s.helped.length < c.minHelped) return false;
  if (c.minDay !== undefined && s.day < c.minDay) return false;
  if (c.maxDay !== undefined && s.day > c.maxDay) return false;
  return true;
}

/** Lists the missing items of a condition (for "Requires: X" labels). */
export function missingItems(s: GameState, c?: Condition): ItemId[] {
  if (!c) return [];
  const out: ItemId[] = [];
  c.items?.forEach((i) => { if (!has(s, i)) out.push(i); });
  if (c.anyItems && !c.anyItems.some((i) => has(s, i))) out.push(...c.anyItems);
  return out;
}
