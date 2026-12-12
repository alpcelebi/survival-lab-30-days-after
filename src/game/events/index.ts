import type { GameEvent, ScenarioId } from '../models/types';
import { N1_EVENTS } from './n1';
import { N2_EVENTS } from './n2';
import { CITY_THREATS } from './threats/city';
import { ISLAND_EVENTS } from './island';
import { BLIZZARD_EVENTS } from './blizzard';
import { MARS_EVENTS } from './mars';
import { CREATURE_EVENTS } from './threats/creatures';

/** The complete, static event library (no runtime generation). */
export const EVENTS: GameEvent[] = [...N1_EVENTS, ...N2_EVENTS, ...CITY_THREATS, ...ISLAND_EVENTS, ...BLIZZARD_EVENTS, ...MARS_EVENTS, ...CREATURE_EVENTS];
export const EVENT_MAP: Record<string, GameEvent> = Object.fromEntries(EVENTS.map((e) => [e.id, e]));

const BY_SCENARIO: Record<ScenarioId, GameEvent[]> = { city: [], island: [], blizzard: [], mars: [] };
EVENTS.forEach((e) => BY_SCENARIO[e.scenario ?? 'city'].push(e));
/** Events of one scenario. */
export const eventsFor = (scenario: ScenarioId | undefined): GameEvent[] => BY_SCENARIO[scenario ?? 'city'];
