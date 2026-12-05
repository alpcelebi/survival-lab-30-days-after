/**
 * Renders the static raster assets from their SVG sources with headless Chromium (Playwright):
 *   public/og-image.svg  -> public/og-image.png        (1200x630, social preview)
 *   public/favicon.svg   -> public/icon-192.png        (192x192, PWA icon)
 *                        -> public/icon-512.png        (512x512, PWA icon)
 *                        -> public/apple-touch-icon.png (180x180, iOS home screen)
 * Usage: npm run assets:og
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f: string) => resolve(root, 'public', f);

interface Job { src: string; out: string; w: number; h: number; pad?: number; bg?: string }

const JOBS: Job[] = [
  { src: 'og-image.svg', out: 'og-image.png', w: 1200, h: 630 },
  // Icons get a solid background (app theme colour) and a small safe-zone padding so they
  // also look right as maskable/home-screen icons that are cropped to a circle or squircle.
  { src: 'favicon.svg', out: 'icon-192.png', w: 192, h: 192, pad: 0.1, bg: '#141513' },
  { src: 'favicon.svg', out: 'icon-512.png', w: 512, h: 512, pad: 0.1, bg: '#141513' },
  { src: 'favicon.svg', out: 'apple-touch-icon.png', w: 180, h: 180, pad: 0.1, bg: '#141513' },
];

async function main() {
  const browser = await chromium.launch();
  try {
    for (const j of JOBS) {
      const svg = readFileSync(pub(j.src), 'utf8');
      const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
      const page = await browser.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
      const inset = Math.round((j.pad ?? 0) * j.w);
      await page.setContent(`<!doctype html><html><head><style>
        html,body{margin:0;width:${j.w}px;height:${j.h}px;overflow:hidden;background:${j.bg ?? 'transparent'}}
        img{position:absolute;left:${inset}px;top:${inset}px;width:${j.w - inset * 2}px;height:${j.h - inset * 2}px;display:block}
      </style></head><body><img src="${dataUrl}" alt=""></body></html>`);
      await page.waitForFunction(() => {
        const img = document.querySelector('img');
        return !!img && img.complete && img.naturalWidth > 0;
      });
      await page.screenshot({ path: pub(j.out), omitBackground: !j.bg, clip: { x: 0, y: 0, width: j.w, height: j.h } });
      await page.close();
      console.log(`rendered public/${j.out} (${j.w}x${j.h}) from public/${j.src}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
