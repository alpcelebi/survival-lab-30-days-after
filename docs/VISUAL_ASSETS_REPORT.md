# Visual Assets Report — SURVIVAL LAB: 30 DAYS AFTER

All visuals are **original procedural SVG written in TypeScript/React** (`src/assets/art/**`) plus two hand-written
SVG files in `public/`. No downloaded images, no external fonts, no icon packs, no image-generation services.
**Licence:** original work created for this project; it may be used, modified and redistributed with the project.

## Method

- **Seeded procedural generation.** `primitives.tsx` provides a mulberry32 PRNG seeded from a hash of the asset id, so every
  illustration is deterministic (the same id always draws the same picture) while still looking hand-varied.
- **Path packing.** Generators (`skyline`, `windowGrid`, `facadeWindows`, `rubble`, `grass`, `foliage`, `dots`, `streaks`,
  `branches`, `cloudBand`, `gables`, `ridge`, `room`) pack hundreds of shapes (windows, rubble, grass blades, stars, rain) into
  **one `<path>`** each. This keeps scenes at **63–124 SVG elements** (the target was under ~400).
- **Lighting via a "Look".** `makeLook(weather, night)` returns sky colours, haze colour, exposure, rain/fog/snow/storm flags,
  how many windows are candle-lit, and how dark interiors get. Exterior colours go through `atmo()`: first darkened by
  exposure, then faded toward the haze by depth (aerial perspective). Interiors go through `dim()`. Because of this, every scene
  adapts on its own: rain, heavy rain and storm are darker and rainy; fog is washed out and low-contrast; cold is bluish with
  snow and a frost vignette; clear is warmer with a sun glow; night has a moon, stars and amber windows.
- **Layer order:** sky → far city (strong haze) → mid layer → foreground silhouettes → light sources (lanterns, fires, bulbs,
  drawn after the darkening so they glow) → static weather (rain, fog banks, snow, a lightning bolt) → vignette → **one shared
  grain filter** (`feTurbulence`, 1 octave, 7% opacity).
- **Perspective helpers.** `room()` builds one-point-perspective interiors (walls, floor lines, a depth helper).
  `facadeWindows()` draws windows and shelf products on walls seen at an angle. `Street` builds converging façades.
- **Unique ids.** Gradient, clip and filter ids are prefixed with React `useId()`, so many SVGs can sit on one page safely.
- **Memoisation.** `SceneArt`, `Illustration` (endings, chapters, intro, game over), `MenuBackground` and `WeatherFx` render
  through `useMemo`, so they rebuild only when id, weather or night changes.

## Inventory

| Asset | Component / file | Count | Format |
|---|---|---|---|
| Scene illustrations | `SceneArt({id, weather?, night?})` — `scenes/{urban,interiors,infrastructure,community}.tsx` | **36** (+ fallback for unknown ids → residential street) | 1600×900, `xMidYMid slice` |
| Weather × night variants | the same 36 scenes × 7 weathers × day/night | 504 combinations | generated |
| Character portraits | `Portrait({id})` — `portraits.tsx` | **9** (nadia, teo, wren, marta, kai, silas, ozan, iris, novaks group of 4) | 400×500 |
| Item icons | `ItemIcon({id})` — `icons.tsx` | **29** | 64×64, `meet` |
| Achievement badges | `Badge({id, locked})` — `badges.tsx` | **23** × unlocked/locked | 96×96, `meet` |
| Ending illustrations | `EndingArt({id})` — `endings.tsx` | **6** | 1600×900 |
| Chapter cards | `ChapterArt({chapter})` — `cinematic.tsx` | **5** | 1600×900 |
| Intro / game over | `IntroArt`, `GameOverArt` | 2 | 1600×900 |
| Animated menu background | `MenuBackground` | 1 | 1600×900, CSS-animated |
| Logo | `Logo({compact?})`, `Emblem` — `logo.tsx` | full (640×200) + compact (300×64) | `meet`, `role="img"` |
| City map | `CityMapArt` — `map.tsx` | 1 | 100×100, `preserveAspectRatio="none"` |
| Weather overlay | `WeatherFx({weather, reducedMotion})` — `weatherfx.tsx` | 7 weather types | overlay `div` + SVG |
| Favicon | `public/favicon.svg` | 1 | 64×64 |
| Social preview | `public/og-image.svg` | 1 | 1200×630 |

TypeScript completeness checks: `SCENES: Record<SceneName, SceneDef>`, `Record<CharacterId,…>`, `Record<ItemId,…>`,
`Record<EndingId,…>` and `Record<BadgeId,…>` (`BADGE_IDS` copies the 23 achievement ids). A missing id is a compile error.

### Scenes (36)
- **Urban/home:** apartment_damaged (light shaft through the collapsed ceiling, rubble), apartment_window (taped window, curtain,
  candle), street_residential (converging blocks, wrecks, dead tree), rooftop_view (panorama, Signal Hill mast, river glint,
  bucket garden), flooded_street (mirrored reflections, rowing survivor), storm_sky (shelf cloud, pylons, lightning; forced
  to stormy weather), fog_street (old-town gables and lamps fading into fog), cold_night (snow, barrel fire, huddled figures;
  forced night), rain_alley (fire escape, puddles, bare bulb), alley_encounter (backlit stranger, long shadow, warning paint).
- **Interiors:** grocery_interior (perspective aisles, toppled cart, FRESHWAY sign), pharmacy_interior (neat shelves, scales,
  lantern), school_hall (gym, hoop, camp cots), school_classroom (chalk drawings, tilted desks), hospital_reception (flooded
  floor, red emergency light), office_lobby (curtain-wall atrium, vines, escalator), library_ruin (tree through the floor, sky
  hole), basement_shelter (bunks, warm lantern, supplies), workshop_interior (pegboard, engine on hoist, roller door),
  radio_room (dials, amber scope, map with string, mast at the window; forced night).
- **Infrastructure:** industrial_yard (sawtooth roofs, chimneys, gantry, containers, forklift), station_platform (iron arches,
  stalled train, departure board), station_tunnel (receding rings, red emergency lamp, light at the end), subway_entrance,
  parking_garage (B2 columns, strip light), highway_overpass (car jam on the deck, sign gantry), bridge (truss perspective,
  barricade), canal_lock (lock gates, balance beam, narrowboat), harbor_evac (gantry cranes, ship, fence, "EVAC B-3" paint),
  radio_tower (lattice mast, guy wires, hut, aviation lights).
- **Community/nature:** camp_gate (barricade, lantern gate, watchtower), camp_interior (tents, string lights, cooking tripod),
  campfire_night (seated figures, sparks; forced night), market_trade (tarp stalls, price board, trader), park_overgrown
  (fountain, rusted swings, deer), ruined_church (pointed arcades, rose window, candles, light rays).

### Endings
evacuation (ships at the harbour at dawn, crowd on the quay), community (lantern-lit camp around a fire), lone (a figure on a
rooftop garden at golden hour), guardian (a figure leading the family along a road with telegraph poles), lostSignal (empty
radio station, static on the screen), newBeginning (green northern valley at sunrise, river, houses, wind turbine).

### Chapters
1 leaving home at dawn · 2 climbing rubble toward a looted market · 3 a hand offered across a fire while the other figure keeps
a hand hidden · 4 the city closing in under a storm · 5 the fork in the road: harbour or Signal Hill.

### Map geography (matches `LOCATIONS`)
Old town (walled outline, warm blocks) in the west around pharmacy (22,44); the river curves down the east past riverside
(84,44) to the sea; the canal runs west from the river through the industrial district (78,62); the coast, piers and sea are in
the south-east at evacZone (88,84); Signal Hill's contour rings and mast are at radioTower (70,16); the sports field oval is at
camp (18,72); the station building and railway are at (58,74); the hospital cross is at (64,34); a park is north of the school.
The map uses `preserveAspectRatio="none"`, so x%/y% markers line up for any container shape. There are no text labels
(language-neutral), only an "N" on the compass.

## Style guide

- **Palette** (`P` in `primitives.tsx`): charcoal `#141513 #1a1c19 #22241f #2c2f29`; olive `#4a5240 #6b7358`, moss `#3b4434`;
  greys `#5d625c #80857d #a3a69c`, steel `#3a403f`, concrete `#6e706a`; copper `#c98a3c`, amber `#e0a85a`, flame `#f3c06e`;
  emergency red `#c4413a`; bone `#d8cfb8`, paper `#bfb49a`; water `#33413f`, sea `#2c3a3d`.
- Silhouettes are near-black (`#0c0d0c`). Warm light sources are amber radial glows. Cool light (moon, flashlight, floodlights)
  is pale `#e8ecea`. Red is used only for danger and signal (aviation lights, emergency lamps, warning paint).
- No neon, no glassmorphism, no glossy gradients. Gradients are used only for sky, glows, fog banks, light shafts and vignette.
- **Icons:** bone line-work (2.5 stroke, round joins) over muted fills; readable at 40 px (checked on the contact sheet).
- **Badges:** five emblem shapes (shield, hex, round, star, diamond) with a copper→amber bevel and a unique amber glyph each.
  Locked badges are grey with the glyph dimmed and a padlock.
- **Portraits:** graphic-novel busts with split lighting (a shaded half-face), coloured rim light, vignette and grain. Each has a
  prop: Nadia — stethoscope and medic patch; Teo — goggles, stubble, wrench; Wren — hood and scarf; Marta — lantern; Kai —
  hoodie and a family photo; Silas — wide-brim hat, gold tooth, watch chain; Ozan — glasses, beard, headphones, radio waves;
  Iris — sharp bob and an ID badge with a lantern mark; the Novaks — grandfather, mother and two children.
- **Typography:** system font stacks only (`Bahnschrift / DIN Alternate / Arial Narrow / system-ui`). Text that must fit uses
  `textLength`, so the logo fits whichever font is available.

## Motion & accessibility

- `MenuBackground`: drifting smoke and clouds, three groups of window lights flickering at different rates, a pulsing mast
  beacon, rising embers. `WeatherFx`: falling rain (two speeds), drifting fog banks, falling snow with a frost vignette, and
  for storms one gentle glow every 9 s (peak opacity 0.16; no rapid flashing).
- All animation is plain CSS inside an inline `<style>`. It is turned off by `@media (prefers-reduced-motion: reduce)`, by the
  `html.reduced-motion` class, and (for WeatherFx) by the `reducedMotion` prop, which renders a static version.
  Checked in Chromium: the computed `animation-name` is `none` in both reduced-motion cases.
- Decorative SVGs are `aria-hidden`. The weather overlay is `pointer-events: none`. The Logo has `role="img"` and an `aria-label`.

## Optimisation notes

- Element counts per scene (cloudy day; generated by `renderToStaticMarkup`): min 63 (station_tunnel), max 124 (camp_gate).
  Markup size: mostly 5–90 KB; the largest are park_overgrown (~140 KB) and cold_night (~120 KB), because of grass and window
  path data. Weather and night variants add about 5–10 elements.
- One grain filter per SVG, 1 octave. No blur filters. Fog uses gradients, not `feGaussianBlur`.
- Deterministic RNG, so re-renders are stable and server and client output match for the same props.

## Verification

- `npx tsc -b`: no errors.
- A throwaway script in `/tmp` rendered every asset with `react-dom/server` into a contact sheet, screenshotted with Playwright
  at 1600 px wide and reviewed visually (scenes, weather/night variants, portraits, icons at 64/40 px, badges, endings,
  chapters, intro, game over, menu, map with all 12 location markers overlaid, logo, WeatherFx static states, OG image, favicon).
