/**
 * Draws a 1200x630 shareable result card on a canvas. Pure drawing: all text arrives
 * pre-translated, so the card follows the current UI language. No network, no fonts to load.
 */
export interface CardData {
  appTitle: string;      // "SURVIVAL LAB"
  scenario: string;      // "30 DAYS AFTER"
  headline: string;      // ending title or "Did not survive"
  failed: boolean;
  rows: { label: string; value: string }[]; // days, difficulty, score...
  achievement?: { label: string; value: string };
  url: string;
  branding: string;
  seed: number;
}

export const CARD_W = 1200;
export const CARD_H = 630;
const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';
const SANS = '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number, size: number, family: string, weight = '600', min = 18): number {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${family}`; if (ctx.measureText(text).width <= maxW) break; s -= 2; } while (s > min);
  return s;
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  let cx = x;
  for (const ch of text) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + spacing; }
  return cx;
}

export function drawResultCard(canvas: HTMLCanvasElement, d: CardData) {
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const r = rng(d.seed);

  // Sky.
  const sky = ctx.createLinearGradient(0, 0, 0, CARD_H);
  sky.addColorStop(0, '#121311');
  sky.addColorStop(0.55, d.failed ? '#2a1a17' : '#2b2519');
  sky.addColorStop(1, '#0d0e0c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Horizon glow.
  const glow = ctx.createRadialGradient(860, 470, 20, 860, 470, 520);
  glow.addColorStop(0, d.failed ? 'rgba(196,65,58,0.42)' : 'rgba(224,168,90,0.42)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Distant + near skyline.
  const skyline = (base: number, maxH: number, color: string, wmin: number, wmax: number, windows: boolean) => {
    ctx.fillStyle = color;
    let x = -20;
    while (x < CARD_W + 20) {
      const w = wmin + r() * (wmax - wmin);
      const h = maxH * (0.35 + r() * 0.65);
      ctx.fillRect(x, base - h, w, h + 200);
      if (r() < 0.18) ctx.fillRect(x + w / 2 - 2, base - h - 40 * r() - 10, 3, 60); // antenna
      if (windows) {
        for (let wy = base - h + 12; wy < base - 8; wy += 16) {
          for (let wx = x + 6; wx < x + w - 8; wx += 12) {
            if (r() < 0.035) { ctx.fillStyle = 'rgba(224,168,90,0.55)'; ctx.fillRect(wx, wy, 4, 6); ctx.fillStyle = color; }
          }
        }
      }
      x += w + r() * 6;
    }
  };
  skyline(520, 260, '#1c1d1a', 40, 90, false);
  skyline(560, 200, '#121310', 50, 120, true);
  // Crane silhouette.
  ctx.strokeStyle = '#121310'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(1040, 560); ctx.lineTo(1040, 250); ctx.lineTo(1180, 250); ctx.moveTo(940, 250); ctx.lineTo(1040, 250); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1150, 250); ctx.lineTo(1150, 330); ctx.stroke();
  ctx.fillStyle = '#0c0d0b'; ctx.fillRect(0, 560, CARD_W, 70);

  // Rain / dust streaks.
  ctx.strokeStyle = 'rgba(200,200,190,0.06)'; ctx.lineWidth = 1;
  for (let i = 0; i < 140; i++) { const x = r() * CARD_W; const y = r() * CARD_H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke(); }
  // Grain.
  for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * 0.05})`; ctx.fillRect(r() * CARD_W, r() * CARD_H, 1, 1); }

  // Left readability panel + vignette.
  const panel = ctx.createLinearGradient(0, 0, 760, 0);
  panel.addColorStop(0, 'rgba(12,13,11,0.92)'); panel.addColorStop(0.75, 'rgba(12,13,11,0.6)'); panel.addColorStop(1, 'rgba(12,13,11,0)');
  ctx.fillStyle = panel; ctx.fillRect(0, 0, CARD_W, CARD_H);
  const vig = ctx.createRadialGradient(CARD_W / 2, CARD_H / 2, 250, CARD_W / 2, CARD_H / 2, 760);
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Frame.
  ctx.strokeStyle = 'rgba(201,138,60,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(24, 24, CARD_W - 48, CARD_H - 48);

  // Title block.
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#e0a85a'; ctx.font = `700 22px ${SANS}`;
  spaced(ctx, d.appTitle.toUpperCase(), 72, 96, 6);
  ctx.fillStyle = '#ece6d6';
  fitText(ctx, d.scenario.toUpperCase(), 640, 54, SANS, '800', 30);
  spaced(ctx, d.scenario.toUpperCase(), 70, 154, 3);
  ctx.fillStyle = 'rgba(201,138,60,0.8)'; ctx.fillRect(72, 178, 80, 3);

  // Headline (ending).
  ctx.fillStyle = d.failed ? '#e07a70' : '#f2ead8';
  fitText(ctx, d.headline, 660, 50, SERIF, '600', 26);
  ctx.fillText(d.headline, 72, 250);

  // Stat rows.
  let y = 318;
  const colW = 210;
  d.rows.forEach((row, i) => {
    const x = 72 + i * colW;
    ctx.fillStyle = '#9d9a8c'; ctx.font = `600 15px ${SANS}`;
    spaced(ctx, row.label.toUpperCase(), x, y, 1.5);
    ctx.fillStyle = '#ece6d6';
    fitText(ctx, row.value, colW - 20, 40, SANS, '700', 20);
    ctx.fillText(row.value, x, y + 46);
  });
  y += 110;
  if (d.achievement) {
    ctx.fillStyle = '#9d9a8c'; ctx.font = `600 15px ${SANS}`;
    spaced(ctx, d.achievement.label.toUpperCase(), 72, y, 1.5);
    ctx.fillStyle = '#e0a85a';
    fitText(ctx, `★ ${d.achievement.value}`, 640, 28, SERIF, '600', 18);
    ctx.fillText(`★ ${d.achievement.value}`, 72, y + 36);
  }

  // Footer.
  ctx.fillStyle = '#c9c3b3'; ctx.font = `500 18px ${SANS}`;
  fitText(ctx, d.url, 620, 18, SANS, '500', 12);
  ctx.fillText(d.url, 72, CARD_H - 62);
  ctx.fillStyle = '#8f8b7e'; ctx.font = `500 16px ${SANS}`;
  const bw = ctx.measureText(d.branding).width;
  ctx.fillText(d.branding, CARD_W - 72 - bw, CARD_H - 62);
}
