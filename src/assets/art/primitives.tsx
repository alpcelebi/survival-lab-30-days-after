/**
 * Shared procedural-art primitives for SURVIVAL LAB (original work, no external assets).
 * Pure helpers: seeded RNG, colour maths, lighting "looks" per weather/night, and path generators
 * that pack many shapes into a single <path> to keep SVG element counts low.
 */
import type { WeatherId } from '../../game/models/types';

export type Rng = () => number;

/** Deterministic mulberry32 PRNG. */
export function mulberry(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export const rr = (r: Rng, a: number, b: number) => a + r() * (b - a);
export const ri = (r: Rng, a: number, b: number) => Math.floor(rr(r, a, b + 1));
export const pick = <T,>(r: Rng, arr: readonly T[]): T => arr[Math.floor(r() * arr.length) % arr.length];
export const f = (n: number) => Math.round(n * 10) / 10;

/** Core palette (see docs/VISUAL_ASSETS_REPORT.md). */
export const P = {
  ink: '#0c0d0c', char0: '#141513', char1: '#1a1c19', char2: '#22241f', char3: '#2c2f29',
  olive: '#4a5240', olive2: '#6b7358', moss: '#3b4434', grey: '#5d625c', grey2: '#80857d', grey3: '#a3a69c',
  steel: '#3a403f', rust: '#7a4a2c', brick: '#5a3a30', copper: '#c98a3c', amber: '#e0a85a', flame: '#f3c06e',
  red: '#c4413a', bone: '#d8cfb8', paper: '#bfb49a', water: '#33413f', sea: '#2c3a3d', concrete: '#6e706a',
} as const;

const toRgb = (c: string) => {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export function mix(a: string, b: string, t: number): string {
  const k = Math.max(0, Math.min(1, t));
  const A = toRgb(a), B = toRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
}

/** Lighting/atmosphere description derived from weather + time of day. */
export interface Look {
  weather: WeatherId; night: boolean;
  skyTop: string; skyMid: string; skyLow: string; haze: string;
  atmo: number;   // strength of aerial perspective
  light: number;  // 0..1 overall exposure for props
  rain: 0 | 1 | 2 | 3; fog: number; snow: boolean; storm: boolean;
  stars: boolean; moon: boolean; sun: boolean;
  litWindows: number; // fraction of windows with candle/lamp light
  indoorDark: number; // how much interiors are darkened
}

type SkySpec = [string, string, string, string, number, number];
const DAY: Record<WeatherId, SkySpec> = {
  clear: ['#46555a', '#8c8a74', '#cf9f63', '#a2967c', 0.75, 1],
  cloudy: ['#434a4c', '#6f736c', '#9a9a8c', '#8a8c82', 0.7, 0.86],
  rain: ['#2c3336', '#485052', '#67706b', '#5a625f', 0.85, 0.72],
  heavyRain: ['#20272a', '#353d3f', '#505955', '#49524f', 0.95, 0.62],
  storm: ['#12161a', '#262c30', '#423f39', '#353a39', 0.85, 0.52],
  fog: ['#6f736d', '#8e9088', '#a6a69a', '#9d9e94', 1.35, 0.82],
  cold: ['#34424e', '#6c7b84', '#b4bcbc', '#8c9aa1', 0.8, 0.86],
};
const NIGHT: Record<WeatherId, SkySpec> = {
  clear: ['#05070a', '#0e1419', '#1f282c', '#1a2125', 0.75, 0.42],
  cloudy: ['#080a0c', '#12171a', '#2a2a26', '#1c2123', 0.75, 0.38],
  rain: ['#06080a', '#0f1416', '#1c2325', '#182022', 0.85, 0.34],
  heavyRain: ['#050708', '#0c1113', '#172022', '#151c1e', 0.95, 0.3],
  storm: ['#040506', '#0c1013', '#1b1f22', '#141a1c', 0.85, 0.28],
  fog: ['#1a1e1f', '#262b2b', '#363c3b', '#353b3a', 1.3, 0.42],
  cold: ['#05080e', '#0f1823', '#21303c', '#1d2833', 0.8, 0.42],
};

export function makeLook(weather: WeatherId = 'cloudy', night = false): Look {
  const [skyTop, skyMid, skyLow, haze, atmo, light] = (night ? NIGHT : DAY)[weather];
  const rain = weather === 'rain' ? 1 : weather === 'heavyRain' ? 2 : weather === 'storm' ? 3 : 0;
  return {
    weather, night, skyTop, skyMid, skyLow, haze, atmo, light, rain,
    fog: weather === 'fog' ? 1 : weather === 'heavyRain' ? 0.35 : weather === 'rain' ? 0.2 : 0,
    snow: weather === 'cold', storm: weather === 'storm',
    stars: night && (weather === 'clear' || weather === 'cold'), moon: night && (weather === 'clear' || weather === 'cold'),
    sun: !night && (weather === 'clear' || weather === 'cold'),
    litWindows: night ? 0.1 : 0.02,
    indoorDark: night ? 0.55 : weather === 'storm' ? 0.32 : weather === 'heavyRain' ? 0.24 : weather === 'rain' ? 0.16 : 0.06,
  };
}

/** Aerial perspective: darken by exposure, then fade towards haze by depth (0 = foreground, 1 = horizon). */
export function atmo(L: Look, color: string, depth: number): string {
  const lit = mix(color, '#050607', (1 - L.light) * 0.95);
  return mix(lit, L.haze, depth * L.atmo * 0.75);
}
/** Interior dimming. */
export function dim(L: Look, color: string, extra = 0): string {
  return mix(color, '#050607', Math.min(0.85, L.indoorDark + extra));
}

// ---------------------------------------------------------------- path generators

export interface Bld { x: number; w: number; top: number; base: number }

/** City silhouette in ONE path; returns building boxes for window generation. */
export function skyline(r: Rng, o: { x0: number; x1: number; base: number; minH: number; maxH: number; minW: number; maxW: number; damage?: number }) {
  const blds: Bld[] = [];
  let d = '';
  let x = o.x0 - rr(r, 0, o.maxW);
  while (x < o.x1) {
    const w = rr(r, o.minW, o.maxW);
    const h = rr(r, o.minH, o.maxH);
    const top = o.base - h;
    blds.push({ x, w, top, base: o.base });
    d += `M${f(x)},${o.base}V${f(top)}`;
    const roll = r();
    if (roll < (o.damage ?? 0.2)) {
      // broken, jagged top
      const n = ri(r, 3, 6);
      for (let i = 1; i < n; i++) d += `L${f(x + (w * i) / n)},${f(top + rr(r, -6, h * 0.22))}`;
      d += `L${f(x + w)},${f(top + rr(r, 0, h * 0.15))}`;
    } else if (roll < 0.45) {
      // antenna
      const ax = x + w * rr(r, 0.3, 0.7);
      d += `H${f(ax - 2)}V${f(top - rr(r, 15, 45))}h3V${f(top)}H${f(x + w)}`;
    } else if (roll < 0.6) {
      // stepped
      const s = w * 0.3;
      d += `h${f(s)}v${f(-rr(r, 8, 24))}h${f(w - 2 * s)}v${f(rr(r, 8, 24))}H${f(x + w)}`;
    } else if (roll < 0.7) {
      // water tank
      const tx = x + w * 0.55;
      d += `H${f(tx)}v-8h-2v-14h16v14h-2v8H${f(x + w)}`;
    } else d += `H${f(x + w)}`;
    d += `V${o.base}Z`;
    x += w + (r() < 0.25 ? rr(r, 2, 14) : -1);
  }
  return { d, blds };
}

/** Window grids for buildings: dark panes and sparse lit panes, each as a single path. */
export function windowGrid(r: Rng, blds: Bld[], o: { cw: number; ch: number; ww: number; wh: number; lit: number; pad?: number; broken?: number }) {
  let dark = '', lit = '';
  const pad = o.pad ?? 10;
  for (const b of blds) {
    const cols = Math.floor((b.w - pad * 2) / o.cw);
    if (cols < 1) continue;
    const off = (b.w - cols * o.cw) / 2;
    for (let y = b.top + pad + 18; y < b.base - o.wh - 6; y += o.ch) {
      for (let c = 0; c < cols; c++) {
        const q = r();
        if (q < (o.broken ?? 0.12)) continue;
        const wx = b.x + off + c * o.cw + (o.cw - o.ww) / 2;
        const s = `M${f(wx)},${f(y)}h${o.ww}v${o.wh}h${-o.ww}z`;
        if (r() < o.lit) lit += s; else dark += s;
      }
    }
  }
  return { dark, lit };
}

/** Undulating ridge / hill line. */
export function ridge(r: Rng, x0: number, x1: number, y: number, amp: number, step = 80, bottom = 900) {
  let d = `M${x0},${bottom}L${x0},${f(y)}`;
  for (let x = x0; x < x1; x += step) d += `Q${f(x + step / 2)},${f(y + rr(r, -amp, amp))} ${f(x + step)},${f(y + rr(r, -amp / 2, amp / 2))}`;
  return d + `L${x1},${bottom}Z`;
}

/** Soft, flattened cloud band: bumpy top edge, gently wavy underside. */
export function cloudBand(r: Rng, x0: number, x1: number, y: number, h: number, bump = 60) {
  let d = `M${x0},${f(y + h)}L${x0},${f(y)}`;
  let x = x0;
  while (x < x1) {
    const w = rr(r, bump * 1.2, bump * 4);
    d += `a${f(w / 2)},${f(rr(r, w * 0.04, w * 0.13))} 0 0 1 ${f(w)},${f(rr(r, -14, 14))}`;
    x += w;
  }
  d += `L${f(x)},${f(y + h)}`;
  while (x > x0) {
    const w = rr(r, bump * 1.5, bump * 3);
    d += `q${f(-w / 2)},${f(rr(r, -h * 0.25, h * 0.35))} ${f(-w)},0`;
    x -= w;
  }
  return d + 'Z';
}

/** Small irregular polygons (rubble, debris, litter) in one path. */
export function rubble(r: Rng, x0: number, x1: number, y0: number, y1: number, n: number, size: number) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = rr(r, x0, x1), y = rr(r, y0, y1), s = size * rr(r, 0.4, 1.2) * (0.5 + (y - y0) / Math.max(1, y1 - y0));
    d += `M${f(x)},${f(y)}l${f(s * rr(r, 0.4, 1))},${f(-s * rr(r, 0.3, 0.9))}l${f(s * rr(r, 0.3, 0.9))},${f(s * rr(r, 0.1, 0.7))}l${f(-s * rr(r, 0.1, 0.4))},${f(s * 0.3)}z`;
  }
  return d;
}

/** Grass tufts as stroked quadratic strands. */
export function grass(r: Rng, x0: number, x1: number, y0: number, y1: number, n: number, h: number) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = rr(r, x0, x1), y = rr(r, y0, y1), k = h * rr(r, 0.5, 1.2) * (0.4 + (y - y0) / Math.max(1, y1 - y0));
    d += `M${f(x)},${f(y)}q${f(rr(r, -k / 3, k / 3))},${f(-k / 2)} ${f(rr(r, -k / 2, k / 2))},${f(-k)}`;
  }
  return d;
}

/** Recursive bare branches, grouped by depth so outer twigs can be thinner. */
export function branches(r: Rng, x: number, y: number, len: number, ang: number, depth: number, out: string[] = ['', '', '', '']) {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  const lvl = Math.min(3, 4 - depth);
  out[Math.max(0, lvl)] += `M${f(x)},${f(y)}L${f(x2)},${f(y2)}`;
  if (depth > 0) {
    const n = depth > 2 ? 2 : ri(r, 2, 3);
    for (let i = 0; i < n; i++) branches(r, x2, y2, len * rr(r, 0.6, 0.78), ang + rr(r, -0.7, 0.7), depth - 1, out);
  }
  return out;
}

/** Foliage blob cluster as one path of circles. */
export function foliage(r: Rng, cx: number, cy: number, rx: number, ry: number, n: number, rad: number) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, k = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k, q = rad * rr(r, 0.6, 1.2);
    d += `M${f(x - q)},${f(y)}a${f(q)},${f(q)} 0 1,0 ${f(q * 2)},0a${f(q)},${f(q)} 0 1,0 ${f(-q * 2)},0`;
  }
  return d;
}

/** Dots (snow, stars, sparks) drawn as zero-length round-capped strokes in one path. */
export function dots(r: Rng, x0: number, x1: number, y0: number, y1: number, n: number) {
  let d = '';
  for (let i = 0; i < n; i++) d += `M${f(rr(r, x0, x1))},${f(rr(r, y0, y1))}h0.01`;
  return d;
}

/** Slanted streaks (rain). */
export function streaks(r: Rng, n: number, len: number, slant: number, w = 1600, h = 900) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const l = len * rr(r, 0.5, 1.2);
    d += `M${f(rr(r, -50, w))},${f(rr(r, -40, h))}l${f(slant * l)},${f(l)}`;
  }
  return d;
}

/** Jagged lightning bolt with a couple of forks. */
export function bolt(r: Rng, x: number, y: number, len: number) {
  let d = `M${x},${y}`, cx = x, cy = y, fork = '';
  const steps = 9;
  for (let i = 0; i < steps; i++) {
    cx += rr(r, -26, 26); cy += len / steps;
    d += `L${f(cx)},${f(cy)}`;
    if (i === 3 || i === 6) {
      let fx = cx, fy = cy;
      fork += `M${f(fx)},${f(fy)}`;
      for (let j = 0; j < 3; j++) { fx += rr(r, 10, 34) * (i === 3 ? 1 : -1); fy += len / 14; fork += `L${f(fx)},${f(fy)}`; }
    }
  }
  return { d, fork };
}

/** Crack lines on walls. */
export function crack(r: Rng, x: number, y: number, len: number, ang: number) {
  let d = `M${f(x)},${f(y)}`, cx = x, cy = y, br = '';
  for (let i = 0; i < 7; i++) {
    const a = ang + rr(r, -0.6, 0.6), l = len / 7;
    cx += Math.cos(a) * l; cy += Math.sin(a) * l;
    d += `L${f(cx)},${f(cy)}`;
    if (r() < 0.35) br += `M${f(cx)},${f(cy)}l${f(rr(r, -25, 25))},${f(rr(r, 5, 30))}`;
  }
  return d + br;
}

/** One-point perspective room. Back wall b; returns wall polygons and a floor-depth helper. */
export function room(b: { x: number; y: number; w: number; h: number }) {
  const bx2 = b.x + b.w, by2 = b.y + b.h;
  return {
    back: `M${b.x},${b.y}H${bx2}V${by2}H${b.x}Z`,
    left: `M0,0L${b.x},${b.y}V${by2}L0,900Z`,
    right: `M1600,0L${bx2},${b.y}V${by2}L1600,900Z`,
    ceil: `M0,0H1600L${bx2},${b.y}H${b.x}Z`,
    floor: `M0,900L${b.x},${by2}H${bx2}L1600,900Z`,
    /** t=0 front edge, t=1 back wall. Returns y and x-span of the floor. */
    at(t: number) {
      const y = 900 + (by2 - 900) * t;
      return { y, xl: b.x * t, xr: 1600 + (bx2 - 1600) * t, s: 1 - t * (1 - b.w / 1600) };
    },
    /** Lines radiating from the back wall's floor edge (floor tiles). */
    floorLines(n: number) {
      let d = '';
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        d += `M${f(b.x + b.w * u)},${by2}L${f(-400 + 2400 * u)},900`;
      }
      return d;
    },
    floorRows(n: number) {
      let d = '';
      for (let i = 1; i < n; i++) {
        const t = Math.pow(i / n, 0.55);
        const y = by2 + (900 - by2) * t, xl = b.x * (1 - t), xr = bx2 + (1600 - bx2) * t;
        d += `M${f(xl)},${f(y)}H${f(xr)}`;
      }
      return d;
    },
  };
}

/** Windows on a wall seen in perspective. Near edge at xn (top ytn, bottom ybn), far edge at xf. */
export function facadeWindows(r: Rng, o: { xn: number; xf: number; ytn: number; ybn: number; ytf: number; ybf: number; cols: number; rows: number; lit: number; skip?: number }) {
  const X = (u: number) => o.xn + (o.xf - o.xn) * (1 - Math.pow(1 - u, 1.8));
  const Y = (x: number, v: number) => {
    const t = (x - o.xn) / (o.xf - o.xn || 1);
    const top = o.ytn + (o.ytf - o.ytn) * t, bot = o.ybn + (o.ybf - o.ybn) * t;
    return top + (bot - top) * v;
  };
  let dark = '', lit = '';
  for (let i = 0; i < o.cols; i++) {
    const xa = X((i + 0.25) / o.cols), xb = X((i + 0.75) / o.cols);
    for (let j = 0; j < o.rows; j++) {
      if (r() < (o.skip ?? 0.1)) continue;
      const v0 = (j + 0.25) / o.rows, v1 = (j + 0.75) / o.rows;
      const s = `M${f(xa)},${f(Y(xa, v0))}L${f(xb)},${f(Y(xb, v0))}L${f(xb)},${f(Y(xb, v1))}L${f(xa)},${f(Y(xa, v1))}Z`;
      if (r() < o.lit) lit += s; else dark += s;
    }
  }
  return { dark, lit, X, Y };
}

/** Gabled old-town rooftops. */
export function gables(r: Rng, x0: number, x1: number, base: number, minH: number, maxH: number) {
  let d = '', x = x0;
  while (x < x1) {
    const w = rr(r, 70, 140), h = rr(r, minH, maxH), pk = rr(r, 25, 60);
    d += `M${f(x)},${base}V${f(base - h)}L${f(x + w / 2)},${f(base - h - pk)}L${f(x + w)},${f(base - h)}`;
    if (r() < 0.4) d += `V${f(base - h - pk * 0.5)}h-10v${f(pk * 0.5)}`; // chimney
    d += `V${base}Z`;
    x += w - 2;
  }
  return d;
}
