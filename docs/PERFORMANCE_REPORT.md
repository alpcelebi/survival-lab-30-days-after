# Performance & Security Report

## Production bundle (`npm run build`)
| Asset | Raw | Gzip |
|---|---|---|
| Main JS (engine, all 84 bilingual events, procedural art, audio) | 827 kB | 280 kB |
| CSS | 57 kB | 11 kB |
| Lazy screen chunks (ending, map, inventory, settings, journal, …) | 0.2–14 kB each | 0.2–5.3 kB |

No images are downloaded for gameplay: every illustration is SVG generated in code; music/SFX are synthesised at runtime.
The only raster files are the social preview and PWA icons.

## Lighthouse 12 (measured, local `vite preview`, headless Chromium)
| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile (default throttling) | **95** | **100** | **100** | 91* |
| Desktop preset | **100** | **100** | **100** | 91* |

Mobile: FCP 2.3 s, LCP 2.6 s, TBT 20 ms, CLS 0. Desktop: FCP 0.5 s, LCP 0.5 s, TBT 0 ms, CLS 0.
*The only failing SEO audit was a missing `robots.txt` (the local server returned the app for it); `public/robots.txt` was added afterwards. Not re-measured.

## Network / offline (Playwright, production preview)
- 6 requests on first load, **0 external requests**, 0 failed requests / 4xx.
- Service worker registers; after the first load, **reloading while offline still shows the game** (PWA offline works).
- The service worker cache name is derived from the hashed main bundle, so a new deployment invalidates old caches.

## Runtime
- Engine transitions are pure functions on cloned state; React re-renders only on state changes.
- Audio: one AudioContext created on first user gesture; timers/oscillators stopped on theme change; suspended when the tab is hidden.
- Weather/menu animations are CSS-only and disabled under reduced motion.

## Security review
- `grep` for secrets (`AIza`, `sk-…`, `api_key`, `apiKey`) in `src`, `public`, `index.html`: **none**. The game needs no API key; the project folder's Gemini key file was **not used, copied, or referenced**.
- No `dangerouslySetInnerHTML`, `eval`, `new Function` or `innerHTML` in `src`.
- Imported saves and everything read from localStorage are validated (`validateSave`: schema version, ranges, known ids, inventory sanitising); corrupted data is backed up and discarded.
- `npm audit --omit=dev`: **0 vulnerabilities**. Runtime dependencies: react, react-dom, lucide-react only.
- No analytics, trackers, accounts, or personal data.
