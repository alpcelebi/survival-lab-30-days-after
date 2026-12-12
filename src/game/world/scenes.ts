/** Scene illustration ids (rendered by src/assets/art/scenes). Shared contract between narrative and art. */
export const SCENE_IDS = [
  'apartment_damaged', 'apartment_window', 'street_residential', 'grocery_interior', 'pharmacy_interior', 'school_hall',
  'school_classroom', 'hospital_reception', 'industrial_yard', 'workshop_interior', 'station_platform', 'station_tunnel',
  'rooftop_view', 'camp_gate', 'camp_interior', 'harbor_evac', 'radio_tower', 'radio_room', 'flooded_street', 'storm_sky',
  'fog_street', 'cold_night', 'rain_alley', 'alley_encounter', 'bridge', 'park_overgrown', 'parking_garage', 'office_lobby',
  'highway_overpass', 'campfire_night', 'market_trade', 'basement_shelter', 'ruined_church', 'library_ruin', 'canal_lock',
  'subway_entrance',
  // Desert island
  'island_beach', 'island_jungle', 'island_spring', 'island_reef', 'island_cliffs', 'island_cave', 'island_hut', 'island_fuselage', 'island_campfire',
  // Blizzard
  'snow_road', 'snow_forest', 'snow_lake', 'snow_lodge', 'snow_cabin', 'snow_pass', 'snow_camp', 'snow_cave', 'snow_campfire',
  // Mars
  'mars_hab', 'mars_greenhouse', 'mars_surface', 'mars_dish', 'mars_crater', 'mars_lavatube', 'mars_pad',
] as const;
export type SceneName = (typeof SCENE_IDS)[number];
