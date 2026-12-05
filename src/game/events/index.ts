import type { GameEvent } from '../models/types';
import { N1_EVENTS } from './n1';
import { N2_EVENTS } from './n2';

/** The complete, static event library (no runtime generation). */
export const EVENTS: GameEvent[] = [...N1_EVENTS, ...N2_EVENTS];
export const EVENT_MAP: Record<string, GameEvent> = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
