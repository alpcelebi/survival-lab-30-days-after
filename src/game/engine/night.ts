import { DIFFICULTY, STARVATION, WEATHER, WEATHER_TRANSITIONS, chapterOf } from '../balance/config';
import type { GameState, Loc, NightReport, Stats, WeatherId } from '../models/types';
import { clamp } from '../utils/math';
import { Rng } from '../utils/rng';
import { changeStat, emptyResult } from './effects';

const has = (s: GameState, id: keyof GameState['inventory']) => (s.inventory[id] ?? 0) > 0;

export function rollWeather(s: GameState, rng: Rng): WeatherId {
  const table = WEATHER_TRANSITIONS[chapterOf(s.day + 1)];
  const ids = Object.keys(table) as WeatherId[];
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

  // 6. Weather for tomorrow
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
    weather: s.weather, nextWeather: next, notes, achievements: [],
  };
}
