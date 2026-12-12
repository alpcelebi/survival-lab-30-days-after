/**
 * Scenes for the island, blizzard and Mars scenarios. Built from a small set of reusable
 * procedural layers (palms, sea, pines, snowfields, Martian terrain, habitat modules).
 * Original procedural SVG.
 */
import type { ReactNode } from 'react';
import { P, dots, f, foliage, grass, mix, ridge, rr, rubble } from '../primitives';
import { Figure, Fire, Lantern, Smoke, type Ctx } from '../layers';
import type { SceneDef } from './types';
import type { SceneName } from '../../../game/world/scenes';

// ============================================================ shared layers

/** Leaning palm tree with fronds. */
export function Palm({ c, x, y, h, lean = 0.2, depth = 0, flip = false }: { c: Ctx; x: number; y: number; h: number; lean?: number; depth?: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  const tx = x + s * h * lean, ty = y - h;
  const trunk = c.a('#5a4632', depth), leaf = c.a('#3e5a32', depth);
  const fronds = Array.from({ length: 7 }, (_, i) => {
    const a = -Math.PI + (i / 6) * Math.PI + rr(c.r, -0.15, 0.15);
    const len = h * rr(c.r, 0.38, 0.5);
    const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.5 + len * 0.35;
    const mx = tx + Math.cos(a) * len * 0.5, my = ty + Math.sin(a) * len * 0.5 - len * 0.12;
    return `M${f(tx)},${f(ty)}Q${f(mx)},${f(my - 10)} ${f(ex)},${f(ey)}Q${f(mx)},${f(my + 14)} ${f(tx)},${f(ty)}Z`;
  }).join('');
  return (
    <g>
      <path d={`M${x - 10},${y}Q${f(x + s * h * lean * 0.2)},${f(y - h * 0.6)} ${f(tx - 5)},${f(ty)}L${f(tx + 5)},${f(ty)}Q${f(x + s * h * lean * 0.3 + 10)},${f(y - h * 0.6)} ${x + 10},${y}Z`} fill={trunk} />
      <path d={Array.from({ length: 8 }, (_, i) => { const k = i / 8; const px = x + (tx - x) * k * k; const py = y - h * k; return `M${f(px - 8)},${f(py)}h16`; }).join('')} stroke={mix(trunk, '#000000', 0.3)} strokeWidth="3" />
      <path d={fronds} fill={leaf} />
      <circle cx={tx - 6} cy={ty + 8} r={h * 0.025} fill={c.a('#4a3a22', depth)} /><circle cx={tx + 8} cy={ty + 10} r={h * 0.025} fill={c.a('#4a3a22', depth)} />
    </g>
  );
}

/** Sea band from the horizon with glinting wave lines. */
function Sea({ c, y, color = P.sea }: { c: Ctx; y: number; color?: string }) {
  let waves = '';
  for (let i = 0; i < 40; i++) { const yy = y + Math.pow(rr(c.r, 0, 1), 1.6) * (900 - y); const w = 20 + (yy - y) * 0.4; waves += `M${f(rr(c.r, 0, 1600))},${f(yy)}h${f(w)}`; }
  return (
    <g>
      <rect x="0" y={y} width="1600" height={900 - y} fill={c.a(mix(color, '#3a6a72', 0.4), 0.3)} />
      <rect x="0" y={y} width="1600" height={900 - y} fill={c.url('refl')} opacity="0.35" />
      <path d={waves} stroke={c.a('#cfe0dc', 0.3)} strokeWidth="3" opacity="0.4" strokeLinecap="round" />
    </g>
  );
}

function Beach({ c, y, wet = true }: { c: Ctx; y: number; wet?: boolean }) {
  return (
    <g>
      <path d={`M0,${y + 40}Q400,${y - 10} 800,${y + 20}T1600,${y}V900H0Z`} fill={c.a('#b8a47a', 0.1)} />
      {wet && <path d={`M0,${y + 40}Q400,${y - 10} 800,${y + 20}T1600,${y}`} stroke={c.a('#e8e2cc', 0.1)} strokeWidth="6" fill="none" opacity="0.7" />}
      <path d={dots(c.r, 0, 1600, y + 60, 900, 120)} stroke={c.a('#8a7a58', 0.05)} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function JungleWall({ c, y, depth = 0.4, color = '#2e4428' }: { c: Ctx; y: number; depth?: number; color?: string }) {
  return (
    <g>
      <path d={foliage(c.r, 800, y, 900, 90, 60, 70)} fill={c.a(color, depth)} />
      <path d={foliage(c.r, 800, y + 60, 900, 60, 40, 50)} fill={c.a(mix(color, '#000000', 0.25), depth * 0.6)} />
    </g>
  );
}

/** Snow-capped mountain range. */
function Mountains({ c, y, depth = 0.6, color = '#4a5a6a' }: { c: Ctx; y: number; depth?: number; color?: string }) {
  let d = `M-20,${y + 200}`, caps = '';
  let x = -20;
  while (x < 1640) {
    const w = rr(c.r, 180, 360), h = rr(c.r, 140, 300);
    const px = x + w / 2, py = y - h;
    d += `L${f(px)},${f(py)}L${f(x + w)},${f(y + rr(c.r, -30, 30))}`;
    caps += `M${f(px)},${f(py)}L${f(px - w * 0.14)},${f(py + h * 0.28)}l${f(w * 0.05)},${f(-h * 0.05)}l${f(w * 0.05)},${f(h * 0.07)}l${f(w * 0.05)},${f(-h * 0.06)}L${f(px + w * 0.14)},${f(py + h * 0.28)}Z`;
    x += w;
  }
  d += 'L1640,900L-20,900Z';
  return <g><path d={d} fill={c.a(color, depth)} /><path d={caps} fill={c.a('#e8eef0', depth * 0.8)} /></g>;
}

/** Conifer tree, optionally laden with snow. */
export function Pine({ c, x, y, h, depth = 0, snow = true }: { c: Ctx; x: number; y: number; h: number; depth?: number; snow?: boolean }) {
  const col = c.a('#1e2e26', depth), sn = c.a('#e2e8ea', depth * 0.7);
  let tiers = '', caps = '';
  for (let i = 0; i < 4; i++) {
    const ty = y - h * 0.15 - i * h * 0.21, w = h * (0.34 - i * 0.07);
    tiers += `M${f(x - w)},${f(ty)}L${f(x)},${f(ty - h * 0.32)}L${f(x + w)},${f(ty)}Z`;
    caps += `M${f(x - w * 0.55)},${f(ty - h * 0.14)}L${f(x)},${f(ty - h * 0.32)}L${f(x + w * 0.55)},${f(ty - h * 0.14)}Q${f(x)},${f(ty - h * 0.1)} ${f(x - w * 0.55)},${f(ty - h * 0.14)}Z`;
  }
  return (
    <g>
      <path d={`M${f(x - h * 0.025)},${y}V${f(y - h * 0.2)}H${f(x + h * 0.025)}V${y}Z`} fill={c.a('#3a2a1e', depth)} />
      <path d={tiers} fill={col} />
      {snow && <path d={caps} fill={sn} />}
    </g>
  );
}

function Snowfield({ c, y, depth = 0.1 }: { c: Ctx; y: number; depth?: number }) {
  return (
    <g>
      <path d={ridge(c.r, -20, 1640, y, 18, 160)} fill={c.a('#c9d2d6', depth)} />
      <path d={ridge(c.r, -20, 1640, y + 120, 24, 200)} fill={c.a('#dfe6e8', depth * 0.5)} />
      <path d={dots(c.r, 0, 1600, y + 30, 900, 60)} stroke={c.a('#9aa8b0', depth)} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

function Snowfall({ c, n = 160 }: { c: Ctx; n?: number }) {
  return <path d={dots(c.r, 0, 1600, 0, 900, n)} stroke="#f0f4f6" strokeWidth="4" strokeLinecap="round" opacity="0.55" />;
}

/** Simple space-suited figure (a Figure with a helmet and pack). */
function Astronaut({ x, y, s = 1, color = '#d8d4cc', flip }: { x: number; y: number; s?: number; color?: string; flip?: boolean }) {
  return (
    <g>
      <Figure x={x} y={y} s={s} color={color} pack flip={flip} coat />
      <circle cx={x} cy={y - 88 * s} r={11 * s} fill={color} />
      <path d={`M${f(x - 7 * s)},${f(y - 90 * s)}h${f(14 * s)}v${f(6 * s)}h${f(-14 * s)}Z`} fill="#c98a3c" opacity="0.85" />
    </g>
  );
}

// ---------------------------------------------------------------- Mars

/** Mars sky: butterscotch by day, cold blue-grey dusk at night; dust storms thicken the haze. */
function MarsSky({ c, horizon = 560 }: { c: Ctx; horizon?: number }) {
  const { L } = c;
  const night = L.night, dusty = L.weather === 'fog' || L.storm || L.weather === 'cloudy';
  const top = night ? '#0a0c14' : dusty ? '#8a5a3a' : '#b07a52';
  const mid = night ? '#1c2232' : dusty ? '#b07a4a' : '#d8a070';
  const low = night ? '#3a4a66' : dusty ? '#c89060' : '#e8c09a';
  return (
    <g>
      <defs>
        <linearGradient id={c.u('msky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} /><stop offset="0.6" stopColor={mid} /><stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={c.url('msky')} />
      {night && <path d={dots(c.r, 0, 1600, 0, horizon * 0.85, 180)} stroke="#e0e4f0" strokeWidth="2" strokeLinecap="round" opacity="0.7" />}
      {night ? <g><circle cx="1240" cy="140" r="8" fill="#cfd8e8" /><circle cx="420" cy="220" r="5" fill="#d8d0c0" /></g>
        : <g><circle cx="1150" cy={horizon - 260} r="160" fill="#f4e8d8" opacity="0.18" /><circle cx="1150" cy={horizon - 260} r="22" fill="#fbf4e8" opacity="0.9" /></g>}
      {dusty && <rect y={horizon - 300} width="1600" height="500" fill={night ? '#3a3a4a' : '#c08050'} opacity="0.45" />}
    </g>
  );
}

function MarsGround({ c, y }: { c: Ctx; y: number }) {
  const night = c.L.night;
  const far = night ? '#3a2a2a' : '#9a5a3a', mid = night ? '#2c1e1c' : '#7a4430', near = night ? '#22181a' : '#5e3424';
  return (
    <g>
      <path d={ridge(c.r, -20, 1640, y - 40, 50, 260)} fill={far} opacity="0.9" />
      <path d={ridge(c.r, -20, 1640, y + 30, 26, 180)} fill={mid} />
      <path d={ridge(c.r, -20, 1640, y + 170, 20, 220)} fill={near} />
      <path d={rubble(c.r, 0, 1600, y + 60, 900, 70, 26)} fill={mix(near, '#000000', 0.3)} />
      <path d={rubble(c.r, 0, 1600, y + 40, 880, 40, 16)} fill={mix(mid, '#e8c09a', night ? 0 : 0.15)} opacity="0.7" />
    </g>
  );
}

/** Habitat module: a white cylinder lying on its side with a porthole and lights. */
function HabModule({ c, x, y, w, h, lit = true }: { c: Ctx; x: number; y: number; w: number; h: number; lit?: boolean }) {
  const body = c.L.night ? '#8a8e96' : '#e4e0d8', shade = c.L.night ? '#5a5e66' : '#b0aca4';
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} rx={h / 2} fill={body} />
      <rect x={x} y={y - h * 0.45} width={w} height={h * 0.45} rx={h * 0.2} fill={shade} opacity="0.6" />
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${f(x + w * k)},${f(y - h)}v${h}`} stroke={shade} strokeWidth="3" />)}
      <circle cx={x + w * 0.38} cy={y - h * 0.55} r={h * 0.15} fill={lit ? P.amber : '#3a4250'} opacity={lit ? 0.85 : 1} />
      <circle cx={x + w * 0.62} cy={y - h * 0.55} r={h * 0.15} fill={lit ? P.amber : '#3a4250'} opacity={lit ? 0.6 : 1} />
      <path d={`M${f(x + w * 0.1)},${y}l-12,24M${f(x + w * 0.9)},${y}l12,24`} stroke={shade} strokeWidth="6" />
      {lit && c.L.night && <circle cx={x + w / 2} cy={y - h / 2} r={w * 0.6} fill={c.url('gw')} opacity="0.25" />}
    </g>
  );
}

function SolarPanels({ c, x, y, n, s = 1 }: { c: Ctx; x: number; y: number; n: number; s?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const px = x + i * 120 * s;
        return (
          <g key={i}>
            <path d={`M${f(px + 40 * s)},${y}v${f(-40 * s)}`} stroke="#5a5e66" strokeWidth={4 * s} />
            <path d={`M${f(px)},${f(y - 40 * s)}l${f(20 * s)},${f(-40 * s)}h${f(90 * s)}l${f(-20 * s)},${f(40 * s)}Z`} fill={c.L.night ? '#1a2234' : '#2a3a5a'} />
            <path d={`M${f(px + 10 * s)},${f(y - 60 * s)}h${f(90 * s)}M${f(px + 50 * s)},${f(y - 80 * s)}l${f(-20 * s)},${f(40 * s)}`} stroke="#7a8aa8" strokeWidth={1.5 * s} opacity="0.6" />
          </g>
        );
      })}
    </g>
  );
}

function Dish({ x, y, s = 1, tilt = -20, color = '#d8d4cc' }: { x: number; y: number; s?: number; tilt?: number; color?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-30,0L0,-120L30,0" stroke="#6a6e76" strokeWidth="8" fill="none" />
      <g transform={`translate(0,-130) rotate(${tilt})`}>
        <path d="M-110,0Q0,90 110,0Z" fill={color} /><path d="M-110,0Q0,90 110,0" stroke="#8a8e96" strokeWidth="4" fill="none" />
        <path d="M0,40V-60M-40,10L0,-60L40,10" stroke="#6a6e76" strokeWidth="4" fill="none" /><circle cx="0" cy="-60" r="8" fill={P.red} />
      </g>
    </g>
  );
}

function Rocket({ x, y, s = 1, flame = false }: { x: number; y: number; s?: number; flame?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {flame && <g><ellipse cx="0" cy="40" rx="60" ry="120" fill="#f3c06e" opacity="0.5" /><path d="M-24,0Q0,160 24,0Z" fill="#fbe0a0" /></g>}
      <path d="M-30,0V-200Q0,-280 30,-200V0Z" fill="#e4e0d8" />
      <path d="M-30,-40L-60,10V20L-30,0ZM30,-40L60,10V20L30,0Z" fill={P.red} />
      <circle cx="0" cy="-180" r="12" fill="#3a4a66" stroke="#8a8e96" strokeWidth="4" />
      <path d="M-30,-120h60" stroke="#b0aca4" strokeWidth="4" />
    </g>
  );
}

// ============================================================ helpers per environment

const islandForce = (w: Parameters<NonNullable<SceneDef['force']>>[0], night: boolean) => ({ weather: w === 'cold' ? 'cloudy' as const : w, night });

function Fuselage({ c, x, y, s = 1, depth = 0 }: { c: Ctx; x: number; y: number; s?: number; depth?: number }) {
  const body = c.a('#c9c6bc', depth), shade = c.a('#8a887e', depth);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(-6)`}>
      <path d="M-300,0Q-320,-70 -260,-110H200L260,-60L240,0Z" fill={body} />
      <path d="M-300,0H240" stroke={shade} strokeWidth="10" />
      <path d="M-200,-110L-180,-60L-220,-30L-190,0" stroke={c.a('#2a2622', depth)} strokeWidth="5" fill="none" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-160 + i * 44} y="-90" width="22" height="26" rx="8" fill={c.a('#2a3a44', depth)} />)}
      <path d="M-120,-60h60v60h-60Z" fill={c.a('#14110d', depth)} />
      <path d="M200,-110L280,-220L320,-210L260,-60Z" fill={shade} />
      <path d="M-40,-50L-10,-30h200" stroke={c.a(P.red, depth)} strokeWidth="8" />
    </g>
  );
}

function Hut({ c, x, y, s = 1 }: { c: Ctx; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,0V-90H120V0Z" fill={c.a('#6a5234', 0.1)} />
      <path d="M-160,-80L0,-190L160,-80Z" fill={c.a('#8a7a4a', 0.1)} />
      <path d={Array.from({ length: 14 }, (_, i) => `M${-150 + i * 22},-86l${10 + (i % 3) * 4},-${20 + (i % 4) * 8}`).join('')} stroke={c.a('#5a4a2a', 0.1)} strokeWidth="4" />
      <path d="M-30,0V-70H30V0Z" fill={c.a('#1a140e', 0.1)} />
      <path d="M-120,-90V0M120,-90V0" stroke={c.a('#3a2a1a', 0.1)} strokeWidth="10" />
    </g>
  );
}

function Cabin({ c, x, y, s = 1, lit = true, big = false }: { c: Ctx; x: number; y: number; s?: number; lit?: boolean; big?: boolean }) {
  const w = big ? 260 : 160;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M${-w},0V-140H${w}V0Z`} fill={c.a('#4a3424', 0.1)} />
      <path d={Array.from({ length: 7 }, (_, i) => `M${-w},${-20 - i * 18}H${w}`).join('')} stroke={c.a('#2e2016', 0.1)} strokeWidth="4" />
      <path d={`M${-w - 40},-130L0,${big ? -300 : -250}L${w + 40},-130Z`} fill={c.a('#2a2420', 0.1)} />
      <path d={`M${-w - 40},-130L0,${big ? -300 : -250}L${w + 40},-130L${w + 20},-150L0,${big ? -280 : -232}L${-w - 20},-150Z`} fill={c.a('#e8eef0', 0.05)} />
      <path d="M-30,0V-90H30V0Z" fill={c.a('#1a120c', 0.1)} />
      {[-w * 0.6, w * 0.6].map((wx) => <rect key={wx} x={wx - 26} y={-110} width="52" height="44" fill={lit ? P.amber : c.a('#1a2024', 0.1)} opacity={lit ? 0.85 : 1} />)}
      {big && [-w * 0.6, 0, w * 0.6].map((wx) => <rect key={`u${wx}`} x={wx - 22} y={-200} width="44" height="36" fill={c.a('#1a2024', 0.1)} />)}
      <path d={`M${w * 0.5},${big ? -250 : -210}v-60h30v${big ? 40 : 60}`} fill={c.a('#3a2a20', 0.1)} />
      {lit && c.L.night && <circle cx="0" cy="-80" r={w * 1.4} fill={c.url('gw')} opacity="0.2" />}
    </g>
  );
}

function Bus({ c, x, y, s = 1, tilt = 8 }: { c: Ctx; x: number; y: number; s?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
      <path d="M-260,0V-150Q-260,-170 -240,-170H240Q270,-170 270,-140V0Z" fill={c.a('#b8902c', 0.1)} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-230 + i * 62} y="-150" width="46" height="50" fill={c.a('#26323a', 0.1)} />)}
      <path d="M-260,-60H270" stroke={c.a('#2a2420', 0.1)} strokeWidth="8" />
      <circle cx="-160" cy="0" r="30" fill="#141210" /><circle cx="170" cy="0" r="30" fill="#141210" />
      <path d="M-270,-174Q0,-210 280,-172L270,-160Q0,-196 -260,-162Z" fill={c.a('#eef2f4', 0.05)} />
      <path d="M-280,10Q0,-20 300,8V30H-280Z" fill={c.a('#dfe6e8', 0.05)} />
    </g>
  );
}

// ============================================================ scenes

const n = (c: Ctx) => c.L.night;

export const SCENARIO_SCENES: Partial<Record<SceneName, SceneDef>> & Record<string, SceneDef> = {
  // ------------------------------------------------------------ island
  island_beach: {
    horizon: 520, force: islandForce,
    draw: (c) => (
      <g>
        <Sea c={c} y={520} />
        <Beach c={c} y={640} />
        <Palm c={c} x={220} y={720} h={460} lean={0.3} />
        <Palm c={c} x={1420} y={700} h={400} lean={0.25} flip depth={0.05} />
        <Palm c={c} x={1250} y={660} h={260} lean={0.15} flip depth={0.2} />
        <path d="M820,740l60,-30l80,14l-40,26Z" fill={c.a('#6a5a44', 0.05)} />
        <path d="M600,800l120,-10l10,18l-120,10Z" fill={c.a('#8a8e96', 0.05)} />
        <Figure x={900} y={760} s={1.5} color={P.ink} />
      </g>
    ),
  },
  island_fuselage: {
    horizon: 520, force: islandForce, boltX: 1200,
    draw: (c) => (
      <g>
        <Sea c={c} y={520} />
        <Beach c={c} y={620} />
        <Fuselage c={c} x={760} y={720} s={1.3} />
        <Smoke c={c} x={1060} y={600} h={300} w={50} />
        <Palm c={c} x={120} y={760} h={420} lean={0.25} />
        <path d={rubble(c.r, 300, 1500, 740, 880, 30, 30)} fill={c.a('#8a887e', 0.05)} />
        <path d="M1300,820l90,-20l30,30l-100,20Z M420,860l140,-8l6,20l-140,8Z" fill={c.a('#4a4a52', 0.05)} />
        <Figure x={480} y={800} s={1.4} color={P.ink} walk />
      </g>
    ),
  },
  island_jungle: {
    horizon: 400, force: islandForce,
    draw: (c) => (
      <g>
        <JungleWall c={c} y={320} depth={0.6} />
        <JungleWall c={c} y={520} depth={0.3} color="#2a3e24" />
        <path d="M600,900Q700,700 760,560Q800,500 840,560Q900,700 1000,900Z" fill={c.a('#4a3a26', 0.2)} />
        {[[120, 900, 700], [420, 900, 600], [1200, 900, 640], [1480, 900, 720]].map(([x, y, h], i) => (
          <g key={i}><path d={`M${x - 18},${y}L${x - 10},${y - h}H${x + 10}L${x + 18},${y}Z`} fill={c.a('#2a2016', 0.05)} />
            <path d={foliage(c.r, x, y - h, 180, 80, 14, 60)} fill={c.a('#24361e', 0.1)} /></g>
        ))}
        <path d="M200,0Q260,300 220,600M1300,0Q1340,240 1290,520M900,0Q920,160 880,300" stroke={c.a('#3a5a2a', 0.1)} strokeWidth="6" fill="none" />
        <path d={grass(c.r, 0, 1600, 760, 900, 160, 90)} stroke={c.a('#3e5a2e', 0)} strokeWidth="5" fill="none" />
        <Figure x={800} y={720} s={1.1} color={P.ink} walk pack />
      </g>
    ),
  },
  island_spring: {
    horizon: 420, force: islandForce,
    draw: (c) => (
      <g>
        <JungleWall c={c} y={360} depth={0.5} />
        <path d="M640,200h320v260l-60,60h-200l-60,-60Z" fill={c.a('#5a5a4e', 0.3)} />
        <path d="M760,210h60v320h-60Z" fill={c.a('#cfe0e4', 0.2)} opacity="0.8" />
        <path d="M770,210v320M800,210v320" stroke="#ffffff" strokeWidth="3" opacity="0.4" />
        <ellipse cx="790" cy="640" rx="520" ry="120" fill={c.a('#2e4a4a', 0.15)} />
        <ellipse cx="790" cy="640" rx="520" ry="120" fill={c.url('refl')} opacity="0.4" />
        <path d="M400,620q60,-8 120,0M900,660q80,-8 160,0M620,690q60,-6 120,0" stroke="#dfe8e8" strokeWidth="3" opacity="0.5" fill="none" />
        <path d={foliage(c.r, 180, 760, 260, 120, 20, 70) + foliage(c.r, 1440, 760, 260, 120, 20, 70)} fill={c.a('#24361e', 0.05)} />
        <path d="M0,900V780Q400,740 800,800T1600,780V900Z" fill={c.a('#3a3428', 0)} />
      </g>
    ),
  },
  island_reef: {
    horizon: 480, force: islandForce,
    draw: (c) => (
      <g>
        <Sea c={c} y={480} color="#2c5a5a" />
        <path d="M0,640Q300,600 700,630T1600,610V900H0Z" fill={c.a('#3a7a74', 0.2)} opacity="0.7" />
        <path d={rubble(c.r, 0, 1600, 620, 900, 60, 50)} fill={c.a('#6a5a4a', 0.15)} />
        <path d={foliage(c.r, 300, 760, 200, 40, 12, 26) + foliage(c.r, 1200, 800, 240, 50, 14, 30)} fill={c.a('#c98a6a', 0.2)} opacity="0.7" />
        <path d="M1100,700q40,-20 80,0q-40,20 -80,0Z" fill={c.a('#1a2a2a', 0.1)} />
        <path d="M1120,690l20,-30l10,30" fill={c.a('#1a2a2a', 0.1)} />
        <Figure x={600} y={720} s={1.3} color={P.ink} />
        <path d="M540,720q60,-12 120,0" stroke="#dfe8e8" strokeWidth="3" opacity="0.6" fill="none" />
      </g>
    ),
  },
  island_cliffs: {
    horizon: 560, force: islandForce,
    draw: (c) => (
      <g>
        <Sea c={c} y={560} />
        <path d="M900,900V420L960,300L1080,260L1200,200L1360,180L1500,220L1640,200V900Z" fill={c.a('#5a5248', 0.15)} />
        <path d="M900,420L960,300L1080,260L1200,200L1360,180L1500,220L1640,200" stroke={c.a('#3e5a32', 0.15)} strokeWidth="24" fill="none" />
        <path d="M960,320l40,580M1100,280l-20,620M1260,220l30,680" stroke={c.a('#3a342c', 0.15)} strokeWidth="4" opacity="0.6" />
        <path d="M0,900V700Q200,660 400,720T900,700V900Z" fill={c.a('#6a5e4c', 0.1)} />
        <path d="M600,140l16,9l16,-9M680,110l12,7l12,-7M520,180l14,8l14,-8" stroke={c.a(P.char1, 0.4)} strokeWidth="3" fill="none" />
        <Figure x={1180} y={230} s={0.9} color={P.ink} walk />
        <path d={rubble(c.r, 880, 1100, 820, 900, 12, 40)} fill={c.a('#4a443a', 0.05)} />
      </g>
    ),
  },
  island_cave: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <rect width="1600" height="900" fill={c.d('#1a1c1a')} />
        <path d="M500,900L560,520Q640,300 800,280Q960,300 1040,520L1100,900Z" fill={c.url('sky')} />
        <path d="M500,900L560,520Q640,300 800,280Q960,300 1040,520L1100,900Z" fill={c.d('#2c5a5a')} opacity="0.5" />
        <path d="M0,0H1600V900H1100L1040,520Q960,300 800,280Q640,300 560,520L500,900H0Z" fill={c.d('#2a2824')} />
        <path d="M0,0H1600V140Q1200,80 800,180Q400,80 0,140Z" fill={c.d('#1a1814')} />
        {[200, 360, 1200, 1400].map((x, i) => <path key={x} d={`M${x - 30},0L${x},${120 + i * 30}L${x + 30},0Z`} fill={c.d('#3a3630')} />)}
        <path d="M0,900V760Q400,700 800,760T1600,740V900Z" fill={c.d('#3a3428')} />
        <ellipse cx="800" cy="820" rx="300" ry="40" fill={c.d('#2c4a4a')} opacity="0.7" />
        <Fire c={c} x={1240} y={800} s={1.1} />
        <Figure x={1140} y={810} s={1.4} color="#0e0f0d" />
      </g>
    ),
  },
  island_hut: {
    horizon: 520, force: islandForce,
    draw: (c) => (
      <g>
        <JungleWall c={c} y={460} depth={0.5} />
        <path d="M0,900V620Q800,580 1600,620V900Z" fill={c.a('#6a5a3e', 0.1)} />
        <Hut c={c} x={760} y={680} s={1.4} />
        <path d="M1000,560v120M1300,560v120M1000,580h300M1000,620h300" stroke={c.a('#5a4632', 0.1)} strokeWidth="6" />
        <path d="M1040,580l20,40M1100,580l20,40M1160,580l20,40" stroke={c.a('#7a8a9a', 0.1)} strokeWidth="6" />
        <Palm c={c} x={260} y={700} h={400} lean={0.2} />
        <Lantern c={c} x={560} y={620} s={1} glow={n(c) ? 1 : 0.4} />
      </g>
    ),
  },
  island_campfire: {
    horizon: 560,
    force: (w) => ({ weather: w === 'storm' || w === 'heavyRain' || w === 'cold' ? 'cloudy' : w, night: true }),
    draw: (c) => (
      <g>
        <Sea c={c} y={560} />
        <Beach c={c} y={680} wet={false} />
        <Palm c={c} x={200} y={760} h={420} lean={0.3} />
        <Palm c={c} x={1440} y={740} h={380} lean={0.25} flip />
        <Fire c={c} x={800} y={780} s={1.6} />
        <Figure x={600} y={800} s={1.6} color="#0e0f0d" />
        <Figure x={1000} y={810} s={1.5} color="#0e0f0d" flip />
        <path d="M700,820l200,-20" stroke="#2a1e14" strokeWidth="12" />
      </g>
    ),
  },
  // ------------------------------------------------------------ blizzard
  snow_road: {
    horizon: 520,
    force: (w, night) => ({ weather: w === 'rain' || w === 'heavyRain' ? 'cold' : w, night }),
    draw: (c) => (
      <g>
        <Mountains c={c} y={520} depth={0.7} />
        <Snowfield c={c} y={600} />
        <path d="M700,600L740,600L1000,900H400Z" fill={c.a('#a8b4ba', 0.1)} opacity="0.7" />
        {[120, 240, 1340, 1480].map((x, i) => <Pine key={x} c={c} x={x} y={680 + i * 6} h={300 - i * 20} depth={0.15} />)}
        <Bus c={c} x={900} y={760} s={1.1} tilt={10} />
        <path d="M640,620l-30,180" stroke={c.a('#5a5e62', 0.2)} strokeWidth="6" />
        <Figure x={500} y={820} s={1.4} color={P.ink} coat hood />
        <Snowfall c={c} />
      </g>
    ),
  },
  snow_forest: {
    horizon: 480,
    force: (w, night) => ({ weather: w === 'rain' || w === 'heavyRain' ? 'cold' : w, night }),
    draw: (c) => (
      <g>
        {Array.from({ length: 16 }, (_, i) => <Pine key={`f${i}`} c={c} x={i * 110 + rr(c.r, -30, 30)} y={560} h={rr(c.r, 220, 300)} depth={0.6} />)}
        <Snowfield c={c} y={600} />
        {Array.from({ length: 7 }, (_, i) => <Pine key={`n${i}`} c={c} x={i * 260 + rr(c.r, -40, 40)} y={760 + rr(c.r, -20, 40)} h={rr(c.r, 380, 520)} depth={0.1} />)}
        <path d={Array.from({ length: 8 }, (_, i) => `M${700 + i * 40},${680 + i * 26}a10,6 0 1,0 20,0a10,6 0 1,0 -20,0`).join('')} fill={c.a('#7a8890', 0.1)} />
        <Figure x={820} y={700} s={1.1} color={P.ink} hood coat walk />
        <Snowfall c={c} n={120} />
      </g>
    ),
  },
  snow_lake: {
    horizon: 520,
    draw: (c) => (
      <g>
        <Mountains c={c} y={520} depth={0.6} />
        {Array.from({ length: 14 }, (_, i) => <Pine key={i} c={c} x={i * 120 + 20} y={600} h={rr(c.r, 140, 200)} depth={0.5} />)}
        <path d="M0,620H1600V900H0Z" fill={c.a('#b4c4cc', 0.15)} />
        <path d="M0,620H1600V900H0Z" fill={c.url('refl')} opacity="0.3" />
        <path d="M300,700l200,40l120,-20l200,60M900,760l140,-30l200,50M500,820l160,-20l80,40" stroke={c.a('#5a6a74', 0.1)} strokeWidth="3" fill="none" />
        <ellipse cx="1100" cy="820" rx="60" ry="14" fill={c.a('#1a2a34', 0.05)} />
        <Figure x={700} y={760} s={1.3} color={P.ink} hood coat />
        <Snowfall c={c} n={80} />
      </g>
    ),
  },
  snow_lodge: {
    horizon: 520,
    draw: (c) => (
      <g>
        <Mountains c={c} y={500} depth={0.65} />
        <Snowfield c={c} y={620} />
        <Cabin c={c} x={800} y={700} s={1.2} big lit={n(c)} />
        {[160, 1440].map((x) => <Pine key={x} c={c} x={x} y={720} h={420} depth={0.1} />)}
        <path d="M1100,700h140v-90h-140ZM1110,620h120" fill={c.a('#4a3424', 0.1)} stroke={c.a('#e8eef0', 0.1)} strokeWidth="6" />
        <Smoke c={c} x={940} y={360} h={200} w={30} opacity={0.25} />
        <Snowfall c={c} n={100} />
      </g>
    ),
  },
  snow_cabin: {
    horizon: 520,
    draw: (c) => (
      <g>
        {Array.from({ length: 14 }, (_, i) => <Pine key={i} c={c} x={i * 120} y={600} h={rr(c.r, 200, 280)} depth={0.55} />)}
        <Snowfield c={c} y={640} />
        <Cabin c={c} x={760} y={720} s={1.3} lit={n(c)} />
        <path d="M1060,720V560M1060,560h80l-40,-30Z" stroke={c.a('#5a3a2a', 0.1)} strokeWidth="8" fill={c.a(P.red, 0.1)} />
        <Pine c={c} x={1400} y={760} h={460} depth={0.05} />
        <Lantern c={c} x={500} y={680} glow={n(c) ? 1 : 0.3} />
        <Snowfall c={c} n={120} />
      </g>
    ),
  },
  snow_pass: {
    horizon: 600,
    draw: (c) => (
      <g>
        <Mountains c={c} y={600} depth={0.5} color="#5a6a7a" />
        <path d="M0,900V700L400,520L700,600L900,480L1200,560L1600,460V900Z" fill={c.a('#d8e0e4', 0.15)} />
        <path d="M400,520L700,600L900,480L1200,560" stroke={c.a('#a8b4ba', 0.1)} strokeWidth="4" fill="none" />
        <path d="M200,900Q500,700 900,500" stroke={c.a('#9aa8b0', 0.1)} strokeWidth="10" strokeDasharray="20 30" fill="none" />
        <Figure x={760} y={600} s={0.9} color={P.ink} hood coat walk />
        <Figure x={700} y={640} s={1} color={P.ink} hood coat walk pack />
        <path d="M900,480v-60h30" stroke={c.a('#3a2a20', 0.1)} strokeWidth="6" fill="none" />
        <Snowfall c={c} n={140} />
      </g>
    ),
  },
  snow_camp: {
    horizon: 520,
    draw: (c) => (
      <g>
        <Mountains c={c} y={500} depth={0.65} />
        <Snowfield c={c} y={620} />
        {[[400, 700], [640, 680], [1000, 690], [1240, 710]].map(([x, y], i) => (
          <g key={i}><path d={`M${x - 90},${y}L${x},${y - 110}L${x + 90},${y}Z`} fill={c.a(i % 2 ? '#4a5a3a' : '#5a6a4a', 0.1)} />
            <path d={`M${x - 16},${y}L${x},${y - 50}L${x + 16},${y}Z`} fill={n(c) ? P.amber : '#1a1c18'} opacity={n(c) ? 0.8 : 1} /></g>
        ))}
        <path d="M820,700V500" stroke={c.a('#5a5e62', 0.1)} strokeWidth="6" /><path d="M820,500h80v50h-80Z" fill={c.a(P.red, 0.1)} />
        <path d="M850,510v30M835,525h30" stroke="#e8e2cc" strokeWidth="6" />
        <path d="M1380,640q60,-80 140,-40q-20,40 -140,40Z" fill={c.a('#6a7a6a', 0.2)} />
        <Fire c={c} x={820} y={780} s={1} />
        {[700, 760, 900].map((x, i) => <Figure key={x} x={x} y={800 + i * 4} s={1.2} color={P.ink} hood coat flip={i === 2} />)}
      </g>
    ),
  },
  snow_cave: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <rect width="1600" height="900" fill={c.d('#9aa8b4')} />
        <path d="M0,0H1600V900H0Z" fill={c.d('#c9d4da')} />
        <ellipse cx="800" cy="560" rx="760" ry="520" fill={c.d('#dfe6ea')} />
        <ellipse cx="800" cy="620" rx="560" ry="360" fill={c.d('#e8eef0')} />
        <path d="M0,900V720Q800,640 1600,720V900Z" fill={c.d('#b8c4ca')} />
        <circle cx="800" cy="120" r="20" fill={c.d('#3a4a5a')} />
        <ellipse cx="800" cy="640" rx="300" ry="200" fill={c.url('gw')} opacity="0.5" />
        <path d="M780,640v-40h40v40Z" fill={c.d('#e8e2cc')} /><path d="M800,600c-8,-14 8,-14 0,-30c10,10 10,20 0,30Z" fill={P.flame} />
        <Figure x={600} y={760} s={1.6} color="#2a2e32" hood coat />
        <Figure x={1000} y={770} s={1.5} color="#2a2e32" hood coat flip />
      </g>
    ),
  },
  snow_campfire: {
    horizon: 560,
    force: (w) => ({ weather: w === 'clear' ? 'clear' : 'cold', night: true }),
    draw: (c) => (
      <g>
        {Array.from({ length: 16 }, (_, i) => <Pine key={i} c={c} x={i * 110} y={600} h={rr(c.r, 220, 300)} depth={0.5} />)}
        <Snowfield c={c} y={640} />
        <Fire c={c} x={800} y={780} s={1.7} />
        <Bus c={c} x={1300} y={740} s={0.8} tilt={6} />
        <Figure x={600} y={800} s={1.6} color="#0e0f0d" hood coat />
        <Figure x={1000} y={810} s={1.5} color="#0e0f0d" hood coat flip />
        <Snowfall c={c} n={80} />
      </g>
    ),
  },
  // ------------------------------------------------------------ mars
  mars_hab: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <rect width="1600" height="900" fill={c.d('#c8c4bc')} />
        <path d="M0,0H1600V160Q800,60 0,160Z" fill={c.d('#9a968e')} />
        <path d="M0,900V700H1600V900Z" fill={c.d('#6a6e76')} />
        <path d={Array.from({ length: 16 }, (_, i) => `M${i * 110},700L${800 + (i * 110 - 800) * 1.6},900`).join('')} stroke={c.d('#5a5e66')} strokeWidth="2" />
        <circle cx="800" cy="400" r="150" fill={c.d('#8a8e96')} />
        <circle cx="800" cy="400" r="120" fill="#c07a4a" opacity="0.9" />
        <path d="M680,460Q800,380 920,470V520H680Z" fill="#7a4430" />
        <circle cx="800" cy="400" r="120" fill="none" stroke={c.d('#5a5e66')} strokeWidth="10" />
        <rect x="120" y="260" width="300" height="200" rx="10" fill={c.d('#2a3240')} />
        <path d="M140,300h120M140,330h200M140,360h160" stroke="#62e0c0" strokeWidth="4" opacity="0.8" />
        <circle cx="380" cy="300" r="14" fill="#ff6a3a" />
        <rect x="1180" y="240" width="300" height="440" rx="10" fill={c.d('#8a8e96')} />
        <path d="M1200,300h260M1200,400h260M1200,500h260M1200,600h260" stroke={c.d('#5a5e66')} strokeWidth="6" />
        <rect x="1220" y="320" width="60" height="60" fill={c.d('#4e7f8a')} /><rect x="1300" y="420" width="80" height="60" fill={c.d('#8a7a52')} />
        <Figure x={720} y={760} s={1.8} color="#1c2028" />
      </g>
    ),
  },
  mars_greenhouse: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <MarsSky c={c} horizon={600} />
        <MarsGround c={c} y={600} />
        <path d="M200,800V500Q800,200 1400,500V800Z" fill="#cfe8e0" opacity="0.18" />
        <path d="M200,800V500Q800,200 1400,500V800" stroke="#e4e0d8" strokeWidth="8" fill="none" />
        {[400, 600, 800, 1000, 1200].map((x) => <path key={x} d={`M${x},800V${x === 800 ? 350 : 420 + Math.abs(x - 800) * 0.25}`} stroke="#e4e0d8" strokeWidth="4" opacity="0.6" />)}
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x={300} y={600 + row * 60} width="1000" height="30" fill="#5a4632" />
            <path d={foliage(c.r, 800, 590 + row * 60, 480, 16, 40, 18)} fill={row === 1 ? '#5a8a3a' : '#4a7a32'} />
          </g>
        ))}
        <rect x="200" y="800" width="1200" height="100" fill="#5e3424" />
        <path d="M300,460h1000" stroke="#d8a0ff" strokeWidth="6" opacity="0.5" />
        <Figure x={1180} y={800} s={1.5} color="#1c2028" />
      </g>
    ),
  },
  mars_surface: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <MarsSky c={c} horizon={560} />
        <MarsGround c={c} y={560} />
        <HabModule c={c} x={220} y={640} w={360} h={130} />
        <HabModule c={c} x={560} y={620} w={200} h={90} lit={false} />
        <SolarPanels c={c} x={900} y={660} n={5} s={1} />
        <path d="M1200,760q60,-30 120,0" stroke="#2c1e1c" strokeWidth="6" fill="none" />
        <Astronaut x={800} y={800} s={1.6} />
        <path d={Array.from({ length: 10 }, (_, i) => `M${780 - i * 40},${810 + i * 8}h14`).join('')} stroke="#3a2016" strokeWidth="6" opacity="0.5" />
      </g>
    ),
  },
  mars_dish: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <MarsSky c={c} horizon={580} />
        <MarsGround c={c} y={580} />
        <Dish x={900} y={720} s={1.6} tilt={-28} />
        <HabModule c={c} x={160} y={660} w={260} h={100} />
        <Astronaut x={1180} y={790} s={1.5} flip />
        <path d="M1150,700l-80,-40" stroke="#d8d4cc" strokeWidth="4" />
      </g>
    ),
  },
  mars_crater: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <MarsSky c={c} horizon={420} />
        <path d={ridge(c.r, -20, 1640, 420, 40, 220)} fill={n(c) ? '#2c1e1c' : '#8a4c34'} />
        <ellipse cx="800" cy="700" rx="760" ry="260" fill={n(c) ? '#1a1214' : '#5e3424'} />
        <ellipse cx="800" cy="740" rx="560" ry="160" fill={n(c) ? '#120c0e' : '#3a2018'} />
        <ellipse cx="820" cy="780" rx="260" ry="60" fill="#c8dcea" opacity="0.65" />
        <path d="M640,780l80,-12l60,20l90,-16l100,14" stroke="#e8f0f6" strokeWidth="4" fill="none" opacity="0.6" />
        <path d="M300,560Q500,640 700,760" stroke="#e8e2cc" strokeWidth="3" strokeDasharray="10 10" fill="none" />
        <Astronaut x={700} y={760} s={1.1} />
        <path d={rubble(c.r, 100, 1500, 560, 640, 30, 24)} fill={n(c) ? '#3a2a2a' : '#9a5a3a'} />
      </g>
    ),
  },
  mars_lavatube: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <rect width="1600" height="900" fill="#0e0a0a" />
        <ellipse cx="800" cy="200" rx="180" ry="80" fill="#c08050" opacity="0.8" />
        <path d="M620,200L400,900H1200L980,200Z" fill="#f4d8b0" opacity="0.08" />
        <path d="M0,0H1600V900H1300Q1200,500 800,440Q400,500 300,900H0Z" fill="#1e1414" />
        <path d="M0,900V760Q800,680 1600,760V900Z" fill="#2c1e1a" />
        <path d={rubble(c.r, 200, 1400, 760, 900, 40, 30)} fill="#3a2a24" />
        <path d="M1240,520Q1300,600 1260,700Q1220,640 1240,520Z" fill="#1a1a1a" stroke="#4a6a4a" strokeWidth="3" opacity="0.8" />
        <path d={dots(c.r, 1180, 1340, 480, 720, 30)} stroke="#7aa07a" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        <path d="M640,780Q800,700 960,780Z" fill="#e4e0d8" opacity="0.85" />
        <circle cx="800" cy="760" r="12" fill={P.amber} />
        <Astronaut x={560} y={800} s={1.4} />
        <path d="M560,712L900,600L900,700Z" fill="#f4e8c8" opacity="0.12" />
      </g>
    ),
  },
  mars_pad: {
    sky: false, fx: 'none',
    draw: (c) => (
      <g>
        <MarsSky c={c} horizon={600} />
        <MarsGround c={c} y={600} />
        <ellipse cx="900" cy="740" rx="300" ry="50" fill="#4a4e56" />
        <path d="M640,740h520" stroke="#e0b030" strokeWidth="4" strokeDasharray="20 16" />
        <Rocket x={900} y={720} s={1.3} />
        <path d="M720,720V420h30V720M720,520h180M720,620h180" stroke="#6a6e76" strokeWidth="8" fill="none" />
        <Astronaut x={1300} y={800} s={1.4} flip />
      </g>
    ),
  },
};

// ============================================================ ending compositions

/** Drawers reused by the ending art (scene + a dramatic overlay). */
export const SCENARIO_ENDING_DRAW: Record<string, (c: Ctx) => ReactNode> = {
  islandRescue: (c) => (
    <g>
      <Sea c={c} y={540} />
      <g transform="translate(1180,560)"><path d="M-160,0L-140,-30H150L170,-50L180,-30L150,0Z" fill={c.a('#2a3034', 0.5)} /><path d="M40,-30V-70H110V-30Z" fill={c.a('#2a3034', 0.5)} /></g>
      <Beach c={c} y={660} />
      <Palm c={c} x={180} y={740} h={460} lean={0.3} />
      <path d="M640,780l40,-120l40,120Z" fill="#3a2a1a" />
      <Fire c={c} x={680} y={780} s={1.4} />
      <Smoke c={c} x={680} y={640} h={520} w={60} opacity={0.5} />
      {[880, 940, 1000].map((x, i) => <Figure key={x} x={x} y={800 + i * 6} s={1.6} color={P.ink} flip />)}
      <path d="M1010,740l30,-40M950,730l20,-50" stroke={P.ink} strokeWidth="8" strokeLinecap="round" />
    </g>
  ),
  islandRaft: (c) => (
    <g>
      <Sea c={c} y={520} />
      <path d="M1300,520Q1360,470 1440,500Q1500,480 1560,520Z" fill={c.a('#3e5a32', 0.6)} />
      <g transform="translate(700,700)">
        <path d="M-200,0h400l-20,30h-360Z" fill="#6a4a2a" />
        <path d="M-180,0v30M-120,0v30M-60,0v30M0,0v30M60,0v30M120,0v30" stroke="#3a2a1a" strokeWidth="5" />
        <path d="M0,0V-300" stroke="#3a2a1a" strokeWidth="10" />
        <path d="M6,-290Q160,-200 6,-40Z" fill="#d8cfb8" />
        <Figure x={-100} y={0} s={1.4} color={P.ink} />
        <Figure x={-40} y={0} s={1.3} color={P.ink} />
      </g>
      <path d="M440,740q100,-20 200,0M800,750q100,-20 200,0" stroke="#e8eef0" strokeWidth="3" opacity="0.5" fill="none" />
    </g>
  ),
  islandCastaway: (c) => (
    <g>
      <Sea c={c} y={560} />
      <Beach c={c} y={660} />
      <Hut c={c} x={420} y={700} s={1.2} />
      <Palm c={c} x={1380} y={740} h={440} lean={0.3} flip />
      <Fire c={c} x={860} y={780} s={1.3} />
      <Figure x={980} y={800} s={1.6} color={P.ink} flip />
      <path d={Array.from({ length: 20 }, (_, i) => `M${180 + i * 14},860v-30`).join('')} stroke="#e8e2cc" strokeWidth="4" opacity="0.6" />
    </g>
  ),
  blizzardSafeZone: (c) => (
    <g>
      <Mountains c={c} y={500} depth={0.6} />
      <Snowfield c={c} y={600} />
      {[[400, 690], [640, 670], [1000, 680], [1240, 700]].map(([x, y], i) => (
        <g key={i}><path d={`M${x - 90},${y}L${x},${y - 110}L${x + 90},${y}Z`} fill={c.a('#5a6a4a', 0.1)} /><path d={`M${x - 16},${y}L${x},${y - 50}L${x + 16},${y}Z`} fill={P.amber} opacity="0.8" /></g>
      ))}
      <path d="M820,690V480" stroke="#5a5e62" strokeWidth="6" /><path d="M820,480h80v50h-80Z" fill={P.red} />
      {[300, 360, 420].map((x, i) => <Figure key={x} x={x} y={860 - i * 10} s={1.8 - i * 0.2} color={P.ink} hood coat walk pack={i === 0} />)}
    </g>
  ),
  blizzardAirlift: (c) => (
    <g>
      <Mountains c={c} y={560} depth={0.6} />
      <Snowfield c={c} y={640} />
      <g transform="translate(900,260) rotate(-6)">
        <path d="M-160,0Q-160,-60 -80,-70H80Q140,-60 160,0Q140,40 80,40H-80Q-160,40 -160,0Z" fill="#c4413a" />
        <path d="M160,-10H380L400,-40V20L380,10H160Z" fill="#c4413a" />
        <path d="M-260,-90H260" stroke="#2a2420" strokeWidth="8" />
        <path d="M0,-70V-90" stroke="#2a2420" strokeWidth="10" />
        <path d="M-60,-50H40V0H-60Z" fill="#2a3a44" />
        <path d="M-100,40L-120,70H120L100,40" stroke="#2a2420" strokeWidth="6" fill="none" />
      </g>
      <path d="M900,340L700,900H1100Z" fill="#f4f0e0" opacity="0.12" />
      <path d="M760,760l20,-40l20,40Z" fill={P.red} />
      {[840, 900, 960].map((x, i) => <Figure key={x} x={x} y={780 + i * 4} s={1.4} color={P.ink} hood coat />)}
      <Snowfall c={c} n={100} />
    </g>
  ),
  blizzardThaw: (c) => (
    <g>
      <Mountains c={c} y={520} depth={0.5} />
      <path d="M0,620H1600V900H0Z" fill={c.a('#7a8a5a', 0.1)} />
      <path d={ridge(c.r, -20, 1640, 640, 20, 200)} fill={c.a('#c9d2d6', 0.1)} opacity="0.6" />
      <Cabin c={c} x={800} y={700} s={1.2} big lit={false} />
      {[200, 1400].map((x) => <Pine key={x} c={c} x={x} y={740} h={440} snow={false} />)}
      <path d="M0,820Q800,780 1600,840" stroke="#6a9aaa" strokeWidth="14" fill="none" opacity="0.7" />
      {[560, 620].map((x, i) => <Figure key={x} x={x} y={800} s={1.5} color={P.ink} walk flip={i === 1} />)}
    </g>
  ),
  marsRescue: (c) => (
    <g>
      <MarsSky c={c} horizon={600} />
      <MarsGround c={c} y={600} />
      <g transform="translate(900,320)">
        <ellipse cx="0" cy="180" rx="80" ry="200" fill="#f3c06e" opacity="0.35" />
        <path d="M-80,0L-60,-90H60L80,0Z" fill="#e4e0d8" /><path d="M-80,0l-30,60M80,0l30,60M0,0v40" stroke="#8a8e96" strokeWidth="8" />
        <path d="M-30,-60h60v30h-60Z" fill="#2a3a5a" />
      </g>
      <HabModule c={c} x={160} y={680} w={320} h={120} />
      {[620, 680].map((x, i) => <Astronaut key={x} x={x} y={820} s={1.6} flip={i === 1} />)}
      <path d="M690,740l40,-60" stroke="#d8d4cc" strokeWidth="10" strokeLinecap="round" />
    </g>
  ),
  marsAscent: (c) => (
    <g>
      <MarsSky c={c} horizon={640} />
      <MarsGround c={c} y={640} />
      <Rocket x={900} y={460} s={1.4} flame />
      <path d={dots(c.r, 700, 1100, 640, 860, 80)} stroke="#e8c09a" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
      <ellipse cx="900" cy="760" rx="420" ry="80" fill="#c08050" opacity="0.6" />
      <HabModule c={c} x={160} y={720} w={260} h={100} lit={false} />
    </g>
  ),
  marsLastLog: (c) => (
    <g>
      <MarsSky c={c} horizon={600} />
      <MarsGround c={c} y={600} />
      <HabModule c={c} x={560} y={700} w={480} h={160} />
      <path d="M1020,700h200v-220" stroke="#6a6e76" strokeWidth="8" fill="none" />
      <circle cx="1220" cy="470" r="10" fill="#ff6a3a" />
      <path d="M1240,450a30,30 0 0,1 0,40M1260,430a60,60 0 0,1 0,80" stroke="#ff6a3a" strokeWidth="3" fill="none" opacity="0.6" />
      <SolarPanels c={c} x={180} y={760} n={3} />
    </g>
  ),
};
