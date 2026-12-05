import type { GameEvent } from '../../models/types';
import { MAIN_EARLY } from './main';
import { MAIN_LATE } from './main_late';
import { EXPLORATION } from './exploration';
import { SURVIVORS } from './survivors';
import { MORAL } from './moral';
import { WEATHER_EVENTS } from './weather';
import { SHELTER_EVENTS } from './shelter';
import { DELAYED } from './delayed';
import { RARE } from './rare';
import { FALLBACK } from './fallback';

/** Narrative Director (Agent 01-B) content: chapters 3–5, days 11–30, plus one repeatable fallback. */
export const N2_EVENTS: GameEvent[] = [
  ...MAIN_EARLY, ...MAIN_LATE, ...EXPLORATION, ...SURVIVORS, ...MORAL,
  ...WEATHER_EVENTS, ...SHELTER_EVENTS, ...DELAYED, ...RARE, ...FALLBACK,
];
