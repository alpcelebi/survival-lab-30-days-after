import type { GameEvent } from '../../models/types';
import { MARS_MAIN } from './main';
import { MARS_WORLD } from './world';

/** Stranded on Mars scenario (20 sols). */
export const MARS_EVENTS: GameEvent[] = [...MARS_MAIN, ...MARS_WORLD];
