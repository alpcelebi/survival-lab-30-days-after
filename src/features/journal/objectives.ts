import { TOTAL_DAYS } from '../../game/balance/config';
import type { GameState } from '../../game/models/types';
import type { TKey } from '../../locales/i18n';

export interface Objective { key: TKey; vars?: Record<string, number>; done?: boolean; main?: boolean }

/** Current objectives, derived only from flags/items the player already knows about. */
export function objectivesFor(s: GameState): Objective[] {
  const f = (x: string) => s.flags.includes(x);
  const has = (id: keyof GameState['inventory']) => (s.inventory[id] ?? 0) > 0;
  const out: Objective[] = [{ key: 'obj.survive', vars: { n: Math.max(0, TOTAL_DAYS - s.day) }, main: true }];
  if (s.day >= TOTAL_DAYS) out.push({ key: 'obj.final', main: true });
  out.push(f('true_route') ? { key: 'obj.evacKnown', done: true } : { key: 'obj.findEvac', main: true });
  if (f('radio_part_quest') && !f('radio_repaired')) out.push(has('radioPart') ? { key: 'obj.radioDeliver' } : { key: 'obj.radioPart' });
  if (f('promise_marta') && !f('promise_kept_marta') && !f('camp_banned')) out.push({ key: 'obj.promiseMarta' });
  if (s.characters.marta.state !== 'unknown' && !f('camp_member') && !f('camp_banned')) out.push({ key: 'obj.campJoin' });
  if (f('journal_found') && !f('truth_found')) out.push({ key: 'obj.truth' });
  if (s.characters.kai.state !== 'unknown' && !f('kai_family_found') && !['gone', 'missing', 'hostile'].includes(s.characters.kai.state)) out.push({ key: 'obj.kai' });
  if (s.shelter.id === 'none' || s.shelter.condition < 20) out.push({ key: 'obj.shelter' });
  return out;
}
