import type { GameEvent } from '../../models/types';
import { ISLAND_MAIN } from './main';
import { ISLAND_WORLD } from './world';
import { ISLAND_THREATS } from './threats';

/** Desert island scenario (20 days). */
export const ISLAND_EVENTS: GameEvent[] = [...ISLAND_MAIN, ...ISLAND_WORLD, ...ISLAND_THREATS];
