import type { Difficulty, ShelterId, ShelterState, Stats, WeatherId } from '../models/types';

/**
 * Centralized balancing constants. Every resource rule in the engine reads from here.
 * Values tuned with scripts/simulate.ts (see docs/GAME_BALANCE_REPORT.md).
 */
export const TOTAL_DAYS = 30;
export const STAT_MIN = 0;
export const STAT_MAX = 100;
export const REL_MIN = -100;
export const REL_MAX = 100;
export const CRITICAL_THRESHOLD = 20;
export const LOW_THRESHOLD = 35;

export interface DifficultyConfig {
  start: Stats;
  /** Daily base consumption (positive numbers are subtracted). */
  dailyFood: number;
  dailyWater: number;
  /** Energy recovered overnight at a shelter with comfort 50. */
  nightEnergy: number;
  /** Multiplier applied to negative stat effects from events. */
  harmMult: number;
  /** Multiplier applied to positive stat effects from events. */
  gainMult: number;
  /** Added to every risk's fail chance. */
  riskBonus: number;
  /** Multiplier for weather penalties. */
  weatherMult: number;
  /** Starting inventory. */
  startItems: Partial<Record<string, number>>;
  /** Weight multiplier for beneficial (exploration/shelter) events. */
  boonWeight: number;
  scoreMult: number;
}

export const DIFFICULTY: Record<Difficulty, DifficultyConfig> = {
  story: {
    start: { health: 100, food: 80, water: 85, energy: 90, morale: 90 },
    dailyFood: 6, dailyWater: 7, nightEnergy: 22,
    harmMult: 0.7, gainMult: 1.2, riskBonus: -0.1, weatherMult: 0.6,
    startItems: { cannedFood: 2, waterBottle: 2, bandage: 2, flashlight: 1, photograph: 1 },
    boonWeight: 1.4, scoreMult: 1,
  },
  survivor: {
    start: { health: 90, food: 60, water: 65, energy: 75, morale: 75 },
    dailyFood: 7, dailyWater: 8, nightEnergy: 18,
    harmMult: 1, gainMult: 1, riskBonus: 0, weatherMult: 1,
    startItems: { cannedFood: 1, waterBottle: 1, bandage: 1, flashlight: 1, photograph: 1 },
    boonWeight: 1, scoreMult: 1.5,
  },
  nightmare: {
    start: { health: 75, food: 40, water: 45, energy: 60, morale: 60 },
    dailyFood: 8, dailyWater: 9, nightEnergy: 15,
    harmMult: 1.1, gainMult: 0.95, riskBonus: 0.08, weatherMult: 1.3,
    startItems: { waterBottle: 1, flashlight: 1, photograph: 1 },
    boonWeight: 0.8, scoreMult: 2.2,
  },
};

/** Penalties when a resource is empty or very low (applied nightly). */
export const STARVATION = {
  foodZeroHealth: 8, foodZeroEnergy: 10, foodLowMorale: 3,
  waterZeroHealth: 12, waterZeroEnergy: 8, waterLowHealth: 3,
  energyZeroHealth: 5,
  moraleZeroHealth: 2,
  /** Consecutive nights at zero water multiply the health penalty. */
  waterEscalation: 0.35,
};

/** Low-energy risk: below this energy, risky choices are more likely to fail. */
export const LOW_ENERGY_RISK = { threshold: 25, bonus: 0.15 };
/** Choices that cost more energy than you have are blocked. */
export const ENERGY_GATE = true;

export interface WeatherConfig {
  water: number;   // extra daily water drain
  energy: number;  // extra daily energy drain
  morale: number;  // morale change
  shelterWear: number; // shelter condition loss before protection
  severity: number; // 0-3
}

export const WEATHER: Record<WeatherId, WeatherConfig> = {
  clear:     { water: 2, energy: 0, morale: 2, shelterWear: 0, severity: 0 },
  cloudy:    { water: 0, energy: 0, morale: 0, shelterWear: 0, severity: 0 },
  rain:      { water: -2, energy: 2, morale: -1, shelterWear: 3, severity: 1 },
  heavyRain: { water: -3, energy: 4, morale: -2, shelterWear: 6, severity: 2 },
  cold:      { water: 0, energy: 6, morale: -2, shelterWear: 2, severity: 2 },
  fog:       { water: 0, energy: 1, morale: -1, shelterWear: 0, severity: 1 },
  storm:     { water: -2, energy: 6, morale: -4, shelterWear: 12, severity: 3 },
};

/** Weather transition weights per chapter (later chapters are harsher). */
export const WEATHER_TRANSITIONS: Record<number, Record<WeatherId, number>> = {
  1: { clear: 4, cloudy: 4, rain: 2, heavyRain: 0.5, cold: 0.5, fog: 1.5, storm: 0.2 },
  2: { clear: 3, cloudy: 4, rain: 3, heavyRain: 1, cold: 1, fog: 1.5, storm: 0.5 },
  3: { clear: 3, cloudy: 3, rain: 3, heavyRain: 1.5, cold: 1.5, fog: 2, storm: 0.7 },
  4: { clear: 2, cloudy: 3, rain: 3, heavyRain: 2, cold: 2.5, fog: 2, storm: 1.2 },
  5: { clear: 2.5, cloudy: 3, rain: 2, heavyRain: 1.5, cold: 2.5, fog: 2.5, storm: 1 },
};

export const SHELTERS: Record<ShelterId, ShelterState> = {
  none:      { id: 'none', safety: 10, condition: 0, comfort: 5, protection: 5 },
  apartment: { id: 'apartment', safety: 45, condition: 55, comfort: 45, protection: 50 },
  school:    { id: 'school', safety: 55, condition: 70, comfort: 40, protection: 70 },
  camp:      { id: 'camp', safety: 70, condition: 65, comfort: 60, protection: 55 },
  station:   { id: 'station', safety: 50, condition: 60, comfort: 30, protection: 80 },
  rooftop:   { id: 'rooftop', safety: 60, condition: 50, comfort: 35, protection: 30 },
  workshop:  { id: 'workshop', safety: 65, condition: 75, comfort: 50, protection: 75 },
};

/** Chapter boundaries (inclusive start days). */
export const CHAPTERS = [
  { n: 1, start: 1, end: 5 },
  { n: 2, start: 6, end: 10 },
  { n: 3, start: 11, end: 17 },
  { n: 4, start: 18, end: 24 },
  { n: 5, start: 25, end: 30 },
];

export function chapterOf(day: number): number {
  return CHAPTERS.find((c) => day >= c.start && day <= c.end)?.n ?? 5;
}

/** Camp actions available once per day after the outcome. */
export const CAMP = {
  rest: { energy: 14, morale: 3, healthAtComfort: 4 },
  repair: { condition: 14, energy: -10, withKit: 30 },
  scavenge: { energy: -12, failChance: 0.35 },
  reflect: { morale: 8 },
};

/** Inventory capacity (weight units). Backpack raises it. */
export const CAPACITY = { base: 22, backpack: 14 };

/** Score rules (documented in docs/GAME_DESIGN_DOCUMENT.md). */
export const SCORE = {
  perDay: 100,
  perStatPoint: 2,     // sum of final 5 stats * 2
  perHelped: 150,
  perDiscovery: 40,    // per discovered location
  perAchievement: 50,  // achievements unlocked this run
  ending: { evacuation: 1500, community: 1400, lone: 1000, guardian: 1800, lostSignal: 800, newBeginning: 2500 } as Record<string, number>,
  gameOver: 0,
};

export const SAVE_VERSION = 2;
