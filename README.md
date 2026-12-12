# SURVIVAL LAB — 30 DAYS AFTER

**Every decision has a consequence.** · **Her kararın bir sonucu vardır.**
*An Agents Lab Experiment by Alperen.codes*

A cinematic, bilingual (English / Türkçe) narrative survival game for desktop and mobile browsers. Thirty days after the Silence
shut down the fictional city of Merrow, a broken radio promises an evacuation. Survive thirty more days, manage five resources,
earn (or lose) the trust of nine survivors, and discover whether the signal is real. 20–40 minutes per run, autosaved.

**▶ Play: https://alpcelebi.github.io/survival-lab-30-days-after/**

![Gameplay](docs/screenshots/1440-en-gameplay.png)

## Features
- **4 scenarios** chosen on a scenario screen: *Merrow — 30 Days After* (city, 30 days), *Desert Island* (plane crash, 20 days),
  *Frozen Cold* (blizzard, 20 days) and *Stranded on Mars* (damaged station, 20 sols). Each has its own world map, events,
  characters, night threats, weather and 3 endings (see [docs/SCENARIOS.md](docs/SCENARIOS.md))
- Night attacks and sudden natural disasters in every scenario, plus a recurring **creature nemesis** per world
  (One-Eye, Old Scar, the Ghost, the Crawler) with a three-step arc that can end in a fight, an escape or an unlikely truce
- City campaign: 30 days in 5 chapters, **84 events (81 unique + 3 fallback), 286 choices**, all written in English and Turkish
- Real branching: narrative flags, item/relationship-gated choices, risky choices, **scheduled delayed consequences**
- 5 survival stats, 3 difficulty levels, 29 items with capacity and equipment effects, 9 characters with relationship & trust
- 12 map locations, 7 weather states, 6 shelters, day/night cycle with camp actions
- **15 narrative endings** (6 city + 3 per new scenario) + contextual game over, 23 achievements, statistics, transparent score
- Shareable result card (PNG download, Web Share, copy text/link)
- All art is original procedural SVG (36 scenes, 9 portraits, 29 item icons, 23 badges, 6 endings, map, weather FX);
  all music & sound is original Web Audio synthesis (3 themes, ambience, 11 SFX)
- Accessible (keyboard, screen-reader labels, reduced motion, text size, independent audio controls), installable PWA, works offline
- Static app: no backend, no accounts, no trackers, no API keys, zero running cost

## Commands
```bash
npm install            # install
npm run dev            # dev server (http://localhost:5173)
npm test               # 91 unit / content / save / localisation tests (Vitest)
npm run test:e2e       # 25 browser tests on the production build (Playwright)
npm run simulate       # balance simulation; npm run simulate -- 1000 for 3,000 campaigns
npx tsx scripts/validate-content.ts   # content validator
npm run build          # production build → dist/
npm run preview        # serve the build
```

## Deploy to GitHub Pages
Push to a GitHub repository, set **Settings → Pages → Source: GitHub Actions**, push to `main`.
`.github/workflows/deploy.yml` typechecks, tests and deploys. Works from any subdirectory (`base: './'`). See `docs/DEPLOYMENT_GUIDE.md`.

## How to play
Each morning check your stats, then face the day's situation and choose. Choices cost and give resources, change relationships and
can come back days later. In the evening do one camp action (rest, repair, scavenge, reflect, relocate), then the night consumes food and water.
Food or water at zero hurts your health every night; health at zero ends the run. Reach Day 30 and make the final choice.

## Project structure
```
src/game/        pure TypeScript core (models, balance, engine, events, characters, items, world, endings, achievements, sim)
src/features/    screens · src/components/ shared UI · src/hooks/useGame.tsx store
src/services/    storage (versioned saves) · audio (Web Audio) · sharing (result card)
src/assets/art/  procedural SVG art · src/locales/ EN/TR UI strings · src/styles/ design system
tests/unit, tests/e2e, scripts/, docs/
```

## Documentation
[Development plan](docs/DEVELOPMENT_PLAN.md) · [Agent report](docs/AGENT_REPORT.md) · [Skills](docs/SKILLS_REPORT.md) ·
[Game design](docs/GAME_DESIGN_DOCUMENT.md) · [Narrative](docs/NARRATIVE_DESIGN.md) · [Event catalog](docs/EVENT_CATALOG.md) ·
[Endings](docs/ENDING_CONDITIONS.md) · [Balance](docs/GAME_BALANCE_REPORT.md) · [Visual assets](docs/VISUAL_ASSETS_REPORT.md) ·
[Audio](docs/AUDIO_REPORT.md) · [Tests](docs/TEST_REPORT.md) · [Performance & security](docs/PERFORMANCE_REPORT.md) ·
[Final review](docs/FINAL_REVIEW.md) · [Deployment](docs/DEPLOYMENT_GUIDE.md)

## Credits & licences
Built autonomously by Claude (Lead Orchestrator) with specialist sub-agents for the Agents Lab series by Alperen.codes.
Source under the MIT licence (`LICENSE`). Dependencies: see `THIRD_PARTY_LICENSES.md`.

*This is a work of fiction. The survival mechanics are game rules, not real-world emergency advice.*
