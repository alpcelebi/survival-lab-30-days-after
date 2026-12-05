# Test Report

All results below come from real runs in the development container (Linux, Node 22, Chromium 1243 via Playwright 1.63) on 2026-12-05.

## Unit, content and simulation tests (Vitest) — `npm test`

```
Test Files  5 passed (5)
     Tests  91 passed (91)
```

| File | Covers |
|---|---|
| `tests/unit/engine.test.ts` | new game per difficulty, difficulty ordering, clamping, daily consumption exactly once, health 0 → game over, food 0 not instantly fatal, event eligibility/selection/uniqueness, fixed-day milestones, flags, delayed consequences, relationships, inventory capacity/stacks, item use & invalid use, weather, shelter wear/repair/relocate, camp action once per day, day/chapter progression, choice gating, seeded risk |
| `tests/unit/save.test.ts` | save/load round trip (refresh), seed + pending consequence restoration, v1→v2 migration, corrupted save recovery with backup, tampered import sanitisation/rejection, profile/statistics/settings persistence & validation, no duplicated rewards/consumption after reload |
| `tests/unit/localization.test.ts` | identical non-empty EN/TR UI key sets (463 keys), every content string bilingual (900+ strings), untranslated-text detection, bilingual share summary |
| `tests/unit/content.test.ts` | ≥80 events and category minimums, validator (`scripts/validate-content.ts`) passes, choices/outcomes, 15 milestones, item/character/location/ending/achievement minimums, every item has a purpose, art exists for every scene/badge, final-decision contract |
| `tests/unit/endings.test.ts` | ending priority & fallbacks, contextual game-over text, 9 deterministic ending paths (all six endings, incl. Nightmare), score formula, achievement conditions, simulation sanity (no blocked days, no repeats, difficulty ordering) |

Content validator (`npx tsx scripts/validate-content.ts`): `Events: 84 unique: 81 … Choices: 286 … Content OK`.

## Browser / E2E tests (Playwright) — `npm run test:e2e`

Runs against the **production build** (`vite build` + `vite preview`).

```
25 passed (29.7s)
```

Projects: `chromium-desktop` (1440×900) and `mobile-pixel7-emulated`. **Mobile is device emulation, not a physical device.**
Firefox and WebKit binaries are not installed in this environment → **UNAVAILABLE** (not tested).

Covered (`tests/e2e/game.spec.ts`): main menu & all menu screens, Continue disabled without save, new game + difficulty + intro,
**five full days played through the UI** (morning → event → choice → outcome → camp action → two-step end-day confirm → night),
First Night / Five Days Later achievements persisted, save + reload + Continue, refresh mid-event keeps the same event and stats,
inventory use (quantity decrements), capacity indicator, remove confirmation, map/journal/people dialogs (Esc closes),
language switch EN→TR during gameplay without losing progress, number-key choice selection, game over (+ death statistic),
**all six endings reached by clicking the real final choice in the UI**, PNG result-card download, copy summary (clipboard verified),
statistics update, reduced motion class persistence, reset-current-game confirmation (cancel keeps / confirm deletes),
no horizontal overflow on menu and gameplay at 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 px in EN and TR.
Every test fails on any console error or uncaught page error — none occurred.

`tests/e2e/screenshots.spec.ts` captures 51 screenshots into `docs/screenshots/` (320/390/768/1440/1920; EN + TR at 390/1440):
menu, intro, gameplay, outcome, inventory, map, journal, statistics, ending.

## Bugs found and fixed during QA
1. A late-game moral event could have every choice energy-locked → engine now never energy-locks a choice without requirements.
2. Turkish main-menu buttons clipped at 320 px; mobile tab labels truncated; "SURVİVAL" uppercase-dotted-İ brand issue (UI agent).
3. Main-menu logo rendered tiny and touched the title (fixed in `menu.css`).
4. A test helper clicked the language toggle instead of Continue, meaning the first overflow check never reached gameplay — fixed and re-run.

## Not tested
Real physical phones/tablets, Firefox, WebKit/Safari, screen-reader software (only semantic/ARIA structure was implemented and checked), audio output by ear (audio engine was exercised in headless Chromium by the art/audio agent with no errors).
