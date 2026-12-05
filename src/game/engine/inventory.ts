import { CAPACITY } from '../balance/config';
import { ITEMS } from '../items/items';
import type { GameState, ItemId } from '../models/types';

export function capacityOf(s: GameState): number {
  return CAPACITY.base + ((s.inventory.backpack ?? 0) > 0 ? CAPACITY.backpack : 0);
}

export function loadOf(inv: GameState['inventory']): number {
  let total = 0;
  for (const [id, q] of Object.entries(inv)) total += (ITEMS[id as ItemId]?.weight ?? 0) * (q ?? 0);
  return total;
}

export function countOf(s: GameState, id: ItemId): number {
  return s.inventory[id] ?? 0;
}

/**
 * Adds up to `qty` units, respecting stack limits and capacity.
 * Mutates the (already cloned) state. Returns the number actually added.
 */
export function addItem(s: GameState, id: ItemId, qty: number): number {
  const def = ITEMS[id];
  if (!def || qty <= 0 || !Number.isFinite(qty)) return 0;
  let added = 0;
  for (let i = 0; i < Math.floor(qty); i++) {
    const cur = s.inventory[id] ?? 0;
    if (cur >= def.stackMax) break;
    // The backpack itself expands capacity, so it always fits.
    if (id !== 'backpack' && loadOf(s.inventory) + def.weight > capacityOf(s)) break;
    s.inventory[id] = cur + 1;
    added++;
  }
  return added;
}

/** Removes up to qty units. Returns number removed. Never produces negative quantities. */
export function removeItem(s: GameState, id: ItemId, qty: number): number {
  const cur = s.inventory[id] ?? 0;
  const n = Math.min(cur, Math.max(0, Math.floor(qty)));
  const left = cur - n;
  if (left <= 0) delete s.inventory[id];
  else s.inventory[id] = left;
  return n;
}

/** Repairs invalid inventory states (unknown ids, negatives, NaN, over-stack). */
export function sanitizeInventory(inv: Record<string, unknown>): GameState['inventory'] {
  const out: GameState['inventory'] = {};
  for (const [id, q] of Object.entries(inv)) {
    const def = ITEMS[id as ItemId];
    if (!def || typeof q !== 'number' || !Number.isFinite(q)) continue;
    const n = Math.min(def.stackMax, Math.floor(q));
    if (n > 0) out[id as ItemId] = n;
  }
  return out;
}
