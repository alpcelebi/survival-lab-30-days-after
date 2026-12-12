import { EVENT_MAP } from '../../game/events';
import { LOCATIONS } from '../../game/world/locations';
import type { GameState, ShelterId } from '../../game/models/types';

export const SHELTER_SCENE: Record<ShelterId, string> = {
  none: 'cold_night', apartment: 'apartment_window', school: 'school_classroom', camp: 'camp_interior',
  station: 'station_platform', rooftop: 'rooftop_view', workshop: 'workshop_interior',
  fuselage: 'island_fuselage', palmHut: 'island_campfire', cave: 'island_cave',
  bus: 'snow_road', snowCave: 'snow_cave', lodge: 'snow_lodge', ranger: 'snow_cabin',
  habitat: 'mars_hab', lavaShelter: 'mars_lavatube', rover: 'mars_surface',
};

/** Which illustration fits the current moment of the day. */
export function sceneFor(s: GameState): string {
  if ((s.phase === 'event' || s.phase === 'outcome') && s.currentEventId) {
    return EVENT_MAP[s.currentEventId]?.scene ?? LOCATIONS[s.location].scene;
  }
  if (s.phase === 'camp' || s.phase === 'night') return SHELTER_SCENE[s.shelter.id];
  return LOCATIONS[s.location].scene;
}

export const isNight = (s: GameState) => s.phase === 'night';
