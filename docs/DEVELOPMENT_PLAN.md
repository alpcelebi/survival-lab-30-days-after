# Development Plan (as executed)

1. Extract the full specification from the prompt (41 sections) — done.
2. Contracts: domain types, balance config, story bible with flag/milestone/scene contracts, art/audio interfaces — Lead.
3. Engine: conditions, effects, inventory, selector, night resolution, phase machine, endings, score, achievements, storage, store — Lead.
4. Parallel production (file ownership enforced):
   - 01-A events ch. 1–3 · 01-B events ch. 3–5 + endings · 02 art + audio · 03 UI, i18n, sharing, PWA.
5. Integration & balancing: simulator with 6 strategies, tuning loop.
6. QA: unit/content/save/localisation tests, deterministic ending paths, Playwright e2e on the production build, screenshots,
   overflow matrix, Lighthouse, offline, security review.
7. Deployment: relative base path, GitHub Actions workflow, README, guides.
8. Final review and delivery (`FINAL_REVIEW.md`).
