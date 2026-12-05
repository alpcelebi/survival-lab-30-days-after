# Deployment Guide

## Requirements
Node.js 20+ and npm. No accounts, API keys, databases or paid services.

## Local
```bash
npm install
npm run dev          # http://localhost:5173
npm test             # unit + content tests (Vitest)
npx playwright install chromium   # once, if browsers are not installed
npm run test:e2e     # browser tests against the production build
npm run simulate     # balance simulation (writes docs/simulation-results.json)
npm run build        # production build in dist/
npm run preview      # serve dist/ at http://localhost:4173
```

## GitHub Pages (recommended: GitHub Actions)
1. Push this project to a GitHub repository (default branch `main`).
2. Repository → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Push to `main` (or run the workflow manually). `.github/workflows/deploy.yml` installs, typechecks, runs the tests and the content validator, builds and deploys `dist/`.
4. The site appears at `https://<user>.github.io/<repo>/`.

### Manual alternative
`npm run build`, then publish the contents of `dist/` to a `gh-pages` branch (or any static host).

## Base path
`vite.config.ts` uses `base: './'`, so all asset URLs are relative and the build works from any subdirectory without changes.
There is no client-side router (screens are switched in memory), so page refreshes never 404. `public/404.html` redirects to the app just in case.

## Service worker
`public/sw.js` is registered only in production. Its cache version is derived from the hashed main bundle (override with `VITE_BUILD_ID`).
On a new deployment the old cache is deleted on activation. To force an update, reload twice or clear site data.

## Optional environment
`VITE_APP_URL` — URL printed on shareable result cards. If unset, the current page URL is used (no production URL is hard-coded).

## Troubleshooting
- Blank page on Pages → check the Actions log and that Pages source is "GitHub Actions".
- Old version after deploy → service worker cache; hard reload.
- Playwright cannot find a browser → `npx playwright install chromium`.
