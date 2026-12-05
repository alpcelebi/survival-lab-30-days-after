import {
  Cloud, CloudFog, CloudLightning, CloudRain, CloudRainWind, Droplets, Flame, Heart, Snowflake, Sun, Utensils, Zap,
  type LucideIcon,
} from 'lucide-react';
import type { StatKey, WeatherId } from '../game/models/types';

export const STAT_ICON: Record<StatKey, LucideIcon> = {
  health: Heart, food: Utensils, water: Droplets, energy: Zap, morale: Flame,
};

export const WEATHER_ICON: Record<WeatherId, LucideIcon> = {
  clear: Sun, cloudy: Cloud, rain: CloudRain, heavyRain: CloudRainWind, cold: Snowflake, fog: CloudFog, storm: CloudLightning,
};
