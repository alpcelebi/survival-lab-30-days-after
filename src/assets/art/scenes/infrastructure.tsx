/** Infrastructure scenes: industry, transit, bridges, harbour, Signal Hill. Original procedural SVG. */
import { P, dots, f, facadeWindows, foliage, grass, mix, ridge, rr, rubble } from '../primitives';
import { Car, City, DeadTree, Figure, Lantern, Smoke, type Ctx } from '../layers';
import type { SceneDef } from './types';
import type { SceneName } from '../../../game/world/scenes';

/** Shipping container with corrugation ribs. */
export function Container({ c, x, y, w, h, color, depth = 0.2 }: { c: Ctx; x: number; y: number; w: number; h: number; color: string; depth?: number }) {
  const col = c.a(color, depth);
  const n = Math.floor(w / 9);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={col} />
      <path d={Array.from({ length: n }, (_, i) => `M${f(x + 4 + i * (w - 8) / n)},${y + 3}v${h - 6}`).join('')} stroke={mix(col, '#000000', 0.25)} strokeWidth={Math.max(1, w / 90)} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={mix(col, '#000000', 0.35)} strokeWidth={Math.max(1, w / 60)} />
    </g>
  );
}

/** Lattice mast/crane leg: two rails with zigzag bracing in one path. */
function lattice(x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, x4: number, y4: number, n: number) {
  // rail A: (x1,y1)->(x2,y2); rail B: (x3,y3)->(x4,y4)
  let d = `M${x1},${y1}L${x2},${y2}M${x3},${y3}L${x4},${y4}`;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const ax = x1 + (x2 - x1) * t0, ay = y1 + (y2 - y1) * t0, bx = x3 + (x4 - x3) * t1, by = y3 + (y4 - y3) * t1;
    const cx = x1 + (x2 - x1) * t1, cy = y1 + (y2 - y1) * t1;
    d += `M${f(ax)},${f(ay)}L${f(bx)},${f(by)}L${f(cx)},${f(cy)}`;
  }
  return d;
}

function sawtooth(x0: number, x1: number, base: number, h: number, tooth: number) {
  let d = `M${x0},${base}V${base - h}`;
  for (let x = x0; x < x1; x += tooth) d += `l${tooth},${-tooth * 0.6}v${tooth * 0.6}`;
  return d + `V${base}Z`;
}

/** Quayside gantry crane silhouette. */
function GantryCrane({ c, x, y, s, depth }: { c: Ctx; x: number; y: number; s: number; depth: number }) {
  const col = c.a(P.char2, depth);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={col} fill="none">
      <path d="M-60,0V-220M60,0V-220M-60,-220H60M-60,-120H60M-60,0L60,-120M60,0L-60,-120" strokeWidth="8" />
      <path d="M-180,-240H260V-226H-180Z M-60,-226L-20,-300H20L60,-226" strokeWidth="6" fill={col} />
      <path d="M-180,-240L-20,-300M260,-240L20,-300M120,-226V-150" strokeWidth="3" />
      <rect x="100" y="-150" width="40" height="18" fill={col} />
    </g>
  );
}

export const INFRA = {
  industrial_yard: {
    horizon: 560,
    draw: (c) => {
      const { r, L } = c;
      return (
        <g>
          <City c={c} base={560} depth={0.85} minH={40} maxH={140} minW={40} maxW={90} windows={false} />
          {[260, 330, 1180].map((x, i) => <path key={x} d={`M${x - 16},560L${x - 10},${200 + i * 30}h20l6,${360 - i * 30}Z`} fill={c.a('#4a3a30', 0.6)} />)}
          <Smoke c={c} x={260} y={210} h={260} w={40} opacity={0.35} />
          <path d={sawtooth(-20, 700, 600, 120, 60)} fill={c.a('#3a3c37', 0.45)} />
          <path d={sawtooth(900, 1640, 620, 150, 70)} fill={c.a('#3c3a34', 0.4)} />
          <path d={facadeWindows(r, { xn: 0, xf: 680, ytn: 500, ybn: 580, ytf: 500, ybf: 580, cols: 12, rows: 1, lit: 0 }).dark} fill={c.a(P.char1, 0.45)} />
          <path d="M0,640H1600V700H0Z" fill={c.a(P.water, 0.35)} />
          <path d="M80,660h200M500,670h300M1000,656h240" stroke={c.a('#a9b0aa', 0.3)} strokeWidth="2" opacity="0.4" />
          <g stroke={c.a(P.char1, 0.3)} fill="none">
            <path d={lattice(1000, 640, 1000, 300, 1030, 640, 1030, 300, 10) + lattice(1240, 640, 1240, 300, 1270, 640, 1270, 300, 10)} strokeWidth="4" />
            <path d="M960,300H1320V280H960Z" strokeWidth="6" fill={c.a(P.char1, 0.3)} />
            <path d="M1110,300V420M1090,420h40v30h-40Z" strokeWidth="3" />
          </g>
          <path d="M0,700H1600V900H0Z" fill={c.a('#4a4a42', 0.08)} />
          <path d="M0,720L1600,700M300,900L560,700M1000,900L900,700" stroke={c.a('#3a3a33', 0.08)} strokeWidth="4" />
          <Container c={c} x={1120} y={560} w={200} h={80} color="#6a3a2c" depth={0.25} />
          <Container c={c} x={1330} y={570} w={200} h={70} color="#3f4a3c" depth={0.25} />
          <Container c={c} x={1180} y={480} w={200} h={80} color="#5a5f5c" depth={0.25} />
          <Container c={c} x={1040} y={700} w={360} h={150} color="#7a4a2c" depth={0.05} />
          <Container c={c} x={1300} y={560} w={330} h={140} color="#3e4a46" depth={0.05} />
          <path d="M120,860v-60h180v60ZM110,800h200v-12h-200ZM360,870v-40h150v40Z" fill={c.a('#5a4632', 0.05)} />
          <path d="M600,850v-90h44v90ZM650,850v-90h44v90Z" fill={c.a(P.rust, 0.05)} />
          <path d="M600,780h94M600,820h94" stroke={c.a(P.char1, 0.05)} strokeWidth="4" />
          <path d="M760,860v-80h120l40,40v40ZM800,780v-90h10v90M860,780v-90h10v90M780,690h110" fill={c.a('#7a6a2c', 0.05)} stroke={c.a(P.char1, 0.05)} strokeWidth="4" />
          <circle cx="790" cy="866" r="20" fill={P.ink} /><circle cx="900" cy="866" r="20" fill={P.ink} />
          <path d={grass(r, 0, 1600, 700, 900, 60, 26)} stroke={c.a(P.olive, 0.05)} strokeWidth="2" fill="none" />
          <Figure x={980} y={760} s={1.1} color={P.ink} pack />
          {L.night && <Lantern c={c} x={540} y={840} s={1.1} />}
        </g>
      );
    },
  },

  station_platform: {
    horizon: 460,
    draw: (c) => {
      const { r } = c;
      const vx = 820, vy = 440;
      let arches = '', purl = '';
      for (let k = 0; k < 8; k++) {
        const t = Math.pow(k / 8, 0.7), w = 1700 * (1 - t * 0.82), y = 900 - (900 - vy) * t - 200 * (1 - t), ry = 760 * (1 - t * 0.82);
        arches += `M${f(vx - w / 2)},${f(y)}A${f(w / 2)},${f(ry)} 0 0 1 ${f(vx + w / 2)},${f(y)}`;
      }
      for (let i = 0; i <= 10; i++) { const a = Math.PI * (i / 10); purl += `M${f(vx - Math.cos(a) * 850)},${f(700 - Math.sin(a) * 760)}L${f(vx - Math.cos(a) * 150)},${f(vy - 30 - Math.sin(a) * 130)}`; }
      const train = facadeWindows(r, { xn: 1600, xf: 900, ytn: 360, ybn: 520, ytf: 410, ybf: 450, cols: 9, rows: 1, lit: 0, skip: 0 });
      return (
        <g>
          <rect width="1600" height="900" fill={c.a('#4a4f4c', 0.6)} opacity="0.35" />
          <path d={arches} stroke={c.a(P.char1, 0.35)} strokeWidth="14" fill="none" />
          <path d={purl} stroke={c.a(P.char1, 0.35)} strokeWidth="4" />
          <path d="M260,200l90,-40l20,70ZM1180,140l100,10l-60,60Z" fill={c.a('#9aa4a4', 0.3)} opacity="0.4" />
          <path d={`M0,900L0,700L${vx - 80},${vy + 20}L${vx - 40},${vy + 24}L500,900Z`} fill={c.a('#5c5d55', 0.2)} />
          <path d={`M0,700L${vx - 80},${vy + 20}`} stroke={c.a(P.bone, 0.3)} strokeWidth="6" opacity="0.6" />
          <path d={`M500,900L${vx - 40},${vy + 24}L${vx + 120},${vy + 24}L1600,820V900Z`} fill={c.a('#2c2d28', 0.15)} />
          <path d={`M620,900L${vx - 10},${vy + 26}M860,900L${vx + 10},${vy + 26}M1080,900L${vx + 50},${vy + 26}M1320,900L${vx + 70},${vy + 26}`} stroke={c.a('#7b7d76', 0.2)} strokeWidth="5" />
          {/* stalled train */}
          <path d="M1600,340L900,405V455L1600,560Z" fill={c.a('#3d4a46', 0.2)} />
          <path d="M1600,520L900,450V458L1600,575Z" fill={c.a(P.rust, 0.25)} />
          <path d={train.dark} fill={c.a('#1c2222', 0.15)} />
          <path d="M900,405V455L880,452V410Z" fill={c.a('#2c3532', 0.35)} />
          {/* departure board + clock */}
          <path d="M520,150V250M700,150V250" stroke={c.a(P.char1, 0.3)} strokeWidth="3" />
          <rect x="470" y="250" width="280" height="90" fill={c.a('#1a1c19', 0.25)} />
          <path d="M490,280h60M570,280h160M490,312h60M570,312h120" stroke={P.amber} strokeWidth="8" strokeDasharray="12 6" opacity="0.4" />
          <circle cx="980" cy="270" r="38" fill={c.a(P.bone, 0.35)} stroke={c.a(P.char1, 0.35)} strokeWidth="6" /><path d="M980,270v-24M980,270l16,10" stroke={P.char1} strokeWidth="4" />
          {/* luggage, figures */}
          <path d="M140,820v-70h90v70ZM170,750v-14h30v14ZM250,830v-50h120v50ZM330,700v-40h60v40Z" fill={c.a('#4a3a2c', 0.05)} />
          <path d="M260,800h100M150,780h70" stroke={c.a(P.copper, 0.05)} strokeWidth="3" />
          <Figure x={560} y={600} s={1} color={c.a(P.ink, 0.3)} coat pack />
          <Figure x={700} y={520} s={0.6} color={c.a(P.ink, 0.45)} />
          <path d={dots(r, 300, 700, 640, 860, 12)} stroke={c.a('#5a5a52', 0.1)} strokeWidth="8" strokeLinecap="round" />
          <path d={rubble(r, 0, 600, 760, 900, 18, 16)} fill={c.a(P.paper, 0.1)} />
        </g>
      );
    },
  },

  station_tunnel: {
    sky: false, fx: 'none',
    draw: (c) => {
      const { r, L } = c;
      const vx = 860, vy = 470;
      const rings = Array.from({ length: 9 }, (_, k) => {
        const t = Math.pow(k / 9, 0.6), w = 1900 * (1 - t * 0.9), h = 1200 * (1 - t * 0.9), cy = vy + (900 - vy) * (1 - t) * 0.6;
        return { d: `M${f(vx - w / 2)},${f(cy + h * 0.32)}V${f(cy - h * 0.1)}A${f(w / 2)},${f(h * 0.55)} 0 0 1 ${f(vx + w / 2)},${f(cy - h * 0.1)}V${f(cy + h * 0.32)}`, sw: 40 * (1 - t) + 2 };
      });
      return (
        <g>
          <rect width="1600" height="900" fill={c.d('#23251f', 0.1)} />
          <circle cx={vx} cy={vy - 10} r="320" fill={c.url('gc')} opacity="0.7" />
          <path d={`M${vx - 60},${vy + 40}V${vy - 20}A60,70 0 0 1 ${vx + 60},${vy - 20}V${vy + 40}Z`} fill="#c9cfc8" opacity="0.65" />
          {rings.slice().reverse().map((q, i) => <path key={i} d={q.d} stroke={c.d(i % 2 ? '#3a3c35' : '#30322c')} strokeWidth={f(q.sw)} fill="none" />)}
          <path d={`M0,900L${vx - 70},${vy + 44}H${vx + 70}L1600,900Z`} fill={c.d('#2a2b26')} />
          <path d={Array.from({ length: 12 }, (_, i) => { const t = Math.pow(i / 12, 1.8); const y = vy + 44 + (900 - vy - 44) * t, w = 70 + 700 * t; return `M${f(vx - w)},${f(y)}H${f(vx + w)}`; }).join('')} stroke={c.d('#3e3a32')} strokeWidth="6" />
          <path d={`M${vx - 24},${vy + 44}L520,900M${vx + 24},${vy + 44}L1200,900`} stroke={c.d('#8a8d84', -0.1)} strokeWidth="6" />
          <path d={`M0,320L${vx - 70},${vy - 10}M0,360L${vx - 70},${vy}M1600,300L${vx + 70},${vy - 10}`} stroke={c.d(P.char1)} strokeWidth="8" />
          <circle cx="240" cy="420" r="160" fill={c.url('gr')} opacity="0.8" /><rect x="228" y="408" width="24" height="16" rx="3" fill={P.red} />
          <path d={`M${vx - 140},${vy + 110}L${vx + 30},${vy + 20}L${vx + 60},${vy + 60}Z`} fill="#e8ecd8" opacity="0.14" />
          <Figure x={vx - 150} y={vy + 160} s={0.95} color={c.d(P.ink)} pack hood />
          <path d={`M${vx - 120},${vy + 230}q80,10 140,0`} stroke="#9aa3a3" strokeWidth="2" opacity="0.3" fill="none" />
          <ellipse cx="700" cy="820" rx="200" ry="20" fill="#9aa3a3" opacity="0.12" />
          <path d={rubble(r, 100, 1500, 760, 900, 20, 22)} fill={c.d('#45443c')} />
          {L.night && <path d={dots(r, 700, 1000, 380, 520, 8)} stroke="#e8ecd8" strokeWidth="2" strokeLinecap="round" opacity="0.5" />}
        </g>
      );
    },
  },

  subway_entrance: {
    horizon: 520,
    draw: (c) => {
      const { r, L } = c;
      let steps = '';
      for (let i = 0; i < 10; i++) { const t = i / 10; steps += `M${f(560 + 120 * t)},${f(640 + 220 * (1 - t) * 0 + i * 24)}H${f(1040 - 120 * t)}`; }
      return (
        <g>
          <City c={c} base={560} depth={0.7} minH={120} maxH={360} minW={60} maxW={140} windows={false} />
          <City c={c} base={620} depth={0.45} minH={100} maxH={260} minW={90} maxW={180} damage={0.35} />
          <path d="M0,620H1600V900H0Z" fill={c.a('#4a4a44', 0.1)} />
          <path d="M0,640H1600" stroke={c.a('#5c5d55', 0.2)} strokeWidth="10" />
          {/* stairwell opening */}
          <path d="M500,900L540,640H1060L1100,900Z" fill={c.a('#4f4f48', 0.05)} />
          <path d="M560,640H1040L1000,900H600Z" fill="#0e0f0d" />
          <path d={steps} stroke={c.a('#3a3a34', 0.05)} strokeWidth="4" />
          <ellipse cx="800" cy="880" rx="120" ry="30" fill={c.url('gw')} opacity={L.night ? 0.7 : 0.3} />
          <path d="M540,640v-110M1060,640v-110M520,560L600,900M1080,560L1000,900M540,560H1060" stroke={c.a('#6b7065', 0.05)} strokeWidth="8" fill="none" />
          <path d="M300,880V340M300,380" stroke={c.a(P.char1, 0.05)} strokeWidth="12" />
          <circle cx="300" cy="320" r="58" fill={c.a('#3e4a46', 0.05)} stroke={c.a(P.bone, 0.1)} strokeWidth="6" />
          <path d="M272,345V295l28,30l28,-30v50" stroke={c.a(P.bone, 0.1)} strokeWidth="8" fill="none" />
          <path d="M1180,640V420H1420V640Z" fill={c.a('#3a3a34', 0.1)} />
          <path d="M1200,440h90v130h-90ZM1310,450h90v110h-90Z" fill={c.a(P.paper, 0.15)} transform="rotate(-1 1300 500)" />
          <path d="M1200,520l90,-30M1240,440l40,130M1310,500h90" stroke={c.a(P.red, 0.1)} strokeWidth="4" opacity="0.7" />
          <DeadTree c={c} x={1520} y={680} h={420} color={c.a(P.char1, 0.05)} />
          <path d={rubble(r, 0, 1600, 660, 900, 40, 18)} fill={c.a('#5a4a30', 0.05)} />
          <path d={grass(r, 0, 500, 650, 900, 60, 30) + grass(r, 1100, 1600, 650, 900, 60, 30)} stroke={c.a(P.olive, 0.05)} strokeWidth="2.5" fill="none" />
          <Figure x={1240} y={780} s={1.6} color={P.ink} coat hood flip />
        </g>
      );
    },
  },

  parking_garage: {
    sky: false, fx: [{ x: 1340, y: 380, w: 260, h: 260 }],
    draw: (c) => {
      const { r } = c;
      const vx = 700, vy = 440;
      const cols = [0.15, 0.4, 0.6, 0.75].flatMap((t) => {
        const s = 1 - t * 0.85, w = 70 * s, yb = vy + (900 - vy) * s, yt = vy - (vy - 80) * s;
        return [{ x: vx - 900 * s, w, yb, yt, t }, { x: vx + 760 * s, w, yb, yt, t }];
      });
      return (
        <g>
          <rect width="1600" height="900" fill={c.d('#3a3b36')} />
          <path d={`M0,0H1600V120L${vx},${vy - 20}L0,120Z`} fill={c.d('#2c2d29')} />
          <path d={Array.from({ length: 8 }, (_, i) => { const s = 1 - i / 8; return `M${f(vx - 900 * s)},${f(vy - (vy - 120) * s)}H${f(vx + 900 * s)}`; }).join('')} stroke={c.d('#22231f')} strokeWidth="16" />
          <path d={`M0,900L${vx - 40},${vy + 10}H${vx + 40}L1600,900Z`} fill={c.d('#45453f')} />
          <path d={Array.from({ length: 9 }, (_, i) => `M${f(vx - 40 + i * 10)},${vy + 10}L${f(-200 + i * 250)},900`).join('')} stroke={c.d('#c9c2a6')} strokeWidth="3" opacity="0.35" />
          <path d="M1340,380H1600V640H1340Z" fill={c.url('sky')} />
          <path d="M1340,640L1600,560V640Z" fill={c.d('#2c2d29')} />
          {cols.map((q, i) => <g key={i}><rect x={q.x} y={q.yt} width={q.w} height={q.yb - q.yt} fill={c.d('#5d5e56', q.t * 0.2)} />
            <text x={q.x + q.w / 2} y={q.yt + (q.yb - q.yt) * 0.35} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize={f(q.w * 0.5)} fill={c.d(P.amber, 0.25)} opacity="0.7">B2</text>
            <rect x={q.x} y={q.yb - (q.yb - q.yt) * 0.12} width={q.w} height={(q.yb - q.yt) * 0.12} fill={c.d('#b0954a', 0.3)} opacity="0.6" /></g>)}
          <Car x={320} y={760} s={2.6} color={c.d('#3c4642')} />
          <Car x={1060} y={640} s={1.5} flip color={c.d('#5a3a2c')} wreck />
          <Car x={600} y={560} s={0.9} color={c.d('#3a3a3a', 0.1)} />
          <ellipse cx="900" cy="800" rx="140" ry="20" fill="#0c0d0c" opacity="0.4" />
          <path d="M560,60h220" stroke="#e8eee6" strokeWidth="10" strokeLinecap="round" />
          <circle cx="670" cy="70" r="240" fill={c.url('gc')} opacity="0.6" />
          <path d={rubble(r, 200, 1300, 700, 900, 16, 18)} fill={c.d(P.paper, 0.2)} />
          <Figure x={860} y={690} s={1.2} color={c.d(P.ink)} pack />
        </g>
      );
    },
  },

  highway_overpass: {
    horizon: 600,
    draw: (c) => {
      const { r } = c;
      const deck = c.a('#55564f', 0.15);
      return (
        <g>
          <City c={c} base={620} depth={0.8} minH={80} maxH={280} minW={50} maxW={110} />
          <path d={ridge(r, -20, 1640, 640, 10, 120)} fill={c.a(P.moss, 0.5)} />
          <path d="M-20,250L1620,180V300L-20,380Z" fill={deck} />
          <path d="M-20,380L1620,300V330L-20,420Z" fill={mix(deck, '#000000', 0.35)} />
          <path d="M-20,240L1620,170" stroke={c.a('#6e706a', 0.15)} strokeWidth="10" />
          {[120, 420, 760, 1120, 1420].map((x, i) => <g key={x}><path d={`M${x},${400 - i * 18}h70v${500 + i * 10}h-70Z`} fill={c.a('#4d4e47', 0.1)} /><path d={`M${x + 56},${400 - i * 18}v${500}`} stroke={c.a('#2c2d29', 0.1)} strokeWidth="10" /></g>)}
          {[150, 330, 560, 900, 1080, 1300].map((x, i) => <Car key={x} x={x} y={250 - x * 0.044} s={0.9} flip={i % 2 === 0} color={c.a(i % 3 ? '#2c302e' : '#4a3a2c', 0.2)} wreck={i % 2 === 1} tilt={i === 3 ? -8 : 0} />)}
          <path d="M600,190V60M1000,170V40M600,70H1000" stroke={c.a(P.char1, 0.2)} strokeWidth="10" />
          <path d="M620,80h170v70h-170ZM810,72h170v70h-170Z" fill={c.a('#3f5a46', 0.25)} />
          <path d="M660,115h80l-16,-14M740,115l-16,14M900,130v-40l-12,12M900,90l12,12" stroke={c.a(P.bone, 0.25)} strokeWidth="5" fill="none" />
          <path d="M0,900V640H1600V900Z" fill={c.a('#3c3d37', 0.08)} />
          <path d="M200,560l150,-20M260,580l60,-50M880,520c40,-30 80,10 120,-20" stroke={P.red} strokeWidth="8" opacity="0.4" fill="none" />
          <path d="M240,760l140,-90l140,90ZM300,760l80,-70l80,70Z" fill={c.a('#4a5240', 0.05)} />
          <path d="M1200,760v-50h80v50Z" fill={c.a(P.rust, 0.05)} />
          <path d={rubble(r, 0, 1600, 680, 900, 40, 26)} fill={c.a('#5a5b52', 0.05)} />
          <path d={grass(r, 0, 1600, 650, 900, 120, 40)} stroke={c.a(P.olive, 0.05)} strokeWidth="2.5" fill="none" />
          <Figure x={1000} y={790} s={1.5} color={P.ink} pack walk />
          <Lantern c={c} x={420} y={740} s={1} />
        </g>
      );
    },
  },

  bridge: {
    horizon: 470,
    draw: (c) => {
      const { r } = c;
      const vx = 860, vy = 470;
      let truss = '';
      for (const side of [-1, 1]) {
        const xn = side < 0 ? 40 : 1560, xf = vx + side * 70;
        truss += `M${xn},120L${xf},${vy - 80}M${xn},780L${xf},${vy + 10}`;
        for (let i = 0; i < 9; i++) {
          const t0 = 1 - Math.pow(1 - i / 9, 1.7), t1 = 1 - Math.pow(1 - (i + 1) / 9, 1.7);
          const xa = xn + (xf - xn) * t0, xb = xn + (xf - xn) * t1;
          const ya = 120 + (vy - 80 - 120) * t0, yb = 780 + (vy + 10 - 780) * t1, ya2 = 780 + (vy + 10 - 780) * t0;
          truss += `M${f(xa)},${f(ya)}V${f(ya2)}M${f(xa)},${f(ya)}L${f(xb)},${f(yb)}`;
        }
      }
      return (
        <g>
          <path d={ridge(r, -20, 1640, 500, 30, 160)} fill={c.a(P.moss, 0.75)} />
          <City c={c} base={505} depth={0.8} minH={40} maxH={160} x0={600} x1={1100} minW={30} maxW={60} />
          <path d="M0,560H1600V900H0Z" fill={c.a(P.water, 0.4)} />
          <path d="M0,600h300M1300,620h300M100,680h200M1350,720h200" stroke={c.a('#a9b0aa', 0.3)} strokeWidth="2" opacity="0.4" />
          <path d={`M100,900L${vx - 70},${vy + 10}H${vx + 70}L1500,900Z`} fill={c.a('#4a4b45', 0.15)} />
          <path d={`M${vx},${vy + 14}L${vx},900`} stroke={c.a(P.bone, 0.3)} strokeWidth="6" strokeDasharray="30 40" opacity="0.4" />
          <path d={`M${vx - 140},${vy + 140}L${vx - 30},${vy + 120}L${vx + 90},${vy + 140}L${vx + 140},${vy + 220}L${vx - 210},${vy + 230}Z`} fill={c.a(P.water, 0.3)} />
          <path d={`M${vx - 200},${vy + 130}L${vx + 150},${vy + 130}M${vx - 160},${vy + 100}l30,40M${vx + 120},${vy + 100}l-30,40`} stroke={c.a(P.red, 0.2)} strokeWidth="10" opacity="0.8" />
          <path d={truss} stroke={c.a(P.char2, 0.1)} strokeWidth="9" fill="none" />
          <path d={`M40,120L${vx - 70},${vy - 80}M1560,120L${vx + 70},${vy - 80}`} stroke={c.a(P.rust, 0.1)} strokeWidth="18" />
          <Car x={520} y={780} s={2.2} color={c.a('#3a3c38', 0.05)} wreck tilt={-4} />
          <Car x={1060} y={600} s={1.1} flip color={c.a('#4a3a2c', 0.2)} />
          <Figure x={780} y={640} s={0.9} color={c.a(P.ink, 0.2)} pack walk />
          <path d={rubble(r, 300, 1300, 760, 900, 24, 20)} fill={c.a('#5a5a52', 0.05)} />
        </g>
      );
    },
  },

  canal_lock: {
    horizon: 480,
    draw: (c) => {
      const { r, L } = c;
      const stone = c.a('#5a564c', 0.1);
      return (
        <g>
          <path d={sawtooth(-20, 900, 520, 160, 70)} fill={c.a('#3c3a34', 0.6)} />
          <City c={c} base={520} depth={0.6} minH={160} maxH={300} x0={900} x1={1640} minW={80} maxW={160} />
          <Smoke c={c} x={1200} y={300} h={200} w={40} opacity={0.3} />
          <path d="M0,520H760V600H0Z" fill={c.a(P.water, 0.35)} />
          <path d="M760,600H1600V900H760Z" fill={c.a('#222a29', 0.15)} />
          <path d="M760,700H1600V900H760Z" fill={c.a(P.water, 0.2)} />
          <path d="M0,600H760V900H0Z" fill={stone} />
          <path d={Array.from({ length: 8 }, (_, j) => `M0,${620 + j * 36}H760` + Array.from({ length: 10 }, (_, i) => `M${(i * 80 + (j % 2) * 40)},${620 + j * 36}v36`).join('')).join('')} stroke={mix(stone, '#000000', 0.25)} strokeWidth="3" />
          <path d="M700,520V900H820V520Z" fill={c.a('#4a3a2c', 0.1)} />
          <path d="M710,540h100M710,600h100M710,660h100M710,720h100M710,780h100" stroke={c.a(P.char1, 0.1)} strokeWidth="6" />
          <path d="M760,470L1260,420L1270,440L770,500Z" fill={c.a('#5a4632', 0.1)} />
          <circle cx="720" cy="480" r="36" fill="none" stroke={c.a(P.char1, 0.1)} strokeWidth="8" />
          <path d="M720,444v72M684,480h72M720,520v80" stroke={c.a(P.char1, 0.1)} strokeWidth="6" />
          <path d="M840,700q-20,-40 40,-50h440q50,0 60,50Z" fill={c.a('#3f4a3c', 0.15)} />
          <path d="M900,650v-40h160v40ZM1080,650v-30h100v30Z" fill={c.a('#5a3a2c', 0.15)} />
          <path d="M900,680h420" stroke={c.a(P.copper, 0.15)} strokeWidth="4" />
          <path d="M760,720q300,-12 840,0" stroke="#a9b0aa" strokeWidth="2" opacity="0.3" fill="none" />
          <path d="M0,600H760" stroke={c.a('#7a7a70', 0.1)} strokeWidth="10" />
          <path d="M100,600v-50M260,600v-50M420,600v-50M100,560H420" stroke={c.a(P.char1, 0.1)} strokeWidth="6" />
          <path d={grass(r, 0, 700, 590, 610, 40, 22)} stroke={c.a(P.olive, 0.1)} strokeWidth="2" fill="none" />
          <Figure x={560} y={600} s={1.1} color={P.ink} coat />
          {L.night && <Lantern c={c} x={1000} y={600} s={1} />}
        </g>
      );
    },
  },

  harbor_evac: {
    horizon: 520,
    draw: (c) => {
      const { r, L } = c;
      return (
        <g>
          <path d="M0,520H1600V640H0Z" fill={c.a(P.sea, 0.45)} />
          <path d={Array.from({ length: 14 }, (_, i) => `M${rr(r, 0, 1500)},${f(530 + i * 8)}h${rr(r, 40, 160)}`).join('')} stroke={L.sun ? '#e8cf9a' : '#a9b0aa'} strokeWidth="2" opacity="0.35" />
          <path d="M1080,600V500H1140V470H1220V440H1260V500H1600V600Z" fill={c.a('#3a4040', 0.35)} />
          <path d="M1060,600L1080,560H1600V610Z" fill={c.a('#2c3232', 0.35)} />
          <path d="M1100,560h480" stroke={c.a(P.red, 0.4)} strokeWidth="6" opacity="0.6" />
          <path d="M1150,486h60M1150,500h60M1240,456h10" stroke={c.a(P.amber, 0.4)} strokeWidth="5" opacity={L.night ? 0.9 : 0.4} strokeDasharray="8 6" />
          <GantryCrane c={c} x={300} y={610} s={1} depth={0.45} />
          <GantryCrane c={c} x={760} y={600} s={0.8} depth={0.55} />
          <path d="M0,600H1600V900H0Z" fill={c.a('#4a4b45', 0.15)} />
          <Container c={c} x={40} y={540} w={180} h={70} color="#7a4a2c" depth={0.3} />
          <Container c={c} x={60} y={470} w={180} h={70} color="#3f4a3c" depth={0.3} />
          <Container c={c} x={420} y={560} w={170} h={60} color="#4a5258" depth={0.35} />
          <Container c={c} x={600} y={560} w={170} h={60} color="#8a6a32" depth={0.35} />
          {[200, 1380].map((x) => <g key={x}><path d={`M${x},820V340M${x - 30},340h60v20h-60Z`} stroke={c.a(P.char1, 0.1)} strokeWidth="8" fill={c.a(P.char1, 0.1)} />
            {L.night && <circle cx={x} cy={350} r={160} fill={c.url('gc')} />}</g>)}
          {/* fence with fresh paint */}
          <path d={Array.from({ length: 34 }, (_, i) => `M${i * 50},640l50,160M${i * 50 + 50},640l-50,160`).join('')} stroke={c.a('#7d827c', 0.05)} strokeWidth="1.5" opacity="0.55" />
          <path d="M0,640H1600M0,800H1600" stroke={c.a('#6b706a', 0.05)} strokeWidth="6" />
          <path d={Array.from({ length: 9 }, (_, i) => `M${i * 200},620V820`).join('')} stroke={c.a(P.char1, 0.05)} strokeWidth="12" />
          <path d="M560,700h160l-40,-30M720,700l-40,30" stroke={P.amber} strokeWidth="14" fill="none" opacity="0.85" strokeLinecap="round" />
          <text x="900" y="725" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="64" letterSpacing="12" fill={P.bone} opacity="0.75">EVAC  B-3</text>
          <path d="M0,800H1600V900H0Z" fill={c.a('#33342f', 0.02)} />
          <path d={`M140,140l14,8l14,-8M200,110l10,6l10,-6M1000,180l12,7l12,-7`} stroke={c.a(P.char1, 0.4)} strokeWidth="3" fill="none" />
          <Figure x={420} y={860} s={1.7} color={P.ink} pack coat />
          <Figure x={500} y={862} s={1.1} color={P.ink} child />
        </g>
      );
    },
  },

  radio_tower: {
    horizon: 620,
    draw: (c) => {
      const { r, L } = c;
      const mast = c.a(P.char1, 0.15);
      return (
        <g>
          <path d="M0,640H700V700H0Z" fill={c.a(P.sea, 0.85)} />
          <City c={c} base={700} depth={0.75} minH={20} maxH={110} x1={900} minW={20} maxW={50} />
          <path d="M-20,900V760Q300,700 640,640Q900,590 1200,620Q1450,650 1620,700V900Z" fill={c.a(P.moss, 0.15)} />
          <path d={grass(r, 0, 1600, 660, 900, 140, 36)} stroke={c.a(P.olive2, 0.1)} strokeWidth="2.5" fill="none" />
          <path d="M920,610Q860,700 640,760Q520,800 520,900" stroke={c.a('#6b6450', 0.15)} strokeWidth="26" fill="none" />
          <path d="M820,612L700,900M1000,612L1180,900M910,40L300,760M910,40L1560,820M910,300L460,800M910,300L1400,860" stroke={c.a(P.grey, 0.2)} strokeWidth="1.5" opacity="0.7" />
          <path d={lattice(840, 612, 904, 40, 980, 612, 916, 40, 22)} stroke={mast} strokeWidth="5" fill="none" />
          <path d="M890,140h40M880,300h60M870,460h80" stroke={mast} strokeWidth="8" />
          <path d="M904,40V0h12V40" fill={mast} />
          {[8, 300, 460].map((y) => <g key={y}><circle cx="910" cy={y} r={L.night ? 50 : 26} fill={c.url('gr')} /><circle cx="910" cy={y} r="5" fill={P.red} /></g>)}
          <path d="M1040,640v-90h170v90ZM1030,555l95,-40l95,40Z" fill={c.a('#4a3a30', 0.1)} />
          <rect x="1150" y="575" width="34" height="30" fill={L.night ? P.amber : c.a('#22241f', 0.1)} />
          {L.night && <circle cx="1167" cy="590" r="90" fill={c.url('gw')} />}
          <path d="M1060,640v-60h40v60Z" fill={c.a(P.char1, 0.1)} />
          <path d="M1240,640v-50h60v50Z M1250,600h40" fill={c.a('#5a5b52', 0.1)} stroke={c.a(P.char1, 0.1)} strokeWidth="3" />
          <path d={foliage(r, 1440, 660, 90, 40, 8, 40)} fill={c.a(P.olive, 0.2)} />
          <DeadTree c={c} x={180} y={850} h={420} color={c.a(P.char1, 0)} />
          <Figure x={620} y={800} s={1.6} color={P.ink} pack hood walk />
          <path d={dots(r, 200, 1500, 680, 900, 30)} stroke={c.a(P.bone, 0.2)} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
        </g>
      );
    },
  },
} satisfies Partial<Record<SceneName, SceneDef>>;
