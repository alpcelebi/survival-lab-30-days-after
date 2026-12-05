# Ending Conditions

Defined in `src/game/endings/endings.ts`, resolved by `resolveEnding()` in `src/game/engine/endings.ts`.
On Day 30 the final event `main_departure` sets exactly one `final_*` flag. Endings are then checked **in priority order; the first match wins**. `lone` has no condition, so resolution is always deterministic and never empty.

| Priority | Ending | Exact condition |
|---|---|---|
| 1 | A New Beginning (`newBeginning`) | flags `final_newBeginning`, `truth_found`, `radio_repaired`; Iris relationship ≥ 30; carries `compass` or `evacMap` |
| 2 | The Guardian (`guardian`) | flag `final_guardian`; helped ≥ 4 different characters |
| 3 | The Evacuation (`evacuation`) | flags `final_evac`, `true_route` |
| 4 | The Lost Signal (`lostSignal`) | flag `final_evac`, NOT `true_route` |
| 5 | The Community (`community`) | flags `final_community`, `camp_member`; NOT `camp_banned`; Marta relationship ≥ 25 |
| 6 | The Lone Survivor (`lone`) | fallback (always matches) — normally reached with `final_alone` |

Game over (health 0) is separate and is **not** one of the six endings. Its text is built from the actual final circumstances (day, location, weather, the deprivation that caused it, people helped).

## Final decision contract (`main_departure`, Day 30)

| Choice | Effect | Availability |
|---|---|---|
| `go_evac` | `final_evac` | always |
| `stay_camp` | `final_community` | requires `camp_member`, not `camp_banned` |
| `stay_alone` | `final_alone` | always |
| `guard` | `final_guardian` | requires helped ≥ 4 |
| `north` | `final_newBeginning` | visible only with `truth_found` + `radio_repaired`; requires Iris ≥ 30 and compass or evacuation map |

## How the key conditions are earned
- `true_route`: 24 choices across 12 events (radio repair on Day 25, restored evacuation map on Day 18, Iris on Day 21, station memo on Day 24, harbour scouting, Wren, Silas's pass …).
- `truth_found`: `main_radio_truth` (journal + Iris met), `dl_journal_iris`, `rare_iris_decode`.
- `radio_repaired`: `main_radio_truth` (needs a radio component — obtainable in four ways in chapters 2–3, or bought on Day 25).
- `camp_member`: `main_camp_gates` (Day 8), `mo_camp_shortage`, `dl_marta_promise`, `mo_rations`, `dl_camp_conflict`, `main_eve` (Day 29).
- helped: nine characters can be helped across 30+ choices.

## Deterministic test paths
Found with `scripts/find-ending-paths.ts`, hard-coded in `tests/unit/endings.test.ts`. Each is a fixed seed played through the
**real engine and real content** by the goal-focused bot (30 decisions, reproducible run-to-run):

| Ending | Story | Survivor | Nightmare |
|---|---|---|---|
| Evacuation | seed 1 | seed 1 | seed 1 |
| Community | seed 1 | seed 1 | seed 5 |
| Lone Survivor | seed 1 | seed 1 | seed 1 |
| Guardian | seed 1 | seed 1 | seed 5 |
| Lost Signal | seed 1 | seed 1 | seed 1 |
| New Beginning | seed 1 | seed 1 | seed 5 |

In addition, `tests/e2e/game.spec.ts` reaches each of the six endings **in the browser** by loading a valid Day-30 save
(built with the real engine) and clicking the actual final choice in the UI.
