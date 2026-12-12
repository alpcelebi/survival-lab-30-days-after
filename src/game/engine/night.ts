import { DIFFICULTY, STARVATION, WEATHER, WEATHER_TRANSITIONS, chapterOf } from '../balance/config';
import type { GameState, ItemId, Loc, NightReport, Stats, WeatherId } from '../models/types';
import { scenarioOf, totalDaysOf, type NightThreat } from '../scenarios/scenarios';
import { ITEMS } from '../items/items';
import { applyEffect } from './effects';
import { removeItem } from './inventory';
import { clamp } from '../utils/math';
import { Rng } from '../utils/rng';
import { changeStat, emptyResult } from './effects';

const has = (s: GameState, id: keyof GameState['inventory']) => (s.inventory[id] ?? 0) > 0;

export function rollWeather(s: GameState, rng: Rng): WeatherId {
  const ch = chapterOf(Math.min(s.day + 1, totalDaysOf(s)), totalDaysOf(s));
  const table = (scenarioOf(s).weather?.[ch] ?? WEATHER_TRANSITIONS[ch]) as Record<WeatherId, number>;
  const ids = (Object.keys(table) as WeatherId[]).filter((w) => (table[w] ?? 0) > 0);
  // Persistence: today's weather is a little more likely to continue.
  return rng.pickWeighted(ids, (w) => table[w] * (w === s.weather ? 1.6 : 1))!;
}

/**
 * Nightly resolution: consumption, weather, shelter wear, recovery and penalties.
 * Applied exactly once per day (guarded by the phase machine in game.ts).
 */
export function resolveNight(s: GameState, rng: Rng): NightReport {
  const cfg = DIFFICULTY[s.difficulty];
  const w = WEATHER[s.weather];
  const r = emptyResult();
  const notes: Loc[] = [];
  const healthBefore = s.stats.health;
  const shelterBefore = s.shelter.condition;
  let threat: NightReport['threat'];
  const prot = s.shelter.id === 'none' ? 0 : s.shelter.protection * (s.shelter.condition / 100);
  const shield = 1 - prot / 140; // well-protected shelters absorb most weather

  // 1. Consumption
  let water = cfg.dailyWater + Math.max(0, w.water) * cfg.weatherMult + Math.min(0, w.water);
  if (has(s, 'purifyTabs') && (s.weather === 'rain' || s.weather === 'heavyRain' || s.weather === 'storm')) water -= 2;
  changeStat(s, 'food', -cfg.dailyFood, r);
  changeStat(s, 'water', -Math.max(2, water), r);

  // 2. Energy recovery and weather drain
  let weatherEnergy = w.energy * cfg.weatherMult * shield;
  if (s.weather === 'cold' && has(s, 'blanket')) weatherEnergy *= 0.4;
  if ((s.weather === 'rain' || s.weather === 'heavyRain' || s.weather === 'storm') && has(s, 'raincoat')) weatherEnergy *= 0.6;
  const comfort = s.shelter.id === 'none' ? 5 : s.shelter.comfort;
  const recover = cfg.nightEnergy * (0.55 + comfort / 110);
  // Scenario survival rules
  if (s.scenario === 'blizzard') {
    if (has(s, 'firewood')) {
      removeItem(s, 'firewood', 1);
      weatherEnergy *= 0.35;
      changeStat(s, 'morale', 2, r);
      changeStat(s, 'water', 8, r);
      notes.push({ en: 'You burned one bundle of firewood. The fire kept the worst of the cold away and melted snow to drink.', tr: 'Bir demet odun yaktın. Ateş soğuğun en kötüsünü uzak tuttu ve içmek için kar erittin.' });
    } else if (s.shelter.id === 'ranger' || s.shelter.id === 'lodge') {
      changeStat(s, 'water', 5, r);
    } else {
      weatherEnergy += 4;
      changeStat(s, 'health', -3 * cfg.weatherMult, r);
      notes.push({ en: 'No fire tonight. The cold crept into your hands and feet.', tr: 'Bu gece ateş yok. Soğuk ellerine ve ayaklarına işledi.' });
    }
  }
  if (s.scenario === 'island' && (s.weather === 'clear' || s.weather === 'cloudy')) {
    const heat = s.weather === 'clear' ? 5 : 2;
    changeStat(s, 'water', -heat * cfg.weatherMult, r);
    changeStat(s, 'food', -2, r);
    if (s.weather === 'clear') notes.push({ en: 'The tropical heat sweated the water out of you all day.', tr: 'Tropik sıcak gün boyu vücudundaki suyu terle çekip aldı.' });
  }
  if (s.scenario === 'mars' && s.flags.includes('oxygen_fixed')) changeStat(s, 'water', 4, r);
  if (s.scenario === 'mars' && s.flags.includes('solar_cleared')) weatherEnergy = Math.max(0, weatherEnergy - 2);
  if (s.scenario === 'mars' && s.shelter.id !== 'none' && s.shelter.condition < 35) {
    changeStat(s, 'water', -5, r);
    notes.push({ en: 'The damaged hull is leaking. You lost extra oxygen overnight.', tr: 'Hasarlı gövde sızdırıyor. Gece boyunca fazladan oksijen kaybettin.' });
  }
  changeStat(s, 'energy', recover - weatherEnergy, r);

  // 3. Morale
  let morale = w.morale * (w.morale < 0 ? shield : 1);
  if (s.shelter.id === 'none') morale -= 4;
  else if (s.shelter.safety >= 60) morale += 2;
  const companions = Object.values(s.characters).filter((c) => c.state === 'companion').length;
  morale += Math.min(3, companions);
  if (has(s, 'photograph')) morale += 1;
  if (s.stats.food < 20) morale -= STARVATION.foodLowMorale;
  changeStat(s, 'morale', morale, r);

  // 4. Shelter wear
  if (s.shelter.id !== 'none') {
    const wear = w.shelterWear * cfg.weatherMult * (1 - s.shelter.protection / 200);
    s.shelter.condition = clamp(Math.round(s.shelter.condition - wear - 1), 0, 100);
    if (s.shelter.condition === 0) {
      notes.push({ en: 'Your shelter has become unlivable. You will need a new place to sleep.', tr: 'Sığınağın artık yaşanmaz hale geldi. Uyuyacak yeni bir yer bulman gerekecek.' });
      s.shelter.safety = Math.max(5, s.shelter.safety - 30);
      s.shelter.comfort = Math.max(5, s.shelter.comfort - 30);
    }
  } else if (w.severity >= 2) {
    changeStat(s, 'health', -3 * cfg.weatherMult, r);
    notes.push({ en: 'Without a shelter, the weather cut straight through you.', tr: 'Bir sığınak olmadan hava doğrudan iliklerine işledi.' });
  }

  // 5. Health: recovery or deprivation penalties
  const zeroWaterNights = s.flags.filter((f) => f === '__dry').length;
  if (s.stats.food <= 0) {
    changeStat(s, 'health', -STARVATION.foodZeroHealth, r);
    changeStat(s, 'energy', -STARVATION.foodZeroEnergy, r);
    notes.push({ en: 'Hunger is gnawing at your strength.', tr: 'Açlık gücünü kemiriyor.' });
  }
  if (s.stats.water <= 0) {
    const pen = STARVATION.waterZeroHealth * (1 + STARVATION.waterEscalation * zeroWaterNights);
    changeStat(s, 'health', -pen, r);
    changeStat(s, 'energy', -STARVATION.waterZeroEnergy, r);
    s.flags.push('__dry');
    notes.push({ en: 'Dehydration is becoming dangerous.', tr: 'Susuzluk tehlikeli bir hal alıyor.' });
  } else {
    s.flags = s.flags.filter((f) => f !== '__dry');
    if (s.stats.water < 15) changeStat(s, 'health', -STARVATION.waterLowHealth, r);
  }
  if (s.stats.energy <= 0) changeStat(s, 'health', -STARVATION.energyZeroHealth, r);
  if (s.stats.morale <= 0) changeStat(s, 'health', -STARVATION.moraleZeroHealth, r);
  if (s.stats.food > 15 && s.stats.water > 15 && s.stats.energy > 10) {
    const regen = 1 + Math.round(comfort / 25) + (s.difficulty === 'story' ? 2 : s.difficulty === 'survivor' ? 1 : 0);
    changeStat(s, 'health', regen, r);
  }

  // 6. Night threats: attacks, animals, disasters
  threat = rollThreat(s, rng, r);
  if (threat) notes.unshift(threat.text);

  // 7. Weather for tomorrow
  const next = s.nextWeather ?? rollWeather(s, rng);
  s.nextWeather = null;

  const consumed: Partial<Stats> = {};
  const gained: Partial<Stats> = {};
  for (const [k, v] of Object.entries(r.statDelta)) {
    if ((v as number) < 0) consumed[k as keyof Stats] = -(v as number);
    else gained[k as keyof Stats] = v as number;
  }
  return {
    day: s.day, consumed, gained,
    healthChange: s.stats.health - healthBefore,
    shelterBefore, shelterAfter: s.shelter.condition,
    weather: s.weather, nextWeather: next, notes, achievements: [], threat,
  };
}

const STEALABLE: ItemId[] = ['cannedFood', 'energyBar', 'driedFruit', 'waterBottle', 'waterPack', 'coconut', 'fish', 'ration', 'oxygenCanister', 'thermos', 'firewood'];

/** Chance of a night threat tonight. */
export function threatChance(s: GameState): number {
  const sc = scenarioOf(s);
  const ch = chapterOf(s.day, totalDaysOf(s));
  const diff = s.difficulty === 'story' ? 0.6 : s.difficulty === 'nightmare' ? 1.15 : 1;
  let p = (sc.threatBase[ch - 1] ?? 0.1) * diff;
  if (s.shelter.id === 'none') p += 0.1;
  p -= Math.max(0, s.shelter.safety - 50) / 500;
  if (s.day <= 1) p = 0;
  return Math.max(0, Math.min(0.45, p));
}

function rollThreat(s: GameState, rng: Rng, r: ReturnType<typeof emptyResult>): NightReport['threat'] {
  const sc = scenarioOf(s);
  if (!rng.chance(threatChance(s))) return undefined;
  const ch = chapterOf(s.day, totalDaysOf(s));
  const pool = sc.threats.filter((t) => (!t.minChapter || ch >= t.minChapter) && (!t.weather || t.weather.includes(s.weather)));
  if (!pool.length) return undefined;
  const t: NightThreat = rng.pickWeighted(pool, (x) => x.weight)!;
  const companions = Object.values(s.characters).filter((c) => c.state === 'companion').length;
  let defend = 0.1 + Math.max(0, s.shelter.safety - 40) / 200 + companions * 0.12;
  if (t.defense?.some((i) => has(s, i))) defend += 0.45;
  const repelled = rng.chance(Math.min(0.85, defend));
  s.runStats.threatsFaced = (s.runStats.threatsFaced ?? 0) + 1;
  if (repelled) {
    s.runStats.threatsRepelled = (s.runStats.threatsRepelled ?? 0) + 1;
    applyEffect(s, t.repelEffect, false, r);
    return { text: t.repelText, repelled: true };
  }
  applyEffect(s, t.effect, true, r);
  if (t.steal) {
    const lost: string[] = [];
    for (let i = 0; i < t.steal; i++) {
      const owned = STEALABLE.filter((id) => has(s, id));
      if (!owned.length) break;
      const id = owned[Math.floor(rng.next() * owned.length)];
      removeItem(s, id, 1);
      lost.push(id);
    }
    if (lost.length) {
      const names = (lang: 'en' | 'tr') => lost.map((id) => ITEMS[id as ItemId].name[lang]).join(', ');
      return { text: { en: `${t.text.en} Lost: ${names('en')}.`, tr: `${t.text.tr} Kaybedilen: ${names('tr')}.` }, repelled: false };
    }
  }
  return { text: t.text, repelled: false };
}
