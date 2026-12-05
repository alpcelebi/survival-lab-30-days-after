/** Scene illustration ids (rendered by src/assets/art/scenes). Shared contract between narrative and art. */
export const SCENE_IDS = [
  'apartment_damaged', 'apartment_window', 'street_residential', 'grocery_interior', 'pharmacy_interior', 'school_hall',
  'school_classroom', 'hospital_reception', 'industrial_yard', 'workshop_interior', 'station_platform', 'station_tunnel',
  'rooftop_view', 'camp_gate', 'camp_interior', 'harbor_evac', 'radio_tower', 'radio_room', 'flooded_street', 'storm_sky',
  'fog_street', 'cold_night', 'rain_alley', 'alley_encounter', 'bridge', 'park_overgrown', 'parking_garage', 'office_lobby',
  'highway_overpass', 'campfire_night', 'market_trade', 'basement_shelter', 'ruined_church', 'library_ruin', 'canal_lock',
  'subway_entrance',
] as const;
export type SceneName = (typeof SCENE_IDS)[number];
