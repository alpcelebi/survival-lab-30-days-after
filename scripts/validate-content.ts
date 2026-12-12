/* Content validator: run with `npx tsx scripts/validate-content.ts`. Exits 1 on errors. */
import { EVENTS } from '../src/game/events';
import { ITEMS } from '../src/game/items/items';
import { CHARACTER_IDS } from '../src/game/characters/characters';
import { SCENARIOS } from '../src/game/scenarios/scenarios';
import { LOCATIONS } from '../src/game/world/locations';
import { SCENE_IDS as SCENES_RO } from '../src/game/world/scenes';
const SCENE_IDS: readonly string[] = SCENES_RO;
import type { Condition, Effect, Loc } from '../src/game/models/types';

const errors: string[] = [];
const warn: string[] = [];
const ids = new Set<string>();
const eventIds = new Set(EVENTS.map((e) => e.id));
const locOk = (l: Loc | undefined, where: string, min = 1) => {
  if (!l || typeof l.en !== 'string' || typeof l.tr !== 'string' || l.en.trim().length < min || l.tr.trim().length < min) errors.push(`Missing/short translation: ${where}`);
  else if (l.en.trim() === l.tr.trim() && l.en.length > 20) warn.push(`Identical EN/TR text: ${where}`);
};
const chkCond = (c: Condition | undefined, where: string) => {
  if (!c) return;
  [...(c.items ?? []), ...(c.notItems ?? []), ...(c.anyItems ?? [])].forEach((i) => { if (!ITEMS[i]) errors.push(`${where}: unknown item ${i}`); });
  [c.minRel, c.maxRel, c.minTrust, c.charStates, c.notCharStates].forEach((m) => m && Object.keys(m).forEach((k) => { if (!CHARACTER_IDS.includes(k as never)) errors.push(`${where}: unknown character ${k}`); }));
  [...(c.locations ?? []), ...(c.discovered ?? [])].forEach((l) => { if (!LOCATIONS[l]) errors.push(`${where}: unknown location ${l}`); });
  [...(c.eventsDone ?? []), ...(c.eventsNotDone ?? [])].forEach((e) => { if (!eventIds.has(e)) errors.push(`${where}: unknown event ref ${e}`); });
};
const chkEff = (e: Effect, where: string) => {
  [...Object.keys(e.addItems ?? {}), ...Object.keys(e.removeItems ?? {})].forEach((i) => { if (!ITEMS[i as never]) errors.push(`${where}: unknown item ${i}`); });
  [e.rel, e.trust, e.charState].forEach((m) => m && Object.keys(m).forEach((k) => { if (!CHARACTER_IDS.includes(k as never)) errors.push(`${where}: unknown character ${k}`); }));
  (e.helped ?? []).forEach((k) => { if (!CHARACTER_IDS.includes(k)) errors.push(`${where}: unknown helped ${k}`); });
  [...(e.discover ?? []), ...(e.moveTo ? [e.moveTo] : [])].forEach((l) => { if (!LOCATIONS[l]) errors.push(`${where}: unknown location ${l}`); });
  (e.schedule ?? []).forEach((s) => { if (!eventIds.has(s.eventId)) errors.push(`${where}: schedules unknown event ${s.eventId}`); });
  if (e.learn) locOk(e.learn, `${where}.learn`);
};
for (const ev of EVENTS) {
  if (ids.has(ev.id)) errors.push(`Duplicate event id ${ev.id}`);
  ids.add(ev.id);
  locOk(ev.title, `${ev.id}.title`); locOk(ev.text, `${ev.id}.text`, 80);
  if (!SCENE_IDS.includes(ev.scene)) errors.push(`${ev.id}: unknown scene ${ev.scene}`);
  if (ev.choices.length < 2) errors.push(`${ev.id}: fewer than 2 choices`);
  const cids = new Set<string>();
  ev.choices.forEach((c) => {
    if (cids.has(c.id)) errors.push(`${ev.id}: duplicate choice ${c.id}`); cids.add(c.id);
    locOk(c.text, `${ev.id}.${c.id}.text`); locOk(c.outcome, `${ev.id}.${c.id}.outcome`, 30);
    chkEff(c.effect, `${ev.id}.${c.id}`); chkCond(c.requires, `${ev.id}.${c.id}.requires`); chkCond(c.visibleIf, `${ev.id}.${c.id}.visibleIf`);
    if (c.risk) { locOk(c.risk.outcome, `${ev.id}.${c.id}.risk`, 30); chkEff(c.risk.effect, `${ev.id}.${c.id}.risk`); }
  });
  if (!ev.choices.some((c) => !c.requires && !c.visibleIf)) errors.push(`${ev.id}: no always-available choice`);
  chkCond(ev.conditions, `${ev.id}.conditions`);
  (ev.characters ?? []).forEach((k) => { if (!CHARACTER_IDS.includes(k)) errors.push(`${ev.id}: unknown character ${k}`); });
  if (ev.location && !LOCATIONS[ev.location]) errors.push(`${ev.id}: unknown location ${ev.location}`);
  const scn = ev.scenario ?? 'city';
  if (ev.location && LOCATIONS[ev.location] && (LOCATIONS[ev.location].scenario ?? 'city') !== scn) errors.push(`${ev.id}: location ${ev.location} belongs to another scenario`);
  if (ev.fixedDay && ev.fixedDay > SCENARIOS[scn].days) errors.push(`${ev.id}: fixedDay beyond scenario length`);
  ev.choices.forEach((c) => [c.effect, c.risk?.effect].forEach((fx) => (fx?.schedule ?? []).forEach((sc) => {
    const t = EVENTS.find((o) => o.id === sc.eventId);
    if (t && (t.scenario ?? 'city') !== scn) errors.push(`${ev.id}: schedules ${sc.eventId} from another scenario`);
  })));
  (ev.excludes ?? []).concat(ev.followUps ?? []).forEach((r) => { if (!eventIds.has(r)) errors.push(`${ev.id}: unknown ref ${r}`); });
  if (ev.minDay > ev.maxDay) errors.push(`${ev.id}: minDay > maxDay`);
  if (ev.scheduledOnly && !EVENTS.some((o) => o.choices.some((c) => [c.effect, c.risk?.effect].some((f) => f?.schedule?.some((s) => s.eventId === ev.id))))) errors.push(`${ev.id}: scheduledOnly but never scheduled`);
}
const byCat: Record<string, number> = {};
EVENTS.filter((e) => !e.repeatable).forEach((e) => { byCat[e.category] = (byCat[e.category] ?? 0) + 1; });
console.log('Events:', EVENTS.length, 'unique:', EVENTS.filter((e) => !e.repeatable).length, byCat);
console.log('Choices:', EVENTS.reduce((a, e) => a + e.choices.length, 0));
const fixed = EVENTS.filter((e) => e.fixedDay).map((e) => e.fixedDay).sort((a, b) => a! - b!);
console.log('Fixed days:', fixed.join(','));
warn.slice(0, 20).forEach((w) => console.warn('WARN', w));
if (errors.length) { errors.forEach((e) => console.error('ERROR', e)); console.error(`${errors.length} errors`); process.exit(1); }
console.log('Content OK');
