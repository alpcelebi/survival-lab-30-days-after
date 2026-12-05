# Skills Report

## Environment inspection
Available skills in this Claude Code session included engineering (architecture, code review, testing strategy, debugging), design
(accessibility review, design critique, UX copy), `run`, `simplify`, artifact tools and others. No game-development, Web Audio or
procedural-illustration skill was available.

## Decisions
- **No third-party skills were installed.** Installing external skills would mean running unreviewed instructions; the needed guidance
  (game design, Web Audio, SVG illustration, Playwright) was instead written directly into the project's shared contract documents:
  `docs/NARRATIVE_DESIGN.md` (narrative rules, tone, flag contract), the art/audio contracts in `src/assets/art/index.tsx` and
  `src/services/audio/types.ts`, and the detailed per-agent briefs — the "equivalent reviewed project-level guidance files" the prompt allows.
- Skills actually used: none were invoked as tools. Built-in capabilities used: Agent (sub-agents), Bash, file tools, Playwright,
  Lighthouse (via `npx`, free), the image viewer for screenshot review.
- Cost: no skill, plugin or service with any cost was used.
