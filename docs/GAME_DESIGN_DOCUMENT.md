# Game Design Document — SURVIVAL LAB: 30 DAYS AFTER

*Every decision has a consequence. / Her kararın bir sonucu vardır.* — An Agents Lab Experiment by Alperen.codes

## Pitch
A bilingual (EN/TR), cinematic, decision-based survival game. Thirty days after the Silence collapsed the infrastructure of the
fictional coastal city of Merrow, you must survive another thirty days and decide whether the evacuation promised by a broken radio
is real — and who you become on the way. 20–40 minutes per run; autosave supports short sessions. Easy to learn, hard to master.

## Core loop (one day)
1. **Morning** status overview (day, chapter, weather, shelter, warnings) → *Begin the day*.
2. **Event**: one narrative encounter chosen by the event engine; 2–5 choices with trade-offs; some gated by items, relationships or energy, some uncertain (risk).
3. **Outcome**: resources, items, relationships, discoveries, achievements (hidden future consequences are never revealed).
4. **Camp**: one optional action — Rest, Repair shelter (uses a repair kit if carried), Scavenge nearby (risky), Write & reflect, Relocate to an unlocked shelter. Inventory/map/journal/people are available at any time.
5. **End the day** (two-step confirm) → **Night**: consumption, weather, shelter wear, recovery, penalties → night summary → autosave → next day.
Phase guards in the engine make every step idempotent (double clicks / refreshes cannot repeat rewards or consumption).

## Five chapters / 30 days
1 The First Days (1–5) · 2 The Search for Resources (6–10) · 3 Trust and Betrayal (11–17) · 4 The City Closes In (18–24) · 5 The Final Choice (25–30).
15 fixed story milestones (days 1, 2, 5, 8, 10, 11, 14, 17, 18, 21, 24, 25, 27, 29, 30) carry the main plot; the other 15 days draw from
weighted, conditional encounters or scheduled delayed consequences. Each run sees ~27 of 81 unique events.

## Statistics (0–100, clamped)
Health (0 = game over) · Food · Water · Energy · Morale. Food/water at 0 never end the game instantly: they drain health and energy every
night (water escalates). Low energy raises risk and can block demanding optional choices. Low morale costs health at 0 and is affected by
shelter, companions, weather, the personal photograph and decisions. Critical (≤20) and low (≤35) states are shown with colour **and** icon/text.

## Difficulty (`src/game/balance/config.ts`)
| | Story | Survivor | Nightmare |
|---|---|---|---|
| Start H/F/W/E/M | 100/80/85/90/90 | 90/60/65/75/75 | 75/40/45/60/60 |
| Daily food / water | 6 / 7 | 7 / 8 | 8 / 9 |
| Night energy | 22 | 18 | 15 |
| Harm / gain multipliers | ×0.7 / ×1.2 | ×1 / ×1 | ×1.1 / ×0.95 |
| Risk modifier | −10% | 0 | +8% |
| Weather multiplier | ×0.6 | ×1 | ×1.3 |
| Beneficial event weight | ×1.4 | ×1 | ×0.8 |
| Score multiplier | ×1 | ×1.5 | ×2.2 |

## Systems
- **Event engine** (`src/game/engine/selector.ts`): priority fixed milestone > due scheduled consequence > weighted random among eligible events
  (chapter, day range, conditions on flags/items/stats/relationships/character states/location/weather/shelter/difficulty/completed events,
  exclusions) > safe repeatable fallback. Seeded PRNG (mulberry32) stored in the save → reproducible runs, debugging, restoration.
- **Decisions & consequences**: declarative `Effect` (stats, items, relationships, trust, character state, helped, flags, discoveries,
  movement, shelter, scheduled events, forced weather, learned facts). Delayed consequences are real scheduled events stored in `pending`.
- **Inventory**: 29 items in 10 categories, weights & capacity (22, +14 with backpack), stacks, rarity, consumable/permanent, usage
  restrictions (radio needs batteries), passive equipment benefits (boots, raincoat, blanket, flashlight, map, multitool, purification tablets, photograph).
- **Characters**: 9 (Nadia, Teo, Wren, Marta, Kai, Silas, Ozan, Iris, the Novak family) with relationship (−100..100), trust (0..100),
  narrative state, last encounter and learned information.
- **World**: 12 locations on a stylised map, discovered/visited/current/story markers.
- **Weather**: clear, cloudy, rain, heavy rain, cold, fog, storm — chapter-dependent Markov transitions; affects water, energy, morale,
  shelter wear, event availability, visuals and ambience.
- **Shelters**: apartment, school, camp, station, rooftop, workshop — safety, condition, comfort, protection; unlock/move/repair/lose.
- **Endings**: six narrative endings + contextual game over — see `ENDING_CONDITIONS.md`.
- **Achievements**: 23 with explicit conditions, persisted with unlock dates across runs.
- **Statistics**: games started/completed, longest survival, best score, endings, achievements, completions per difficulty, characters helped, deaths, total days, events seen.

## Score (`src/game/engine/score.ts`)
`(days×100 + sum of final stats×2 + helped×150 + discovered locations×40 + achievements this run×50 + ending bonus) × difficulty multiplier`.
Ending bonus: Evacuation 1500, Community 1400, Lone 1000, Guardian 1800, Lost Signal 800, New Beginning 2500, game over 0 (stats count 0 on death).
No global rankings or fabricated comparisons.

## Presentation
Cinematic post-apocalyptic look (charcoal, olive, copper/amber, emergency red), film grain, serif narrative typography, procedural SVG
scenes reacting to weather and night, CSS weather effects, generative Web Audio music and ambience. Mobile-first adaptive layouts.
Full EN/TR localisation, browser-language detection, switch any time.

## Architecture
Pure, platform-independent TypeScript game core in `src/game` (models, balance, engine, events, characters, items, world, endings,
achievements, sim) — reusable for a future React Native port. React UI in `src/features` + `src/components`, store in `src/hooks/useGame.tsx`,
services for storage, audio and sharing. Static hosting only; no backend, no API keys.
