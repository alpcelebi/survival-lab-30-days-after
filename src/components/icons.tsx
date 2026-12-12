import {
  Cloud, CloudFog, CloudLightning, CloudRain, CloudRainWind, Droplets, Flame, Heart, Snowflake, Sun, Utensils, Wind, Zap,
  type LucideIcon,
} from 'lucide-react';
import type { ScenarioId, StatKey, WeatherId } from '../game/models/types';

export const STAT_ICON: Record<StatKey, LucideIcon> = {
  health: Heart, food: Utensils, water: Droplets, energy: Zap, morale: Flame,
};

/** Stat icon for a scenario (on Mars the water meter is oxygen). */
export const statIcon = (k: StatKey, scenario?: ScenarioId): LucideIcon => (scenario === 'mars' && k === 'water' ? Wind : STAT_ICON[k]);

export const WEATHER_ICON: Record<WeatherId, LucideIcon> = {
  clear: Sun, cloudy: Cloud, rain: CloudRain, heavyRain: CloudRainWind, cold: Snowflake, fog: CloudFog, storm: CloudLightning,
};
