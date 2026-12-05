import type { AchievementContext, AchievementDef, GameState, Profile } from '../models/types';
import { LOCATION_IDS } from '../world/locations';

const ended = (s: GameState) => !!s.ending;
const nightDay = (s: GameState) => (s.phase === 'night' || s.phase === 'morning' || s.day > 1 ? s.lastNight?.day ?? 0 : 0);

type A = Omit<AchievementDef, 'badge'>;

const list: A[] = [
  { id: 'first_night', name: { en: 'First Night', tr: 'İlk Gece' }, desc: { en: 'Survive your first night in the fallen city.', tr: 'Çöken şehirdeki ilk geceni atlat.' },
    conditionText: 'A night summary for Day 1 exists.', check: ({ state }) => nightDay(state) >= 1 },
  { id: 'five_days', name: { en: 'Five Days Later', tr: 'Beş Gün Sonra' }, desc: { en: 'Survive five nights.', tr: 'Beş gece hayatta kal.' },
    conditionText: 'Night summary day >= 5.', check: ({ state }) => nightDay(state) >= 5 },
  { id: 'resourceful', name: { en: 'Resourceful Survivor', tr: 'Becerikli Hayatta Kalan' }, desc: { en: 'End a night on Day 10 or later with food and water at 50 or more.', tr: '10. gün veya sonrasında bir geceyi yiyecek ve su 50 ya da üstündeyken bitir.' },
    conditionText: 'Night day >= 10 and food >= 50 and water >= 50 after the night.', check: ({ state, trigger }) => trigger === 'night' && nightDay(state) >= 10 && state.stats.food >= 50 && state.stats.water >= 50 },
  { id: 'explorer', name: { en: 'The Explorer', tr: 'Kâşif' }, desc: { en: 'Discover 10 locations in a single campaign.', tr: 'Tek bir kampanyada 10 konum keşfet.' },
    conditionText: 'discovered.length >= 10.', check: ({ state }) => state.discovered.length >= 10 },
  { id: 'helping_hand', name: { en: 'A Helping Hand', tr: 'Yardım Eli' }, desc: { en: 'Help another survivor.', tr: 'Başka bir hayatta kalana yardım et.' },
    conditionText: 'helped.length >= 1.', check: ({ state }) => state.helped.length >= 1 },
  { id: 'trusted_companion', name: { en: 'Trusted Companion', tr: 'Güvenilir Yol Arkadaşı' }, desc: { en: 'Gain a companion who travels with you.', tr: 'Seninle yol alan bir yol arkadaşı edin.' },
    conditionText: 'Any character state is companion.', check: ({ state }) => Object.values(state.characters).some((c) => c.state === 'companion') },
  { id: 'storm_ready', name: { en: 'Prepared for the Storm', tr: 'Fırtınaya Hazır' }, desc: { en: 'Spend a stormy night in a shelter that stays in good condition (50+).', tr: 'Fırtınalı bir geceyi durumu iyi kalan (50+) bir sığınakta geçir.' },
    conditionText: 'lastNight.weather = storm and shelterAfter >= 50.', check: ({ state, trigger }) => trigger === 'night' && state.lastNight?.weather === 'storm' && state.lastNight.shelterAfter >= 50 },
  { id: 'radio_restored', name: { en: 'Radio Restored', tr: 'Radyo Onarıldı' }, desc: { en: 'Help repair the Signal Hill transmitter.', tr: 'Sinyal Tepesi vericisinin onarılmasına yardım et.' },
    conditionText: 'Flag radio_repaired.', check: ({ state }) => state.flags.includes('radio_repaired') },
  { id: 'community_member', name: { en: 'Community Member', tr: 'Topluluk Üyesi' }, desc: { en: 'Be accepted into the Lantern Camp.', tr: 'Fener Kampı’na kabul edil.' },
    conditionText: 'Flag camp_member.', check: ({ state }) => state.flags.includes('camp_member') },
  { id: 'never_give_up', name: { en: 'Never Give Up', tr: 'Asla Pes Etme' }, desc: { en: 'Recover to 50 health after falling to 15 or below.', tr: 'Sağlığın 15 veya altına düştükten sonra 50’ye toparlan.' },
    conditionText: 'Flag __brink set and health >= 50.', check: ({ state }) => state.flags.includes('__brink') && state.stats.health >= 50 },
  { id: 'against_all_odds', name: { en: 'Against All Odds', tr: 'Her Şeye Rağmen' }, desc: { en: 'Reach an ending with 25 health or less.', tr: '25 veya daha az sağlıkla bir sona ulaş.' },
    conditionText: 'Ending reached and health <= 25.', check: ({ state }) => ended(state) && state.stats.health <= 25 },
  { id: 'collector', name: { en: 'Collector', tr: 'Koleksiyoncu' }, desc: { en: 'Carry 12 different kinds of items at once.', tr: 'Aynı anda 12 farklı türde eşya taşı.' },
    conditionText: 'Inventory has >= 12 distinct item ids.', check: ({ state }) => Object.keys(state.inventory).length >= 12 },
  { id: 'guardian', name: { en: 'The Guardian', tr: 'Koruyucu' }, desc: { en: 'Reach the Guardian ending.', tr: 'Koruyucu sonuna ulaş.' },
    conditionText: 'ending = guardian.', check: ({ state }) => state.ending === 'guardian' },
  { id: 'independent', name: { en: 'The Independent', tr: 'Bağımsız' }, desc: { en: 'Reach the Lone Survivor ending.', tr: 'Yalnız Hayatta Kalan sonuna ulaş.' },
    conditionText: 'ending = lone.', check: ({ state }) => state.ending === 'lone' },
  { id: 'evacuation_complete', name: { en: 'Evacuation Complete', tr: 'Tahliye Tamamlandı' }, desc: { en: 'Reach the Evacuation ending.', tr: 'Tahliye sonuna ulaş.' },
    conditionText: 'ending = evacuation.', check: ({ state }) => state.ending === 'evacuation' },
  { id: 'thirty_days', name: { en: 'Thirty Days Strong', tr: 'Otuz Gün Dayanıklı' }, desc: { en: 'Survive all thirty days.', tr: 'Otuz günün tamamını atlat.' },
    conditionText: 'Any ending reached (day 30 completed alive).', check: ({ state }) => ended(state) },
  { id: 'nightmare_survivor', name: { en: 'Nightmare Survivor', tr: 'Kâbus Galibi' }, desc: { en: 'Reach any ending on Nightmare difficulty.', tr: 'Kâbus zorluğunda herhangi bir sona ulaş.' },
    conditionText: 'Ending reached on nightmare.', check: ({ state }) => ended(state) && state.difficulty === 'nightmare' },
  { id: 'hidden_truth', name: { en: 'Hidden Truth', tr: 'Gizli Gerçek' }, desc: { en: 'Uncover what really caused the Silence.', tr: 'Sessizliğe gerçekte neyin yol açtığını ortaya çıkar.' },
    conditionText: 'Flag truth_found.', check: ({ state }) => state.flags.includes('truth_found') },
  { id: 'multiple_endings', name: { en: 'Multiple Endings', tr: 'Çoklu Sonlar' }, desc: { en: 'Discover three different endings.', tr: 'Üç farklı son keşfet.' },
    conditionText: 'profile.endings.length >= 3.', check: ({ profile }) => profile.endings.length >= 3 },
  { id: 'new_beginning', name: { en: 'A New Beginning', tr: 'Yeni Bir Başlangıç' }, desc: { en: 'Reach the rarest ending.', tr: 'En nadir sona ulaş.' },
    conditionText: 'ending = newBeginning.', check: ({ state }) => state.ending === 'newBeginning' },
  { id: 'home_is_people', name: { en: 'Home Is People', tr: 'Yuva İnsanlardır' }, desc: { en: 'Reach the Community ending.', tr: 'Topluluk sonuna ulaş.' },
    conditionText: 'ending = community.', check: ({ state }) => state.ending === 'community' },
  { id: 'static', name: { en: 'Static', tr: 'Parazit' }, desc: { en: 'Reach the Lost Signal ending.', tr: 'Kayıp Sinyal sonuna ulaş.' },
    conditionText: 'ending = lostSignal.', check: ({ state }) => state.ending === 'lostSignal' },
  { id: 'all_locations', name: { en: 'Cartographer', tr: 'Haritacı' }, desc: { en: 'Discover every location in Merrow.', tr: 'Merrow’daki her konumu keşfet.' },
    conditionText: 'All 12 locations discovered.', check: ({ state }) => LOCATION_IDS.every((l) => state.discovered.includes(l)) },
];

export const ACHIEVEMENTS: AchievementDef[] = list.map((a) => ({ ...a, badge: a.id }));

/** Returns ids of achievements newly satisfied (not yet in profile). */
export function evaluateAchievements(ctx: AchievementContext): string[] {
  return ACHIEVEMENTS.filter((a) => !ctx.profile.achievements[a.id] && a.check(ctx)).map((a) => a.id);
}

export function emptyProfile(): Profile {
  return {
    version: 1, achievements: {}, endings: [],
    stats: { gamesStarted: 0, gamesCompleted: 0, longestSurvival: 0, bestScore: 0,
      completedByDifficulty: { story: 0, survivor: 0, nightmare: 0 }, charactersHelped: 0, deaths: 0, totalDays: 0, eventsSeen: [] },
  };
}
