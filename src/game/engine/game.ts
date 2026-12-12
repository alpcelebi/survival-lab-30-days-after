import { CAMP, DIFFICULTY, LOW_ENERGY_RISK, SAVE_VERSION, SHELTERS, chapterOf } from '../balance/config';
import { SCENARIOS, scenarioOf, totalDaysOf } from '../scenarios/scenarios';
import { CHARACTER_IDS } from '../characters/characters';
import { EVENT_MAP } from '../events';
import { ITEMS } from '../items/items';
import { LOCATIONS } from '../world/locations';
import type {
  Choice, CharacterRuntime, CharacterId, Difficulty, GameState, ItemId, Loc, ScenarioId, ShelterId,
} from '../models/types';
import { Rng, makeSeed } from '../utils/rng';
import { checkCondition, missingItems } from './conditions';
import { applyEffect, changeStat, emptyResult } from './effects';
import { addItem, removeItem } from './inventory';
import { resolveNight } from './night';
import { prunePending, selectEvent } from './selector';
import { resolveEnding, gameOverText } from './endings';
import { computeScore } from './score';

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

function journal(s: GameState, kind: GameState['journal'][number]['kind'], text: Loc, eventId?: string) {
  s.journal.push({ day: s.day, kind, text, eventId });
}

/** Remembers that the player fell to the brink (used by the Never Give Up achievement). */
function markBrink(s: GameState) {
  if (s.stats.health > 0 && s.stats.health <= 15 && !s.flags.includes('__brink')) s.flags.push('__brink');
}

export function newGame(difficulty: Difficulty, seed: number = makeSeed(), scenario: ScenarioId = 'city'): GameState {
  const cfg = DIFFICULTY[difficulty];
  const sc = SCENARIOS[scenario] ?? SCENARIOS.city;
  const characters = Object.fromEntries(
    CHARACTER_IDS.map((id) => [id, { rel: 0, trust: 20, state: 'unknown', lastSeenDay: null, known: [] } as CharacterRuntime]),
  ) as Record<CharacterId, CharacterRuntime>;
  const s: GameState = {
    version: SAVE_VERSION, seed, rngState: seed >>> 0, scenario: sc.id, difficulty, day: 1, phase: 'morning',
    currentEventId: null, lastOutcome: null, lastNight: null, campActionDone: false,
    stats: { ...cfg.start }, inventory: {}, location: sc.startLocation, discovered: [sc.startLocation],
    visited: [sc.startLocation], weather: sc.startWeather, nextWeather: null, shelter: { ...SHELTERS[sc.startShelter] },
    characters, helped: [], flags: [...sc.startFlags], completedEvents: [], eventDayLog: {}, pending: [],
    journal: [], learned: [], decisions: [],
    runStats: { choicesMade: 0, itemsUsed: 0, itemsFound: 0, locationsVisited: 1, risksTaken: 0, risksFailed: 0, campActions: 0 },
    ending: null, gameOver: null, score: null, lastCamp: null, runAchievements: [], startedAt: Date.now(),
  };
  const start = sc.startItems ? sc.startItems[difficulty] : cfg.startItems;
  for (const [id, q] of Object.entries(start)) addItem(s, id as ItemId, q as number);
  journal(s, 'chapter', sc.chapterTitles[0]);
  return s;
}

/** Morning -> event. Selects and locks today's event (stored, so a refresh never changes it). */
export function beginDay(prev: GameState): GameState {
  if (prev.phase !== 'morning') return prev;
  const s = clone(prev);
  prunePending(s);
  const rng = new Rng(s.rngState);
  const sel = selectEvent(s, rng);
  s.rngState = rng.state;
  const ev = EVENT_MAP[sel.eventId];
  s.currentEventId = ev.id;
  s.pending = s.pending.filter((p) => p.eventId !== ev.id);
  if (ev.location) applyEffect(s, { moveTo: ev.location }, false);
  ev.characters?.forEach((c) => {
    const ch = s.characters[c];
    if (ch.state === 'unknown') ch.state = 'met';
    ch.lastSeenDay = s.day;
  });
  s.phase = 'event';
  journal(s, 'event', ev.title, ev.id);
  return s;
}

export interface ChoiceStatus { visible: boolean; enabled: boolean; missing: ItemId[]; reason: 'items' | 'energy' | 'condition' | null; failChance: number }

export function riskOf(s: GameState, c: Choice): number {
  if (!c.risk) return 0;
  let p = c.risk.failChance + DIFFICULTY[s.difficulty].riskBonus;
  if (s.stats.energy < LOW_ENERGY_RISK.threshold) p += LOW_ENERGY_RISK.bonus;
  if (c.tags?.includes('explore') && (s.inventory.flashlight ?? 0) > 0) p -= 0.06;
  if (c.tags?.includes('explore') && (s.inventory.cityMap ?? 0) > 0) p -= 0.05;
  if (c.tags?.includes('risky') && (s.inventory.spear ?? 0) > 0) p -= 0.04;
  return Math.min(0.9, Math.max(0.05, p));
}

export function choiceStatus(s: GameState, c: Choice): ChoiceStatus {
  const visible = checkCondition(s, c.visibleIf);
  const failChance = riskOf(s, c);
  if (!checkCondition(s, c.requires)) {
    const missing = missingItems(s, c.requires);
    return { visible, enabled: false, missing, reason: missing.length ? 'items' : 'condition', failChance };
  }
  // Choices without any requirement are never energy-locked, so a day can never become unplayable.
  const cost = -(c.effect.stats?.energy ?? 0);
  if (cost > 0 && s.stats.energy < cost && (c.requires || c.visibleIf)) return { visible, enabled: false, missing: [], reason: 'energy', failChance };
  return { visible, enabled: true, missing: [], reason: null, failChance };
}

/** Event -> outcome. Rejects invalid or duplicate input (phase guard). */
export function choose(prev: GameState, choiceId: string): GameState {
  if (prev.phase !== 'event' || !prev.currentEventId) return prev;
  const ev = EVENT_MAP[prev.currentEventId];
  const choice = ev?.choices.find((c) => c.id === choiceId);
  if (!choice) return prev;
  const st = choiceStatus(prev, choice);
  if (!st.visible || !st.enabled) return prev;
  const s = clone(prev);
  const rng = new Rng(s.rngState);
  let failed = false;
  if (choice.risk) {
    s.runStats.risksTaken++;
    failed = rng.chance(st.failChance);
    if (failed) s.runStats.risksFailed++;
  }
  s.rngState = rng.state;
  const effect = failed && choice.risk ? choice.risk.effect : choice.effect;
  const text = failed && choice.risk ? choice.risk.outcome : choice.outcome;
  // Walking boots soften the energy cost of exploration.
  const eff = clone(effect);
  if (choice.tags?.includes('explore') && ((s.inventory.boots ?? 0) > 0 || (s.inventory.snowshoes ?? 0) > 0) && (eff.stats?.energy ?? 0) < 0) {
    eff.stats!.energy = Math.round(eff.stats!.energy! * 0.7);
  }
  const r = applyEffect(s, eff, true, emptyResult());
  markBrink(s);
  s.completedEvents.push(ev.id);
  s.eventDayLog[ev.id] = s.day;
  s.decisions.push({ day: s.day, eventId: ev.id, choiceId });
  s.runStats.choicesMade++;
  journal(s, 'choice', choice.text, ev.id);
  journal(s, 'outcome', text, ev.id);
  r.discovered.forEach((l) => journal(s, 'discovery', { en: `Discovered: ${LOCATIONS[l]?.name.en ?? l}`, tr: `Keşfedildi: ${LOCATIONS[l]?.name.tr ?? l}` }));
  r.learned.forEach((l) => journal(s, 'discovery', l));
  s.lastOutcome = {
    eventId: ev.id, choiceId, failed, text,
    statDelta: r.statDelta, itemDelta: r.itemDelta, relDelta: r.relDelta,
    achievements: [], discovered: r.discovered, learned: r.learned,
  };
  s.phase = 'outcome';
  return s;
}

/** Outcome -> camp (or ending / game over). */
export function continueFromOutcome(prev: GameState): GameState {
  if (prev.phase !== 'outcome') return prev;
  const s = clone(prev);
  if (s.stats.health <= 0) return finishGameOver(s);
  if (s.day >= totalDaysOf(s)) {
    s.ending = resolveEnding(s);
    s.phase = 'ended';
    s.score = computeScore(s);
    const n = totalDaysOf(s);
    journal(s, 'system', n === 30 ? { en: 'The thirty days are over.', tr: 'Otuz gün sona erdi.' } : { en: `The ${n} days are over.`, tr: `${n} gün sona erdi.` });
    return s;
  }
  s.phase = 'camp';
  s.campActionDone = false;
  return s;
}

function finishGameOver(s: GameState): GameState {
  s.gameOver = { cause: 'health', text: gameOverText(s), day: s.day };
  s.phase = 'ended';
  s.score = computeScore(s);
  return s;
}

export type CampAction = { type: 'rest' } | { type: 'repair' } | { type: 'scavenge' } | { type: 'reflect' } | { type: 'relocate'; to: ShelterId };

export function unlockedShelters(s: GameState): ShelterId[] {
  return (Object.keys(SHELTERS) as ShelterId[]).filter((id) => id !== 'none' && s.flags.includes(`shelter_unlocked_${id}`));
}

export function campAction(prev: GameState, a: CampAction): GameState {
  if (prev.phase !== 'camp' || prev.campActionDone) return prev;
  const s = clone(prev);
  const r = emptyResult();
  const sc = scenarioOf(s);
  let text: Loc;
  if (a.type === 'rest') {
    changeStat(s, 'energy', CAMP.rest.energy * (0.6 + s.shelter.comfort / 100), r);
    changeStat(s, 'morale', CAMP.rest.morale, r);
    if (s.shelter.comfort >= 45) changeStat(s, 'health', CAMP.rest.healthAtComfort, r);
    text = sc.camp.rest;
  } else if (a.type === 'repair') {
    if (s.shelter.id === 'none') return prev;
    const kitId: ItemId = (s.inventory.repairKit ?? 0) > 0 ? 'repairKit' : 'sealant';
    const kit = removeItem(s, kitId, 1) > 0;
    if (kit) r.itemDelta[kitId] = -1;
    const gain = kit ? CAMP.repair.withKit : CAMP.repair.condition + ((s.inventory.multitool ?? 0) > 0 ? 6 : 0);
    s.shelter.condition = Math.min(100, s.shelter.condition + gain);
    s.shelter.protection = Math.min(100, s.shelter.protection + (kit ? 6 : 2));
    changeStat(s, 'energy', CAMP.repair.energy, r);
    text = sc.camp.repair;
  } else if (a.type === 'scavenge') {
    if (s.stats.energy < -CAMP.scavenge.energy) return prev;
    const rng = new Rng(s.rngState);
    changeStat(s, 'energy', CAMP.scavenge.energy, r);
    const fail = rng.chance(CAMP.scavenge.failChance + DIFFICULTY[s.difficulty].riskBonus);
    if (fail) {
      text = sc.camp.scavengeFail;
    } else {
      const item = sc.scavenge[Math.floor(rng.next() * sc.scavenge.length)];
      const n = addItem(s, item, 1);
      if (n) { r.itemDelta[item] = 1; s.runStats.itemsFound++; }
      text = n
        ? { en: sc.camp.scavengeFound.en.replace('{item}', ITEMS[item].name.en), tr: sc.camp.scavengeFound.tr.replace('{item}', ITEMS[item].name.tr) }
        : { en: 'You find something useful, but your pack is too full to carry it.', tr: 'İşe yarar bir şey buluyorsun ama çantan taşıyamayacak kadar dolu.' };
    }
    s.rngState = rng.state;
  } else if (a.type === 'reflect') {
    changeStat(s, 'morale', CAMP.reflect.morale + ((s.inventory.journal ?? 0) > 0 ? 4 : 0), r);
    text = { en: 'You write down the day and remember why you keep going.', tr: 'Günü not alıyor ve neden devam ettiğini hatırlıyorsun.' };
  } else {
    if (!unlockedShelters(s).includes(a.to) || a.to === s.shelter.id) return prev;
    s.shelter = { ...SHELTERS[a.to] };
    changeStat(s, 'energy', -12, r);
    text = sc.camp.relocate;
  }
  s.campActionDone = true;
  s.runStats.campActions++;
  journal(s, 'system', text);
  s.lastCamp = { text, statDelta: r.statDelta, itemDelta: r.itemDelta };
  return s;
}

/** Uses a consumable item. Validates quantity, phase and usage restrictions. */
export function useItem(prev: GameState, id: ItemId): GameState {
  if (prev.phase === 'ended') return prev;
  const def = ITEMS[id];
  if (!def?.use || (prev.inventory[id] ?? 0) <= 0) return prev;
  if (!checkCondition(prev, def.useRequires)) return prev;
  const s = clone(prev);
  applyEffect(s, def.use, false);
  if (def.consumable) removeItem(s, id, 1);
  s.runStats.itemsUsed++;
  return s;
}

export function dropItem(prev: GameState, id: ItemId, qty = 1): GameState {
  if (prev.phase === 'ended' || ITEMS[id]?.rarity === 'unique') return prev;
  const s = clone(prev);
  removeItem(s, id, qty);
  return s;
}

/** Camp -> night. Applies daily consumption exactly once. */
export function endDay(prev: GameState): GameState {
  if (prev.phase !== 'camp') return prev;
  const s = clone(prev);
  const rng = new Rng(s.rngState);
  const report = resolveNight(s, rng);
  s.rngState = rng.state;
  s.lastNight = report;
  s.nextWeather = report.nextWeather;
  markBrink(s);
  s.phase = 'night';
  if (s.stats.health <= 0) return finishGameOver(s);
  return s;
}

/** Night -> next morning. */
export function nextDay(prev: GameState): GameState {
  if (prev.phase !== 'night') return prev;
  const s = clone(prev);
  const total = totalDaysOf(s);
  const before = chapterOf(s.day, total);
  s.day += 1;
  s.weather = s.nextWeather ?? s.weather;
  s.nextWeather = null;
  s.currentEventId = null;
  s.campActionDone = false;
  s.lastCamp = null;
  s.phase = 'morning';
  const ch = chapterOf(s.day, total);
  if (ch !== before) journal(s, 'chapter', scenarioOf(s).chapterTitles[ch - 1]);
  return s;
}

export const CHAPTER_TITLES: Loc[] = SCENARIOS.city.chapterTitles;
/** Chapter titles of the state's scenario. */
export const chapterTitlesOf = (s: { scenario?: ScenarioId }): Loc[] => scenarioOf(s).chapterTitles;
export { computeScore as computeFinalScore } from './score';
