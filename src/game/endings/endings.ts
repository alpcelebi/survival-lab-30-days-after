import type { EndingDef, EndingId } from '../models/types';
import { ENDING_TEXTS } from './endingTexts';
import { SCENARIO_ENDINGS } from './scenarioEndings';

/**
 * Explicit, testable ending conditions. Evaluated in ascending priority; first match wins.
 * The final-day event (main_departure) sets exactly one final_* flag.
 * 'lone' has an empty condition and is the deterministic fallback.
 */
const rules: Omit<EndingDef, 'title' | 'text'>[] = [
  { id: 'newBeginning', art: 'ending_newBeginning', priority: 1,
    conditions: { flags: ['final_newBeginning', 'truth_found', 'radio_repaired'], minRel: { iris: 30 }, anyItems: ['compass', 'evacMap'] },
    summary: { en: 'Chose the northern valley on Day 30 after uncovering the hidden truth, repairing the radio, earning Iris’s trust (30+) and carrying a compass or the evacuation map.', tr: '30. günde gizli gerçeği ortaya çıkarmış, radyoyu onarmış, Iris’in güvenini (30+) kazanmış ve pusula ya da tahliye haritası taşıyarak kuzey vadisini seç.' } },
  { id: 'guardian', art: 'ending_guardian', priority: 2,
    conditions: { flags: ['final_guardian'], minHelped: 4 },
    summary: { en: 'On Day 30, lead the vulnerable to safety after helping at least 4 different characters.', tr: 'En az 4 farklı karaktere yardım ettikten sonra 30. günde savunmasızları güvenliğe götür.' } },
  { id: 'evacuation', art: 'ending_evacuation', priority: 3,
    conditions: { flags: ['final_evac', 'true_route'] },
    summary: { en: 'Head for the evacuation on Day 30 knowing the true route (the harbour).', tr: '30. günde gerçek güzergâhı (limanı) bilerek tahliyeye yönel.' } },
  { id: 'lostSignal', art: 'ending_lostSignal', priority: 4,
    conditions: { flags: ['final_evac'], notFlags: ['true_route'] },
    summary: { en: 'Head for the evacuation on Day 30 without ever confirming the true route.', tr: '30. günde gerçek güzergâhı hiç doğrulamadan tahliyeye yönel.' } },
  { id: 'community', art: 'ending_community', priority: 5,
    conditions: { flags: ['final_community', 'camp_member'], notFlags: ['camp_banned'], minRel: { marta: 25 } },
    summary: { en: 'Stay with the Lantern Camp on Day 30 as a member in good standing with Marta (25+).', tr: '30. günde Marta ile arası iyi (25+) bir üye olarak Fener Kampı’nda kal.' } },
  { id: 'lone', art: 'ending_lone', priority: 6,
    conditions: {},
    summary: { en: 'Stay behind alone on Day 30, or reach the end without meeting any other ending’s conditions.', tr: '30. günde tek başına kal ya da başka bir sonun koşullarını sağlamadan sona ulaş.' } },
];

/** Original city endings (scenario 'city'). */
export const CITY_ENDINGS: EndingDef[] = rules.map((r) => ({ ...r, ...ENDING_TEXTS[r.id as keyof typeof ENDING_TEXTS] })).sort((a, b) => a.priority - b.priority);
export const ENDINGS: EndingDef[] = [...CITY_ENDINGS, ...SCENARIO_ENDINGS].sort((a, b) => a.priority - b.priority);
export const ENDING_MAP = Object.fromEntries(ENDINGS.map((e) => [e.id, e])) as Record<EndingId, EndingDef>;
export const ENDING_IDS = ENDINGS.map((e) => e.id);
