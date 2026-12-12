import type { GameState, Loc } from '../../game/models/types';
import { totalDaysOf } from '../../game/scenarios/scenarios';
import type { TKey } from '../../locales/i18n';

export interface Objective { key: TKey; vars?: Record<string, number>; done?: boolean; main?: boolean; text?: Loc }

const O = (en: string, tr: string, done?: boolean, main?: boolean): Objective => ({ key: 'obj.final', text: { en, tr }, done, main });

/** Current objectives, derived only from flags/items the player already knows about. */
export function objectivesFor(s: GameState): Objective[] {
  const f = (x: string) => s.flags.includes(x);
  const has = (id: keyof GameState['inventory']) => (s.inventory[id] ?? 0) > 0;
  const total = totalDaysOf(s);
  const out: Objective[] = [{ key: 'obj.survive', vars: { n: Math.max(0, total - s.day), total }, main: true }];
  if (s.day >= total) out.push({ key: 'obj.final', main: true });
  const sc = s.scenario ?? 'city';
  if (sc === 'island') {
    out.push(f('water_source') ? O('You found fresh water at the hidden spring.', 'Gizli pınarda temiz su buldun.', true) : O('Find a source of fresh water.', 'Bir tatlı su kaynağı bul.', false, true));
    out.push(f('fire_known') ? O('You can make fire.', 'Ateş yakabiliyorsun.', true) : O('Learn to make fire.', 'Ateş yakmayı öğren.'));
    out.push(f('signal_fire') ? O('A signal fire stands ready on the cliffs.', 'Kayalıklarda bir işaret ateşi hazır bekliyor.', true) : O('Build a signal fire on the cliffs.', 'Kayalıklarda bir işaret ateşi kur.', false, true));
    if (f('radio_quest') && !f('radio_fixed')) out.push(has('radioPart') ? O('Repair the radio at the research hut.', 'Araştırma kulübesindeki radyoyu onar.') : O('Find a radio component (the sunken cockpit?).', 'Bir radyo parçası bul (batık kokpit?).'));
    if (f('radio_fixed')) out.push(O('Your mayday has been heard.', 'İmdat çağrın duyuldu.', true));
    if (f('raft_plan') && !f('raft_built')) out.push(O('Finish the raft: logs, rope and a sail.', 'Salı bitir: kütükler, halat ve bir yelken.'));
    if (f('raft_built') && !f('raft_sail')) out.push(O('Find something to use as a sail.', 'Yelken olarak kullanılacak bir şey bul.'));
  } else if (sc === 'blizzard') {
    out.push(f('route_known') ? O('You know the route over the high pass.', 'Yüksek geçidin güzergâhını biliyorsun.', true) : O('Find the route to the relief camp.', 'Yardım kampına giden yolu bul.', false, true));
    if (!has('firewood')) out.push(O('Gather firewood before nightfall.', 'Akşam olmadan odun topla.', false, true));
    if (f('ranger_found') && !f('radio_contact')) out.push(O('Get the ranger radio working.', 'Korucu telsizini çalıştır.'));
    if (f('radio_contact')) out.push(O('Rescue knows where you are.', 'Kurtarma ekibi nerede olduğunu biliyor.', true));
    if (!has('snowshoes') && !has('compass')) out.push(O('Get snowshoes or a compass for the crossing.', 'Geçiş için kar ayakkabısı ya da pusula edin.'));
    if (s.characters.ayaz.state !== 'unknown' && !f('ayaz_leg_set') && !['gone', 'missing'].includes(s.characters.ayaz.state)) out.push(O('Help Ayaz with his broken leg.', 'Ayaz’ın kırık bacağıyla ilgilen.'));
  } else if (sc === 'mars') {
    out.push(f('oxygen_fixed') ? O('The oxygen generator is running.', 'Oksijen jeneratörü çalışıyor.', true) : O('Keep the oxygen generator alive.', 'Oksijen jeneratörünü çalışır tut.', false, true));
    out.push(f('earth_contact') ? O('Earth has answered. A lander is coming.', 'Dünya cevap verdi. Bir iniş aracı geliyor.', true) : f('dish_repaired') ? O('Wait for Earth to answer.', 'Dünya’nın cevap vermesini bekle.') : O('Repair the comms dish.', 'İletişim çanağını onar.', false, true));
    if (f('mav_found') && !f('mav_repaired')) out.push(O('Repair the ascent vehicle.', 'Yükseliş aracını onar.'));
    if (f('mav_found') && !f('mav_fueled')) out.push(O('Mine ice and fuel the ascent vehicle.', 'Buz çıkar ve yükseliş aracının yakıtını doldur.'));
    if (f('mav_repaired') && f('mav_fueled')) out.push(O('The ascent vehicle is ready to fly.', 'Yükseliş aracı uçmaya hazır.', true));
  } else {
    out.push(f('true_route') ? { key: 'obj.evacKnown', done: true } : { key: 'obj.findEvac', main: true });
    if (f('radio_part_quest') && !f('radio_repaired')) out.push(has('radioPart') ? { key: 'obj.radioDeliver' } : { key: 'obj.radioPart' });
    if (f('promise_marta') && !f('promise_kept_marta') && !f('camp_banned')) out.push({ key: 'obj.promiseMarta' });
    if (s.characters.marta.state !== 'unknown' && !f('camp_member') && !f('camp_banned')) out.push({ key: 'obj.campJoin' });
    if (f('journal_found') && !f('truth_found')) out.push({ key: 'obj.truth' });
    if (s.characters.kai.state !== 'unknown' && !f('kai_family_found') && !['gone', 'missing', 'hostile'].includes(s.characters.kai.state)) out.push({ key: 'obj.kai' });
  }
  if (s.shelter.id === 'none' || s.shelter.condition < 20) out.push({ key: 'obj.shelter' });
  return out;
}
