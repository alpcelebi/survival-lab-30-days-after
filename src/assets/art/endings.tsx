/** Ending illustrations (1600x900). Original procedural SVG. */
import type { EndingId, WeatherId } from '../../game/models/types';
import { P, dots, f, foliage, grass, makeLook, mix, ridge, rr, type Look } from './primitives';
import { City, Figure, Fire, Illustration, Lantern, LeafyTree, Smoke, type Ctx } from './layers';
import { Seated } from './scenes/community';
import type { ReactNode } from 'react';
import { SCENARIO_ENDING_DRAW } from './scenes/scenarios';

export const tune = (w: WeatherId, night: boolean, o: Partial<Look>): Look => ({ ...makeLook(w, night), ...o });

const DAWN = tune('clear', false, { skyTop: '#2e3a48', skyMid: '#8a6a5a', skyLow: '#e3a45e', haze: '#b08a6a', light: 0.85, sun: false });
const DUSK = tune('clear', true, { skyTop: '#0a0d12', skyMid: '#1e2026', skyLow: '#4a3226', haze: '#2a2422', light: 0.45, litWindows: 0.2 });
const GOLD = tune('clear', false, { skyTop: '#3e4a52', skyMid: '#a08866', skyLow: '#e8b06a', haze: '#b8966c' });
const MORNING = tune('clear', false, { skyTop: '#4e6068', skyMid: '#98a08a', skyLow: '#d8c494', haze: '#a8a88e' });
const STATIC_NIGHT = tune('cloudy', true, { skyTop: '#05080c', skyMid: '#0e161c', skyLow: '#1a242a', haze: '#141c22' });
const VALLEY = tune('clear', false, { skyTop: '#506878', skyMid: '#b0a888', skyLow: '#f0c07a', haze: '#b8b494', atmo: 0.85, sun: false });

function Ship({ c, x, y, s, depth }: { c: Ctx; x: number; y: number; s: number; depth: number }) {
  const col = c.a('#2a3034', depth);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-200,0L-180,-40H200L220,-60L230,-40L200,0Z" fill={col} />
      <path d="M60,-40V-90H140V-110H170V-40Z M-120,-40V-62H40V-40Z" fill={col} />
      <path d="M150,-110v-30" stroke={col} strokeWidth="4" />
      <path d="M70,-76h60M-110,-52h140" stroke={P.amber} strokeWidth="5" strokeDasharray="8 8" opacity="0.8" />
      <path d="M-180,-20H200" stroke={mix(col, P.red, 0.4)} strokeWidth="4" />
    </g>
  );
}

interface EndingDef { look: Look; horizon: number; draw: (c: Ctx) => ReactNode; sky?: boolean }
const ART: Record<string, EndingDef> & Record<'lostSignal', EndingDef> = {
  evacuation: {
    look: DAWN, horizon: 600,
    draw: (c) => (
      <g>
        <circle cx="1100" cy="600" r="420" fill={c.url('gw')} opacity="0.8" />
        <circle cx="1100" cy="600" r="56" fill="#f6d9a0" />
        <path d="M0,600H1600V900H0Z" fill={c.a(P.sea, 0.4)} />
        <path d={Array.from({ length: 22 }, (_, i) => `M${f(1100 - 300 * (1 - i / 22) + rr(c.r, -40, 40))},${f(608 + i * 7)}h${f(80 + i * 14)}`).join('')} stroke="#f2cf92" strokeWidth="3" opacity="0.55" />
        <Ship c={c} x={1250} y={640} s={1.2} depth={0.4} />
        <Ship c={c} x={700} y={612} s={0.6} depth={0.65} />
        <Ship c={c} x={1480} y={606} s={0.4} depth={0.75} />
        <path d="M0,680L640,700V900H0Z" fill={c.a('#3a3b36', 0.15)} />
        {[120, 380].map((x, i) => <g key={x} transform={`translate(${x},700) scale(${1 - i * 0.2})`} stroke={c.a(P.char1, 0.2)} fill="none"><path d="M-50,0V-200M50,0V-200M-50,-200H50M-50,0L50,-110M-170,-220H240V-206H-170Z" strokeWidth="8" /></g>)}
        <path d="M600,720L1040,650" stroke={c.a(P.char1, 0.2)} strokeWidth="10" />
        {Array.from({ length: 9 }, (_, i) => <Figure key={i} x={260 + i * 40} y={760 + (i % 3) * 8} s={0.9 + (i % 2) * 0.15} color={c.a(P.ink, 0.1)} child={i % 4 === 2} pack={i % 3 === 0} walk={i % 2 === 0} />)}
        <path d="M400,180l16,9l16,-9M460,140l12,7l12,-7M1300,220l14,8l14,-8" stroke={c.a(P.char1, 0.4)} strokeWidth="3" fill="none" />
        <path d="M0,820H640V900H0Z" fill={c.a(P.char2, 0)} />
      </g>
    ),
  },
  community: {
    look: DUSK, horizon: 560,
    draw: (c) => {
      const pts = Array.from({ length: 19 }, (_, i) => [i * 90 - 20, 200 + Math.abs(Math.sin(i * 0.7)) * 60] as const);
      return (
        <g>
          <City c={c} base={580} depth={0.7} minH={60} maxH={220} minW={40} maxW={100} />
          <path d="M0,580H1600V900H0Z" fill="#191a15" />
          {[[200, 620, 1.1], [420, 600, 0.8], [1120, 600, 0.85], [1380, 630, 1.2], [800, 585, 0.6]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x},${y}) scale(${s})`}><path d="M-80,0L0,-90L80,0Z" fill={i % 2 ? '#3a3a2c' : '#2f3326'} /><path d="M-16,0L0,-50L16,0Z" fill={P.amber} opacity="0.7" /></g>
          ))}
          <path d={pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${f(y)}`).join('')} stroke={P.char1} strokeWidth="2" fill="none" />
          {pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y + 12} r="60" fill={c.url('gw')} opacity="0.7" /><circle cx={x} cy={y + 12} r="6" fill={P.flame} /></g>)}
          <Fire c={c} x={800} y={760} s={1.5} />
          <Seated x={560} y={790} s={1.6} color="#0c0d0c" />
          <Seated x={1040} y={790} s={1.6} flip color="#0c0d0c" />
          <Figure x={660} y={760} s={1.3} color="#0c0d0c" coat />
          <Figure x={950} y={770} s={1.05} color="#0c0d0c" child />
          <Figure x={980} y={760} s={1.4} color="#0c0d0c" />
          <Seated x={420} y={820} s={1.9} color="#0a0b0a" />
          <Lantern c={c} x={300} y={700} s={1.3} />
          <Lantern c={c} x={1300} y={710} s={1.3} />
          <path d={dots(c.r, 700, 900, 400, 640, 26)} stroke={P.flame} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </g>
      );
    },
  },
  lone: {
    look: GOLD, horizon: 640,
    draw: (c) => (
      <g>
        <circle cx="400" cy="560" r="360" fill={c.url('gw')} opacity="0.7" />
        <City c={c} base={680} depth={0.75} minH={60} maxH={300} minW={50} maxW={120} />
        <Smoke c={c} x={1200} y={620} h={260} w={40} opacity={0.25} />
        <path d="M0,700H1600V900H0Z" fill={c.a('#2a2b26', 0.05)} />
        <path d="M0,700H1600" stroke={c.a('#4b4c44', 0.05)} strokeWidth="16" />
        {[300, 420, 540, 660, 780].map((x, i) => <g key={x}><path d={`M${x},820v-70h90v70Z`} fill={c.a('#4e3a2c', 0)} /><path d={foliage(c.r, x + 45, 740, 56, 26, 8, 22)} fill={c.a(i % 2 ? '#5a7a3a' : '#4b6a34', 0)} /></g>)}
        <path d="M960,800l120,-90h200l-120,90Z" fill={c.a('#2c3a44', 0)} stroke={c.a('#8a8d84', 0)} strokeWidth="3" />
        <path d="M1000,770l170,0M1040,740l170,0M1080,770l40,-30M1160,770l40,-30" stroke={c.a('#8a8d84', 0)} strokeWidth="2" />
        <path d="M200,840v-90h70v90Z" fill={c.a('#3f4a46', 0)} />
        <Figure x={880} y={700} s={2.2} color={P.ink} coat />
        <path d="M880,700l300,40h-280Z" fill="#000" opacity="0.25" />
        <path d="M500,300l14,8l14,-8M560,260l10,6l10,-6" stroke={c.a(P.char1, 0.4)} strokeWidth="3" fill="none" />
      </g>
    ),
  },
  guardian: {
    look: MORNING, horizon: 560,
    draw: (c) => (
      <g>
        <path d={ridge(c.r, -20, 1640, 460, 60, 200)} fill={c.a('#5a6a6a', 0.85)} />
        <path d={ridge(c.r, -20, 1640, 540, 40, 160)} fill={c.a(P.moss, 0.6)} />
        <path d="M0,600Q800,560 1600,600V900H0Z" fill={c.a('#55603f', 0.25)} />
        <path d="M640,900Q760,720 790,600Q800,570 812,560L826,560Q830,600 900,720Q980,840 1080,900Z" fill={c.a('#7a7060', 0.2)} />
        {[0, 1, 2, 3, 4].map((i) => { const t = i / 5, x = 1150 - t * 300, y = 900 - t * 330, h = 260 * (1 - t * 0.85); return <path key={i} d={`M${f(x)},${f(y)}v${f(-h)}M${f(x - h * 0.12)},${f(y - h * 0.9)}h${f(h * 0.24)}`} stroke={c.a(P.char1, 0.2 + t * 0.5)} strokeWidth={f(8 * (1 - t * 0.7))} />; })}
        <path d="M1150,660Q1000,640 910,600Q870,580 850,566" stroke={c.a(P.char1, 0.3)} strokeWidth="1.5" fill="none" />
        <path d={grass(c.r, 0, 1600, 620, 900, 200, 40)} stroke={c.a('#4a5a38', 0.1)} strokeWidth="2.5" fill="none" />
        <Figure x={860} y={720} s={1.5} color={P.ink} pack coat walk />
        <Figure x={800} y={760} s={1.4} color={P.ink} coat />
        <Figure x={750} y={786} s={1.3} color={P.ink} child walk />
        <Figure x={900} y={746} s={1.3} color={P.ink} child />
        <Figure x={700} y={800} s={1.45} color={P.ink} hood walk />
        <path d="M866,646l-20,40" stroke={P.ink} strokeWidth="6" />
        <circle cx="1300" cy="200" r="260" fill={c.url('gw')} opacity="0.45" />
      </g>
    ),
  },
  lostSignal: {
    look: STATIC_NIGHT, horizon: 500,
    draw: (c) => {
      let stat = '';
      for (let i = 0; i < 60; i++) { const y = 300 + rr(c.r, 0, 200); stat += `M${f(rr(c.r, 560, 900))},${f(y)}h${f(rr(c.r, 10, 120))}`; }
      return (
        <g>
          <rect width="1600" height="900" fill="#11161a" />
          <path d="M1100,120h400v300h-400Z" fill={c.url('sky')} />
          <path d="M1100,420Q1300,320 1500,360V420Z" fill="#0d1214" />
          <path d="M1300,360L1330,160L1360,360M1310,280h40M1318,220h24" stroke="#1d2428" strokeWidth="4" fill="none" />
          <path d="M1090,110h420v320h-420ZM1100,120v300h400v-300ZM1300,120v300" fill="#0b0e10" fillRule="evenodd" stroke="#0b0e10" strokeWidth="8" />
          <path d="M0,640H1600V900H0Z" fill="#161a1c" /><path d="M0,630H1600V650H0Z" fill="#22282a" />
          <rect x="520" y="250" width="420" height="300" rx="12" fill="#1c2226" />
          <rect x="550" y="280" width="360" height="240" fill="#2a3438" />
          <path d={stat} stroke="#c9d6d8" strokeWidth="3" opacity="0.55" />
          <path d={dots(c.r, 556, 904, 286, 514, 220)} stroke="#e8eef0" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
          <ellipse cx="730" cy="400" rx="420" ry="300" fill={c.url('gc')} opacity="0.4" />
          <path d="M980,630V560l-30,-40M1020,630V540" stroke="#2c3438" strokeWidth="10" fill="none" />
          <path d="M300,630v-80h200v80ZM320,540v-30M360,540v-50" fill="#22282a" stroke="#22282a" strokeWidth="6" />
          <path d="M620,900V760h200v140M600,760h240v-170q0,-30 -30,-30h-180q-30,0 -30,30Z" fill="#0d1012" />
          <path d="M120,700q200,60 400,10t500,40" stroke="#22282a" strokeWidth="6" fill="none" />
          <path d="M1060,628l120,-6l4,-12l-120,6Z" fill="#3a4448" />
          <path d="M160,0v120M140,120h40l-10,20h-20Z" stroke="#2a3034" strokeWidth="4" fill="#2a3034" />
        </g>
      );
    },
  },
  newBeginning: {
    look: VALLEY, horizon: 520,
    draw: (c) => (
      <g>
        <circle cx="820" cy="470" r="460" fill={c.url('gw')} opacity="0.75" />
        <circle cx="820" cy="470" r="60" fill="#f8e0a8" />
        <path d={ridge(c.r, -20, 1640, 420, 70, 220)} fill={c.a('#6a7a7a', 0.9)} />
        <path d={ridge(c.r, -20, 1640, 500, 50, 180)} fill={c.a('#5a7048', 0.6)} />
        <path d="M-20,900V560Q300,520 640,600Q900,660 1200,580Q1450,520 1640,560V900Z" fill={c.a('#4f6a3a', 0.3)} />
        <path d="M760,560Q700,640 820,700Q960,760 860,900H980Q1060,760 920,690Q820,640 840,560Z" fill={c.a('#8aa0a0', 0.25)} />
        <path d={Array.from({ length: 7 }, (_, i) => `M${100 + i * 30},${640 + i * 30}L${560 + i * 10},${600 + i * 34}`).join('') + Array.from({ length: 6 }, (_, i) => `M${1060 + i * 20},${620 + i * 34}L${1540},${600 + i * 40}`).join('')} stroke={c.a('#7a8a4a', 0.2)} strokeWidth="10" opacity="0.6" />
        {[[1120, 600], [1180, 610], [1250, 596], [1210, 640]].map(([x, y], i) => <g key={i}><path d={`M${x},${y}v-26l22,-18l22,18v26Z`} fill={c.a('#6b5236', 0.3)} /><path d={`M${x - 4},${y - 26}l26,-22l26,22`} stroke={c.a('#4a3020', 0.3)} strokeWidth="5" fill="none" />
          <rect x={x + 16} y={y - 18} width="10" height="10" fill={P.amber} opacity="0.7" /></g>)}
        <Smoke c={c} x={1200} y={570} h={160} w={18} opacity={0.3} />
        <path d="M1400,580V420M1400,420l-40,-50M1400,420l60,10M1400,420l-14,62" stroke={c.a('#d8d6c8', 0.35)} strokeWidth="5" />
        {[200, 330, 1500].map((x, i) => <LeafyTree key={x} c={c} x={x} y={680 + i * 20} h={240} color={c.a('#3f5a30', 0.15)} />)}
        <path d={grass(c.r, 0, 1600, 760, 900, 220, 60)} stroke={c.a('#5a7a3a', 0)} strokeWidth="3" fill="none" />
        <Figure x={560} y={860} s={2.1} color={P.ink} pack />
        <Figure x={630} y={870} s={2.1} color={P.ink} child />
      </g>
    ),
  },
};

const SUNSET = tune('clear', false, { skyTop: '#3a4a5e', skyMid: '#c08a6a', skyLow: '#f0b070', haze: '#c09a7a' });
const SNOWDAWN = tune('cold', false, { skyTop: '#4a5e70', skyMid: '#a8b4c0', skyLow: '#f0d0b0', haze: '#c0c8cc', snow: false });
const SNOWNIGHT = tune('cold', true, { snow: false });
const SPRING = tune('clear', false, { skyTop: '#4e6a80', skyMid: '#a0b4b0', skyLow: '#e8d8a8', haze: '#b0b8a8' });
const S = (look: Look, horizon: number, id: string) => ({ look, horizon, draw: SCENARIO_ENDING_DRAW[id] });
Object.assign(ART, {
  islandRescue: S(MORNING, 540, 'islandRescue'),
  islandRaft: S(SUNSET, 520, 'islandRaft'),
  islandCastaway: S(DUSK, 560, 'islandCastaway'),
  blizzardSafeZone: S(SNOWDAWN, 500, 'blizzardSafeZone'),
  blizzardAirlift: S(SNOWNIGHT, 560, 'blizzardAirlift'),
  blizzardThaw: S(SPRING, 520, 'blizzardThaw'),
  marsRescue: { ...S(MORNING, 600, 'marsRescue'), sky: false },
  marsAscent: { ...S(GOLD, 640, 'marsAscent'), sky: false },
  marsLastLog: { ...S(DUSK, 600, 'marsLastLog'), sky: false },
});

export function EndingArt({ id, className }: { id: EndingId; className?: string }) {
  const a = (ART as Record<string, EndingDef>)[id] ?? ART.lostSignal;
  return <Illustration seed={`ending-${id}`} look={a.look} draw={a.draw} horizon={a.horizon} sky={(a as EndingDef).sky} className={className} />;
}
