# Game Balance Report

Source: `npm run simulate -- 1000` (`scripts/simulate.ts`, engine in `src/game/sim/simulate.ts`).
Raw output: `docs/simulation-results.json`. **3,000 campaigns** (1,000 per difficulty), 46 s on a 4-core container.

> The bots are simple heuristic policies (they also auto-use consumables when a stat drops low, like a reasonable player).
> They do **not** represent real human behaviour; the numbers are relative signals for tuning, not predictions.

## Strategies
random · resource-focused · relationship-focused · risk-averse · exploration-focused · goal-focused (targets one of the six endings in rotation).

## Results (final tuning)

| | Story | Survivor | Nightmare |
|---|---|---|---|
| Completion rate (all strategies) | 98.4% | 81.2% | 24.8% |
| Avg. days survived | 29.9 | 28.3 | 21.3 |
| Avg. day of death | 26.0 | 22.1 | 19.5 |
| Ran out of food at least once | 12.5% | 51.7% | 90.5% |
| Ran out of water at least once | 6.3% | 33.0% | 69.4% |
| Ran out of energy at least once | 0% | 0.1% | 2.2% |
| Average score | 6,047 | 7,943 | 7,143 |

Completion by strategy:

| Strategy | Story | Survivor | Nightmare |
|---|---|---|---|
| random | 90.4% | 28.7% | 3.6% |
| resource | 100% | 98.2% | 55.7% |
| relationship | 100% | 85.0% | 3.6% |
| riskAverse | 100% | 88.0% | 26.3% |
| explore | 100% | 96.4% | 28.3% |
| goal | 100% | 91.0% | 31.3% |

Ending distribution (counts out of 1,000 per difficulty):

| Ending | Story | Survivor | Nightmare |
|---|---|---|---|
| Lone Survivor | 318 | 291 | 99 |
| Evacuation | 290 | 204 | 77 |
| Community | 166 | 143 | 24 |
| Guardian | 102 | 69 | 12 |
| New Beginning (rare) | 73 | 51 | 6 |
| Lost Signal | 35 | 54 | 30 |
| Game over | 16 | 188 | 752 |

## Findings
- **Difficulty ordering holds** on every metric: Story > Survivor > Nightmare. All three are completable; Nightmare is hard but not impossible (a resource-focused bot finishes 55.7%).
- **No dominant strategy** across the board: careless play (random) and pure generosity (relationship) are punished on harder modes; resource hoarding survives best but reaches the Guardian/New Beginning endings less often.
- **All six endings are reached** on all three difficulties (see also the deterministic paths in `ENDING_CONDITIONS.md`).
- **Food is the main pressure**, water second; energy rarely runs out because rest and camp actions recover it. This is intended: food/water create the resource trade-offs in decisions.
- **Events:** 81 of 84 events appeared. The 3 never seen are the repeatable fallback events (`fb_*`), which only fire when no other event is eligible — the content is rich enough that this never happened. Average 26.8 distinct events per campaign (of 81), so each playthrough sees about a third of the library.
- **No repeated unique events** in any run (0 / 3,000). **No inventory inconsistencies** (0 runs with negative, NaN or over-stack quantities).
- **No blocked days**: the simulator throws if a day has no available choice; it never did. An engine rule guarantees it (choices without requirements are never energy-locked).

## Tuning history
1. Initial values (prompt suggestions + first guesses): survivor daily food 8 / water 9; nightmare food 9 / water 10, harm ×1.25, gain ×0.9 →
   completion Story 99.3%, Survivor 71.3%, Nightmare 11% (300 per difficulty). Nightmare too punishing; survivor slightly.
2. Survivor food 7 / water 8; nightmare food 8 / water 9, harm ×1.15 → 99.3% / 81.3% / 18.7%.
3. Nightmare harm ×1.1, gain ×0.95 → final values above.
4. Narrative QA found one event (`mo_two_lives`) where all choices could be energy-locked; fixed by the engine rule above.

Starting stats keep the prompt's suggested values (Story 100/80/85/90/90, Survivor 90/60/65/75/75, Nightmare 75/40/45/60/60).

## Known limitations
- Bots don't read text, so narrative "wisdom" (e.g. distrusting Silas) is not modelled.
- Human playtesting has not been performed.
