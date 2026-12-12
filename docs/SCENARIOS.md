# Scenarios

The game has four scenarios. They share the same engine and the same daily loop
(morning → event → outcome → camp → night) but each has its own content.

| Scenario | Length | Start | Water stat | Endings |
|---|---|---|---|---|
| `city` — Merrow, 30 Days After | 30 days | Ashgrove apartments | Water | evacuation, community, guardian, lone, lostSignal, newBeginning |
| `island` — Desert Island | 20 days | crash beach, fuselage shelter | Water | islandRescue, islandRaft, islandCastaway |
| `blizzard` — Frozen Cold | 20 days | bus wreck | Water | blizzardSafeZone, blizzardAirlift, blizzardThaw |
| `mars` — Stranded on Mars | 20 sols | habitat module | **Oxygen** | marsAscent, marsRescue, marsLastLog |

## Where things live

- `src/game/scenarios/scenarios.ts`: one `ScenarioDef` per scenario: length, start, start items per difficulty,
  weather tables per chapter, scavenge pool, chapter titles, intro, camp texts, **night threats** and `threatBase`.
- Events: `src/game/events/{island,blizzard,mars}/` (with `scenario` set), city threats in `events/threats/city.ts`,
  creature arcs and disasters in `events/threats/creatures.ts`. `eventsFor(scenario)` filters the pool; an event
  without `scenario` is a city event.
- Endings: `src/game/endings/scenarioEndings.ts`. Locations: `locationsFor(scenario)`.
- Text overrides per scenario (Mars "Sol", "Oxygen", weather names): `src/locales/scenarioText.ts`.
- Art: `src/assets/art/scenes/scenarios.tsx` (25 scenes + ending compositions), `scenarioMap.tsx` (maps).

## Chapters

`chapterOf(day, total)` keeps the city's hand-tuned boundaries for 30 days and splits other lengths evenly
(20 days → chapters of 4 days). Fixed milestones of the new scenarios are on days 1, 4, 8, 12, 16 and 20.

## Night threats

Each night `rollThreat` may trigger one threat from the scenario's list. Chance = `threatBase[chapter]` × difficulty
(story 0.6, survivor 1, nightmare 1.15) + 0.1 without shelter − (shelter safety − 50)/500, never on day 1, max 0.45.
Defence chance grows with shelter safety, companions and the threat's defence items; a repelled threat costs little,
a successful one hurts and can steal consumables.

## Scenario rules

- **Island**: tropical heat drains extra water and food on clear/cloudy days.
- **Blizzard**: one firewood is burned every night (less cold, melts snow for +8 water); without fire you lose health
  unless you sleep in the lodge or ranger post.
- **Mars**: water is oxygen; a fixed oxygen system adds oxygen nightly, a damaged hull (condition < 35) leaks it.

## Creature nemeses

| Creature | Scenario | Arc (flags) | Peaceful outcome |
|---|---|---|---|
| One-Eye (giant feral pack leader) | city | `city_oneeye_howl` → `city_oneeye_raid` → `city_oneeye_final` | feed it twice (`oneeye_fed`) → the pack guards your street |
| Old Scar (saltwater crocodile) | island | `isl_scar_spring` → `isl_scar_hunt` → `isl_scar_final` | fence a pool upstream |
| The Ghost (white grizzly) | blizzard | `bz_ghost_tracks` → `bz_ghost_raid` → `bz_ghost_final` | feed it during the raid (`ghost_fed`) → it lets you pass |
| The Crawler (rogue drone) | mars | `mars_crawler` → `mars_crawler_nest` → `mars_crawler_final` | study it (`crawler_studied`) → reprogram it as a helper |

## Balance

`npm run simulate -- 300 all` writes `docs/simulation-results-all.json` (6 bot strategies × 3 difficulties per scenario).
Current completion rates (story / survivor / nightmare): city 98 / 73 / 10, island 100 / 84 / 12,
blizzard 100 / 73 / 10, Mars 100 / 81 / 9.
