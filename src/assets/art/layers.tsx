/**
 * Reusable React SVG layers for scene illustrations: defs (gradients + shared grain filter), sky,
 * city silhouettes, static weather, figures, vehicles, lights. Original procedural art.
 */
import { useId, useMemo, type ReactNode } from 'react';
import {
  P, atmo, bolt, dim, branches, cloudBand, dots, f, foliage, hashStr, mix, mulberry, rr, skyline, streaks, windowGrid,
  type Look, type Rng,
} from './primitives';

export interface Ctx {
  L: Look; r: Rng; u: (n: string) => string; url: (n: string) => string;
  /** atmospheric colour for exteriors (depth 0 near .. 1 far) */ a: (c: string, depth: number) => string;
  /** dimmed colour for interiors */ d: (c: string, extra?: number) => string;
}
export function makeCtx(L: Look, r: Rng, uid: string): Ctx {
  return { L, r, u: (n) => `${uid}${n}`, url: (n) => `url(#${uid}${n})`, a: (c, d) => atmo(L, c, d), d: (c, e) => dim(L, c, e) };
}

/** Clipped view through an opening (window, hole) showing the sky gradient plus children. */
export function ViewPort({ c, id, d, children }: { c: Ctx; id: string; d: string; children?: ReactNode }) {
  return (
    <g>
      <clipPath id={c.u(id)}><path d={d} /></clipPath>
      <g clipPath={c.url(id)}>
        <rect width="1600" height="900" fill={c.url('sky')} />
        {c.L.moon && <circle cx="1150" cy="160" r="22" fill="#d9d8c8" opacity="0.85" />}
        {children}
      </g>
    </g>
  );
}

export function SceneDefs({ c }: { c: Ctx }) {
  const { L, u } = c;
  return (
    <defs>
      <linearGradient id={u('sky')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={L.skyTop} /><stop offset="0.55" stopColor={L.skyMid} /><stop offset="1" stopColor={L.skyLow} />
      </linearGradient>
      <radialGradient id={u('gw')}>
        <stop offset="0" stopColor={P.flame} stopOpacity="0.85" /><stop offset="0.25" stopColor={P.amber} stopOpacity="0.4" />
        <stop offset="1" stopColor={P.copper} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={u('gc')}>
        <stop offset="0" stopColor="#e8ecea" stopOpacity="0.7" /><stop offset="0.3" stopColor="#c9d2d2" stopOpacity="0.25" />
        <stop offset="1" stopColor="#c9d2d2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={u('gr')}>
        <stop offset="0" stopColor="#e2554b" stopOpacity="0.8" /><stop offset="1" stopColor={P.red} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={u('fog')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={L.haze} stopOpacity="0" /><stop offset="0.5" stopColor={L.haze} stopOpacity="0.85" />
        <stop offset="1" stopColor={L.haze} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={u('shaft')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f1e6c8" stopOpacity="0.32" /><stop offset="1" stopColor="#f1e6c8" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={u('refl')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={L.skyLow} stopOpacity="0.55" /><stop offset="1" stopColor={L.skyTop} stopOpacity="0.15" />
      </linearGradient>
      <radialGradient id={u('vig')} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#050607" stopOpacity="0" /><stop offset="1" stopColor="#050607" stopOpacity="0.78" />
      </radialGradient>
      <radialGradient id={u('frost')} cx="0.5" cy="0.5" r="0.72">
        <stop offset="0.6" stopColor="#dfe9ee" stopOpacity="0" /><stop offset="1" stopColor="#dfe9ee" stopOpacity="0.4" />
      </radialGradient>
      <filter id={u('grain')} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="7" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
  );
}

/** Sky gradient + sun/moon, stars and cloud bands. */
export function Sky({ c, horizon = 560, clouds = 3 }: { c: Ctx; horizon?: number; clouds?: number }) {
  const { L, r } = c;
  const heavy = L.rain >= 2 || L.weather === 'cloudy' || L.storm;
  const cloudCol = L.night ? mix(L.skyMid, '#000000', 0.25) : mix(L.skyTop, L.skyMid, 0.5);
  const n = heavy ? clouds + 1 : clouds;
  const sunX = rr(r, 300, 1300);
  return (
    <g>
      <rect width="1600" height="900" fill={c.url('sky')} />
      {L.stars && <path d={dots(r, 0, 1600, 0, horizon * 0.8, 140)} stroke="#d9dccf" strokeWidth="2" strokeLinecap="round" opacity="0.55" />}
      {L.moon && <g><circle cx={sunX} cy={150} r={120} fill={c.url('gc')} /><circle cx={sunX} cy={150} r={26} fill="#d9d8c8" opacity="0.9" /></g>}
      {L.sun && <g><circle cx={sunX} cy={horizon - 120} r={360} fill={c.url('gw')} opacity="0.6" /><circle cx={sunX} cy={horizon - 120} r={38} fill="#f2d7a0" opacity="0.75" /></g>}
      <rect y={horizon - 160} width="1600" height="200" fill={c.url('fog')} opacity={L.night ? 0.25 : 0.45} />
      {Array.from({ length: n }, (_, i) => {
        const y = 30 + i * (horizon * 0.6) / n + rr(r, -20, 20);
        const x0 = r() < 0.5 ? -300 : rr(r, -100, 700), x1 = x0 < 0 && r() < 0.6 ? rr(r, 900, 1500) : 1900;
        return <path key={i} d={cloudBand(r, x0, x1, y, 40 + i * 22, 90 + i * 30)} fill={mix(cloudCol, L.skyLow, (i + 0.5) / (n + 1))}
          opacity={(heavy ? 0.6 : 0.32) - i * 0.05} />;
      })}
    </g>
  );
}

/** A city skyline layer with window grids. depth 0..1 controls aerial perspective. */
export function City({ c, base, depth, minH, maxH, minW = 50, maxW = 130, x0 = -50, x1 = 1650, damage = 0.25, windows = true, color = P.char2 }:
  { c: Ctx; base: number; depth: number; minH: number; maxH: number; minW?: number; maxW?: number; x0?: number; x1?: number; damage?: number; windows?: boolean; color?: string }) {
  const { L, r } = c;
  const s = skyline(r, { x0, x1, base, minH, maxH, minW, maxW, damage });
  const scale = 1 - depth * 0.6;
  const w = windows ? windowGrid(r, s.blds, { cw: 16 * scale, ch: 22 * scale, ww: 7 * scale, wh: 10 * scale, lit: L.litWindows * (1 - depth * 0.5) }) : null;
  const body = c.a(color, depth);
  return (
    <g>
      <path d={s.d} fill={body} />
      {w && <path d={w.dark} fill={mix(body, L.night ? '#000000' : L.skyLow, L.night ? 0.4 : 0.22)} />}
      {w && w.lit && <path d={w.lit} fill={P.amber} opacity={L.night ? 0.85 : 0.35} />}
    </g>
  );
}

/** Rising smoke column built from soft blobs. */
export function Smoke({ c, x, y, h, w = 60, opacity = 0.35 }: { c: Ctx; x: number; y: number; h: number; w?: number; opacity?: number }) {
  const { r, L } = c;
  let d = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    d += foliage(r, x + t * t * h * 0.6, y - t * h, w * (0.4 + t), w * 0.35 * (0.5 + t), 2, w * (0.25 + t * 0.4));
  }
  return <path d={d} fill={L.night ? '#2a2d2c' : mix(L.haze, '#3a3c38', 0.5)} opacity={opacity} />;
}

/** Static weather rendering for illustrations (animated version lives in WeatherFx). */
export function WeatherStatic({ c, boltX }: { c: Ctx; boltX?: number }) {
  const { L, r } = c;
  return (
    <g>
      {L.storm && (() => {
        const b = bolt(r, boltX ?? rr(r, 300, 1300), 0, 420);
        return <g><ellipse cx={boltX ?? 800} cy={200} rx={420} ry={240} fill={c.url('gc')} opacity="0.35" />
          <path d={b.d} stroke="#eef2f0" strokeWidth="3" fill="none" opacity="0.8" /><path d={b.fork} stroke="#eef2f0" strokeWidth="1.5" fill="none" opacity="0.5" /></g>;
      })()}
      {L.rain > 0 && <g stroke={L.night ? '#8b979b' : '#c4ccce'} strokeLinecap="round" fill="none">
        <path d={streaks(r, 60 + L.rain * 60, 26, -0.18)} strokeWidth="1" opacity="0.28" />
        <path d={streaks(r, 25 + L.rain * 25, 46, -0.2)} strokeWidth="1.6" opacity="0.32" />
      </g>}
      {L.fog > 0 && <g opacity={L.fog}>
        <rect x="-50" y="380" width="1700" height="320" fill={c.url('fog')} />
        <rect x="-50" y="560" width="1700" height="360" fill={c.url('fog')} opacity="0.8" />
        <rect width="1600" height="900" fill={L.haze} opacity={0.18 * L.fog} />
      </g>}
      {L.snow && <g>
        <path d={dots(r, 0, 1600, 0, 900, 110)} stroke="#eef3f4" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d={dots(r, 0, 1600, 0, 900, 70)} stroke="#eef3f4" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
        <rect width="1600" height="900" fill={c.url('frost')} />
      </g>}
    </g>
  );
}

export type Fx = 'full' | 'none' | { x: number; y: number; w: number; h: number }[];

/** Final scene frame: defs, background sky, content, weather, vignette and grain. */
export function Frame({ c, className, children, fx = 'full', sky = true, horizon, boltX, title, vb = '0 0 1600 900' }:
  { c: Ctx; className?: string; children: ReactNode; fx?: Fx; sky?: boolean; horizon?: number; boltX?: number; title?: string; vb?: string }) {
  return (
    <svg className={className} viewBox={vb} preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <SceneDefs c={c} />
      {Array.isArray(fx) && <clipPath id={c.u('fxclip')}>{fx.map((q, i) => <rect key={i} x={q.x} y={q.y} width={q.w} height={q.h} />)}</clipPath>}
      {sky && <Sky c={c} horizon={horizon} />}
      {children}
      {fx === 'full' && <WeatherStatic c={c} boltX={boltX} />}
      {Array.isArray(fx) && <g clipPath={c.url('fxclip')}><WeatherStatic c={c} boltX={boltX} /></g>}
      <rect width="1600" height="900" fill={c.url('vig')} />
      <rect width="1600" height="900" filter={c.url('grain')} opacity="0.07" />
    </svg>
  );
}

// ---------------------------------------------------------------- characters & props

const HEAD = 'M-7,-88a7,7 0 1,0 14,0a7,7 0 1,0 -14,0Z';
const HOOD = 'M-9,-84C-11,-99 11,-99 9,-84L7,-79H-7Z';
const BODY = 'M-5,-80C-10,-80 -14,-78 -15,-72L-17,-44C-17,-40 -14,-39 -13,-42L-12,-60L-11,-36H11L12,-60L13,-42C14,-39 17,-40 17,-44L15,-72C14,-78 10,-80 5,-80Z';
const COAT = 'M-11,-36L-13,-22H13L11,-36Z';
const LEGS = 'M-10,-37L-9,0H-2L0,-30L2,0H9L10,-37Z';
const WALK = 'M-10,-37L-16,0H-9L0,-28L5,0H12L10,-37Z';
const PACK = 'M10,-77h6c3,0 4,2 4,5v24c0,3 -2,4 -4,4h-6Z';

export function Figure({ x, y, s = 1, color = P.ink, hood, coat, pack, walk, flip, child, opacity }:
  { x: number; y: number; s?: number; color?: string; hood?: boolean; coat?: boolean; pack?: boolean; walk?: boolean; flip?: boolean; child?: boolean; opacity?: number }) {
  const sc = child ? s * 0.62 : s;
  return (
    <g transform={`translate(${f(x)},${f(y)}) scale(${flip ? -sc : sc},${sc})`} fill={color} opacity={opacity}>
      <path d={(hood ? HOOD : HEAD) + BODY + (coat ? COAT : '') + (walk ? WALK : LEGS) + (pack ? PACK : '')} />
      {child && <circle cx="0" cy="-88" r="9" />}
    </g>
  );
}

export function Car({ x, y, s = 1, flip, color = P.char2, wreck, tilt = 0 }: { x: number; y: number; s?: number; flip?: boolean; color?: string; wreck?: boolean; tilt?: number }) {
  return (
    <g transform={`translate(${f(x)},${f(y)}) rotate(${tilt}) scale(${flip ? -s : s},${s})`}>
      <path d="M-60,-10L-56,-22L-32,-26L-16,-42L22,-43L40,-27L58,-23L61,-10L59,-4H-60Z" fill={color} />
      <path d="M-12,-38L-24,-27H0V-38ZM4,-38V-27H33L20,-38Z" fill={mix(color, '#9aa3a3', wreck ? 0.12 : 0.25)} />
      <circle cx="-34" cy="-5" r="10" fill={P.ink} />
      {!wreck && <circle cx="36" cy="-5" r="10" fill={P.ink} />}
      {wreck && <path d="M24,-5h24l-4,6h-18Z" fill={P.ink} />}
    </g>
  );
}

/** Hanging/standing lantern with warm glow. */
export function Lantern({ c, x, y, s = 1, glow = 1 }: { c: Ctx; x: number; y: number; s?: number; glow?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={110 * s * glow * (c.L.night ? 1.4 : 1)} fill={c.url('gw')} opacity={c.L.night ? 0.95 : 0.6} />
      <g transform={`translate(${f(x)},${f(y)}) scale(${s})`}>
        <path d="M-7,-14h14l3,4v20l-3,4h-14l-3,-4v-20Z" fill={P.char1} />
        <rect x="-6" y="-8" width="12" height="16" rx="2" fill={P.flame} />
        <path d="M-5,-14a5,6 0 0,1 10,0" stroke={P.char1} strokeWidth="2" fill="none" />
      </g>
    </g>
  );
}

export function Fire({ c, x, y, s = 1 }: { c: Ctx; x: number; y: number; s?: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y - 20 * s} rx={260 * s} ry={200 * s} fill={c.url('gw')} />
      <g transform={`translate(${f(x)},${f(y)}) scale(${s})`}>
        <path d="M-34,0L30,-12M-30,-10L34,2" stroke={P.char1} strokeWidth="9" strokeLinecap="round" />
        <path d="M-22,-4C-26,-30 -8,-36 -10,-62C4,-44 2,-36 8,-50C18,-30 26,-24 20,-4Z" fill={P.copper} />
        <path d="M-12,-4C-14,-22 -2,-26 -2,-42C8,-28 14,-20 10,-4Z" fill={P.flame} />
      </g>
      <path d={dots(c.r, x - 60 * s, x + 60 * s, y - 220 * s, y - 70 * s, 14)} stroke={P.amber} strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

export function DeadTree({ c, x, y, h, color }: { c: Ctx; x: number; y: number; h: number; color: string }) {
  const b = branches(c.r, x, y, h * 0.4, -Math.PI / 2 + rr(c.r, -0.1, 0.1), 5);
  return (
    <g stroke={color} strokeLinecap="round" fill="none">
      {b.map((d, i) => <path key={i} d={d} strokeWidth={f(h * 0.05 / (i + 1))} />)}
    </g>
  );
}

export function LeafyTree({ c, x, y, h, color, trunk }: { c: Ctx; x: number; y: number; h: number; color: string; trunk?: string }) {
  return (
    <g>
      <path d={`M${x - h * 0.03},${y}L${x - h * 0.015},${y - h * 0.6}H${x + h * 0.015}L${x + h * 0.03},${y}Z`} fill={trunk ?? mix(color, '#000000', 0.4)} />
      <path d={foliage(c.r, x, y - h * 0.68, h * 0.28, h * 0.25, 14, h * 0.12)} fill={color} />
      <path d={foliage(c.r, x - h * 0.06, y - h * 0.76, h * 0.18, h * 0.14, 7, h * 0.08)} fill={mix(color, '#c9c28a', 0.12)} />
    </g>
  );
}

export function StreetLamp({ c, x, y, h, lit, color }: { c: Ctx; x: number; y: number; h: number; lit?: boolean; color: string }) {
  return (
    <g>
      {lit && <circle cx={x + h * 0.18} cy={y - h + 8} r={h * 0.6} fill={c.url('gw')} />}
      <path d={`M${x - 3},${y}V${y - h}q0,-10 10,-10h${h * 0.18 - 6}v6h${-(h * 0.18 - 6)}q-4,0 -4,4V${y}Z`} fill={color} />
      <path d={`M${x + h * 0.12},${y - h + 2}h${h * 0.12}l-3,6h${-(h * 0.12 - 6)}Z`} fill={lit ? P.flame : color} />
    </g>
  );
}

/** Ground plane with optional perspective road lines. */
export function Ground({ c, y, color, vp }: { c: Ctx; y: number; color: string; vp?: number }) {
  return (
    <g>
      <rect x="0" y={y} width="1600" height={900 - y} fill={c.a(color, 0.05)} />
      {vp !== undefined && <path d={`M${vp - 6},${y}L${vp - 240},900M${vp + 6},${y}L${vp + 240},900`} stroke={c.a(P.grey2, 0.2)} strokeWidth="4" strokeDasharray="30 40" opacity="0.5" />}
    </g>
  );
}

/** Generic memoised illustration with its own Look (used by endings, chapters, intro, game over). */
export function Illustration({ seed, look, draw, className, fx, horizon, boltX, sky }:
  { seed: string; look: Look; draw: (c: Ctx) => ReactNode; className?: string; fx?: Fx; horizon?: number; boltX?: number; sky?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return useMemo(() => {
    const c = makeCtx(look, mulberry(hashStr(seed)), `i${uid}`);
    return <Frame c={c} className={className} fx={fx} horizon={horizon} boltX={boltX} sky={sky}>{draw(c)}</Frame>;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, className, uid]);
}
