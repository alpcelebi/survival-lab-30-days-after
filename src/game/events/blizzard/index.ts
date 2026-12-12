import type { GameEvent } from '../../models/types';
import { BLIZZARD_MAIN } from './main';
import { BLIZZARD_WORLD } from './world';

/** Frozen Cold / blizzard scenario (20 days). */
export const BLIZZARD_EVENTS: GameEvent[] = [...BLIZZARD_MAIN, ...BLIZZARD_WORLD];
