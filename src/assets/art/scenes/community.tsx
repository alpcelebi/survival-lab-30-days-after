/** Community & nature scenes: Lantern Camp, campfire, market, park, church. Original procedural SVG. */
import { P, dots, f, foliage, grass, mix, ridge, rr, rubble } from '../primitives';
import { Car, City, Figure, Fire, Lantern, LeafyTree, Smoke, type Ctx } from '../layers';
import type { SceneDef } from './types';
import type { SceneName } from '../../../game/world/scenes';

/** Seated figure (side view), feet at (0,0). */
const SEAT = 'M-6,-78a8,8 0 1,0 16,0a8,8 0 1,0 -16,0ZM-8,-66C-16,-62 -18,-48 -16,-30L-14,-14H14L22,-4V0H32V-8L24,-22H6L8,-34L14,-40L22,-32L26,-36L14,-52C10,-62 4,-68 -8,-66Z';
export function Seated({ x, y, s = 1, flip, color = P.ink }: { x: number; y: number; s?: number; flip?: boolean; color?: string }) {
  return <path d={SEAT} transform={`translate(${f(x)},${f(y)}) scale(${flip ? -s : s},${s})`} fill={color} />;
}

/** A-frame tent; scale s, colour, opening shade. */
function Tent({ c, x, y, s, color, depth = 0.1 }: { c: Ctx; x: number; y: number; s: number; color: string; depth?: number }) {
  const col = c.a(color, depth);
  return (
    <g transform={`translate(${f(x)},${f(y)}) scale(${s})`}>
      <path d="M-70,0L0,-80L70,0Z" fill={col} />
      <path d="M0,-80L60,-6L90,0L20,-84Z" fill={mix(col, '#000000', 0.25)} />
      <path d="M-14,0L0,-50L14,0Z" fill={mix(col, '#000000', 0.55)} />
      <path d="M0,-80V-92" stroke={P.char1} strokeWidth="3" />
    </g>
  );
}

const pointed = (xl: number, xr: number, yb: number, ys: number) => {
  const w = xr - xl, xm = (xl + xr) / 2;
  return `M${f(xl)},${f(yb)}V${f(ys)}A${f(w)},${f(w)} 0 0 1 ${f(xm)},${f(ys - w * 0.85)}A${f(w)},${f(w)} 0 0 1 ${f(xr)},${f(ys)}V${f(yb)}`;
};

export const COMMUNITY = {
  camp_gate: {
    horizon: 560,
    draw: (c) => {
      const { r, L } = c;
      return (
        <g>
          <City c={c} base={560} depth={0.8} minH={60} maxH={200} minW={40} maxW={100} />
          {[240, 1360].map((x) => <g key={x}><path d={`M${x},640V180`} stroke={c.a(P.char1, 0.4)} strokeWidth="10" /><path d={`M${x - 60},170h120v40h-120Z`} fill={c.a(P.char1, 0.4)} /></g>)}
          <path d="M0,640H1600V900H0Z" fill={c.a('#4a4a3e', 0.1)} />
          {[[420, 560, 0.7, '#6b6a52'], [620, 550, 0.6, '#4a5240'], [1040, 552, 0.65, '#7a5a3a'], [1200, 560, 0.75, '#5b6248']].map(([x, y, s, col], i) =>
            <Tent key={i} c={c} x={x as number} y={y as number} s={s as number} color={col as string} depth={0.35} />)}
          <Smoke c={c} x={1100} y={500} h={220} w={34} opacity={0.3} />
          {/* barricade */}
          <path d="M0,660L60,560H200L260,600H560L600,540H660V680H0Z" fill={c.a('#3a3b34', 0.15)} />
          <path d="M940,540H1000L1040,600H1300L1360,560H1600V680H940Z" fill={c.a('#3c3a32', 0.15)} />
          <path d={Array.from({ length: 12 }, (_, i) => `M${f(20 + i * 52)},${600 - (i % 3) * 10}v80`).join('') + Array.from({ length: 12 }, (_, i) => `M${f(960 + i * 52)},${600 - (i % 3) * 10}v80`).join('')} stroke={c.a(P.char1, 0.15)} strokeWidth="5" />
          <Car x={380} y={690} s={1.8} color={c.a('#2f3530', 0.12)} wreck tilt={-2} />
          <Car x={1200} y={692} s={1.8} flip color={c.a('#3a2e26', 0.12)} wreck tilt={3} />
          {/* gate */}
          <path d="M660,700V470M940,700V470" stroke={c.a(P.char1, 0.1)} strokeWidth="22" />
          <path d="M610,474H990V420H610Z" fill={c.a('#5a4632', 0.1)} />
          <text x="800" y="458" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="26" letterSpacing="4" fill={c.a(P.bone, 0.1)}>LANTERN CAMP</text>
          <path d="M670,520L790,530V700L670,700ZM930,520L830,534V700L930,700Z" fill="none" stroke={c.a('#7d827c', 0.1)} strokeWidth="4" />
          <path d={Array.from({ length: 10 }, (_, i) => `M${670 + i * 12},520l12,180M${830 + i * 10},534l10,166`).join('')} stroke={c.a('#7d827c', 0.1)} strokeWidth="1.5" opacity="0.6" />
          {/* watchtower */}
          <path d="M80,640L120,330M260,640L220,330M90,560L250,480M250,560L90,480M100,330H240V350H100Z" stroke={c.a('#4a3a2c', 0.1)} strokeWidth="9" fill="none" />
          <path d="M90,330V280h160v50" stroke={c.a('#4a3a2c', 0.1)} strokeWidth="6" fill="none" />
          <Figure x={170} y={330} s={0.85} color={P.ink} coat />
          <Lantern c={c} x={660} y={455} s={1.3} />
          <Lantern c={c} x={940} y={455} s={1.3} />
          <Lantern c={c} x={230} y={300} s={0.9} />
          <path d="M600,900L700,700H900L1000,900Z" fill={c.a('#5a5648', 0.05)} />
          <path d={grass(r, 0, 600, 700, 900, 60, 34) + grass(r, 1000, 1600, 700, 900, 60, 34)} stroke={c.a(P.olive, 0.05)} strokeWidth="2.5" fill="none" />
          <path d="M120,820a30,14 0 1,0 0.1,0M1460,840a34,16 0 1,0 0.1,0" stroke={P.char1} strokeWidth="14" fill="none" />
          <Figure x={800} y={900} s={2.6} color={P.ink} pack hood />
          {L.night && <path d={dots(r, 300, 1300, 480, 560, 10)} stroke={P.amber} strokeWidth="4" strokeLinecap="round" opacity="0.8" />}
        </g>
      );
    },
  },

  camp_interior: {
    horizon: 520,
    draw: (c) => {
      const { r } = c;
      let lights = '';
      const pts: [number, number][] = [];
      for (let i = 0; i <= 16; i++) { const x = i * 100, y = 140 + Math.sin(i * 0.9) * 10 + (i % 2) * 40; pts.push([x, y]); }
      lights = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${f(y)}`).join('');
      return (
        <g>
          <path d="M0,520L0,420H1600V520Z" fill={c.a('#3a3c36', 0.6)} />
          <path d={Array.from({ length: 6 }, (_, i) => `M0,${430 + i * 16}H1600`).join('')} stroke={c.a('#4e504a', 0.6)} strokeWidth="6" />
          <path d="M0,520H1600V900H0Z" fill={c.a('#4f4e3e', 0.1)} />
          {[[200, 560, 0.7, '#5b6248'], [460, 545, 0.55, '#7a6a4a'], [1180, 548, 0.6, '#4a5240'], [1400, 560, 0.75, '#6b5a3a'], [700, 535, 0.45, '#556055']].map(([x, y, s, col], i) =>
            <Tent key={i} c={c} x={x as number} y={y as number} s={s as number} color={col as string} depth={0.25} />)}
          <Tent c={c} x={160} y={880} s={2.6} color="#5b5a44" depth={0.02} />
          <Tent c={c} x={1460} y={860} s={2.2} color="#4a5240" depth={0.02} />
          <path d="M520,560V430M1080,560V430M520,450Q800,500 1080,450" stroke={c.a(P.char1, 0.2)} strokeWidth="4" fill="none" />
          <path d="M580,470h40v50h-40ZM660,482h50v36h-50ZM780,490h36v60h-36ZM900,484h60v40h-60ZM1000,470h40v44h-40Z" fill={c.a(P.bone, 0.2)} opacity="0.8" />
          <path d="M660,482h50v36h-50ZM900,484h60v40h-60Z" fill={c.a(P.olive2, 0.2)} />
          {/* cooking fire with tripod */}
          <path d="M740,760L800,620L860,760M800,620V680" stroke={P.char1} strokeWidth="6" fill="none" />
          <path d="M770,680h60l-8,40h-44Z" fill={P.char1} />
          <Fire c={c} x={800} y={780} s={0.8} />
          <path d="M1060,760v-90h70v90ZM1140,760v-80h70v80Z" fill={c.a('#3f4a46', 0.05)} />
          <path d="M1060,700h70M1140,710h70" stroke={c.a(P.char1, 0.05)} strokeWidth="5" />
          <Figure x={640} y={780} s={1.4} color={P.ink} coat />
          <Figure x={940} y={790} s={1.35} color={P.ink} flip pack />
          <Figure x={990} y={800} s={1.35} color={P.ink} child />
          <Figure x={320} y={620} s={0.8} color={c.a(P.ink, 0.25)} walk />
          <path d={lights} stroke={P.char1} strokeWidth="2" fill="none" />
          <path d={pts.map(([x, y]) => `M${x},${f(y + 8)}h0.01`).join('')} stroke={P.flame} strokeWidth="9" strokeLinecap="round" />
          {pts.filter((_, i) => i % 3 === 1).map(([x, y]) => <circle key={x} cx={x} cy={y + 8} r={c.L.night ? 70 : 34} fill={c.url('gw')} />)}
          <path d={grass(r, 0, 1600, 760, 900, 80, 22)} stroke={c.a(P.olive, 0.05)} strokeWidth="2" fill="none" />
        </g>
      );
    },
  },

  campfire_night: {
    horizon: 600,
    force: (w) => ({ weather: w === 'fog' || w === 'storm' || w === 'heavyRain' ? 'cloudy' : w, night: true }),
    draw: (c) => {
      const { r } = c;
      return (
        <g>
          <City c={c} base={600} depth={0.75} minH={40} maxH={180} minW={40} maxW={90} />
          <path d={foliage(r, 200, 600, 300, 60, 16, 60) + foliage(r, 1400, 590, 300, 60, 16, 60)} fill={c.a('#151a17', 0.3)} />
          <path d={ridge(r, -20, 1640, 640, 20, 120)} fill="#0c0e0c" />
          <ellipse cx="800" cy="760" rx="700" ry="200" fill={c.url('gw')} opacity="0.45" />
          <path d="M440,770h180l10,26h-200ZM980,780h190l-10,24h-190Z" fill="#2a1e14" />
          <Seated x={520} y={776} s={1.7} />
          <Seated x={1080} y={786} s={1.7} flip />
          <Seated x={700} y={640} s={1.05} color="#0e0f0d" />
          <Seated x={920} y={642} s={1.05} flip color="#0e0f0d" />
          <path d="M540,640l-26,-90M1060,650l30,-80" stroke="#0c0d0c" strokeWidth="6" />
          <path d="M520,640q-40,-10 -60,30M1110,660q40,-10 50,30" stroke={P.copper} strokeWidth="3" opacity="0.5" fill="none" />
          <Fire c={c} x={800} y={760} s={1.6} />
          <path d={dots(r, 680, 920, 300, 620, 30)} stroke={P.flame} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M0,900V820Q800,760 1600,820V900Z" fill="#0a0b0a" />
          <path d="M240,860l60,-24l20,10l-60,24ZM1300,870h80v-30h-80Z" fill="#14110d" />
          <path d="M1324,840v-20M1356,840v-26" stroke={P.copper} strokeWidth="4" opacity="0.5" />
        </g>
      );
    },
  },

  market_trade: {
    horizon: 480,
    draw: (c) => {
      const { r, L } = c;
      const tarps = [['#6b5a3a', 60, 420], ['#4a5240', 520, 400], ['#5a4a52', 980, 410], ['#7a4a2c', 1340, 430]] as const;
      return (
        <g>
          <path d="M0,0H1600V560H0Z" fill={c.a('#4a4339', 0.35)} />
          <path d={Array.from({ length: 12 }, (_, j) => `M0,${60 + j * 44}H1600`).join('')} stroke={c.a('#3c362e', 0.35)} strokeWidth="3" />
          <path d="M160,120h220v180h-220ZM700,90h200v220h-200ZM1180,110h240v170h-240Z" fill={c.a('#2a2c27', 0.35)} />
          <path d="M440,250c60,-40 120,30 180,-10M1000,320l120,-60" stroke={P.red} strokeWidth="9" opacity="0.4" fill="none" />
          <path d="M0,560H1600V900H0Z" fill={c.a('#4a463a', 0.1)} />
          {tarps.map(([col, x, y], i) => <g key={i}>
            <path d={`M${x},${y}L${x + 380},${y - 30}L${x + 400},${y + 50}Q${x + 200},${y + 90} ${x - 10},${y + 70}Z`} fill={c.a(col, 0.15)} />
            <path d={`M${x + 10},${y + 60}V${y + 300}M${x + 380},${y + 30}V${y + 300}`} stroke={c.a(P.char1, 0.15)} strokeWidth="7" />
            <path d={`M${x - 10},${y + 250}h420v20h-420Z`} fill={c.a('#5a4632', 0.1)} />
            <path d={`M${x + 20},${y + 250}v-40h70v40ZM${x + 110},${y + 250}v-26h90v26ZM${x + 230},${y + 250}v-50h40v50ZM${x + 290},${y + 250}v-30h30v30Z`} fill={c.a(i % 2 ? P.copper : P.bone, 0.15)} opacity="0.85" />
            <path d={`M${x + 60},${y + 70}v40M${x + 160},${y + 74}v30M${x + 300},${y + 60}v50`} stroke={c.a(P.char1, 0.15)} strokeWidth="2" />
            <path d={`M${x + 50},${y + 110}h20l-4,20h-12ZM${x + 150},${y + 104}a10,10 0 1,0 0.1,0M${x + 290},${y + 110}h20v24h-20Z`} fill={c.a(P.grey2, 0.15)} />
          </g>)}
          <path d="M610,540h140v90h-140Z" fill={c.a(P.paper, 0.15)} transform="rotate(-4 680 585)" />
          <path d="M630,570h90M630,600h60" stroke={c.a(P.char1, 0.15)} strokeWidth="5" strokeDasharray="14 8" />
          <Figure x={700} y={650} s={1.3} color={c.a(P.ink, 0.1)} coat />
          <path d="M680,567h40v-6q-20,-14 -40,0Z" fill={c.a(P.ink, 0.1)} />
          <Figure x={1120} y={650} s={1.25} color={c.a(P.ink, 0.1)} hood flip />
          <path d="M0,760H1600V900H0Z" fill={c.a('#3c3a30', 0.02)} />
          <path d="M120,900v-130h200v130ZM340,900v-100h150v100ZM1240,900v-120h220v120Z" fill={c.a('#5a4632', 0)} />
          <path d="M120,830h200M340,850h150M1240,840h220M140,770l160,130" stroke={c.a('#3a2c20', 0)} strokeWidth="5" />
          <path d="M780,860v-60M720,800h120M720,800l-20,40h40ZM840,800l-20,40h40Z" stroke={c.a(P.copper, 0.02)} strokeWidth="5" fill="none" />
          <Figure x={980} y={920} s={2.8} color={P.ink} pack />
          <path d={rubble(r, 0, 1600, 760, 900, 20, 14)} fill={c.a(P.paper, 0.05)} />
          {L.night && <><Lantern c={c} x={330} y={500} s={1} /><Lantern c={c} x={1180} y={490} s={1} /></>}
        </g>
      );
    },
  },

  park_overgrown: {
    horizon: 600,
    draw: (c) => {
      const { r } = c;
      return (
        <g>
          <City c={c} base={600} depth={0.75} minH={100} maxH={320} minW={60} maxW={130} />
          {[100, 360, 620, 980, 1260, 1520].map((x, i) => <LeafyTree key={x} c={c} x={x} y={640} h={rr(r, 260, 380)} color={c.a(i % 2 ? '#3f4a33' : '#4a5538', 0.45)} />)}
          <path d="M0,620Q400,600 800,630T1600,610V900H0Z" fill={c.a('#4a5538', 0.15)} />
          <path d="M700,900Q760,760 900,700Q1000,660 1100,640" stroke={c.a('#6b6450', 0.15)} strokeWidth="40" fill="none" />
          {/* fountain */}
          <ellipse cx="560" cy="720" rx="180" ry="40" fill={c.a('#6b6a5f', 0.15)} />
          <ellipse cx="560" cy="712" rx="160" ry="30" fill={c.a(P.water, 0.2)} />
          <path d="M540,712V600h40v112ZM520,600h80v-16h-80ZM548,584v-60q12,-20 24,0v60" fill={c.a('#6b6a5f', 0.15)} />
          <path d={foliage(r, 560, 700, 170, 20, 10, 18)} fill={c.a('#55663f', 0.1)} />
          {/* swings */}
          <path d="M1120,720L1180,520L1240,720M1360,720L1420,520L1480,720M1180,520H1420M1240,520V640M1280,520V640M1340,520V610" stroke={c.a(P.rust, 0.15)} strokeWidth="6" fill="none" />
          <path d="M1232,640h56v8h-56Z" fill={c.a(P.rust, 0.15)} />
          <path d="M1340,610l30,30" stroke={c.a(P.rust, 0.15)} strokeWidth="4" />
          {/* deer */}
          <path d="M880,690c10,-30 60,-36 90,-30l20,-30l8,4l-14,30c10,6 4,20 -6,22l-2,38h-8l-2,-30h-60l-4,32h-8l-4,-32c-12,-2 -14,-10 -10,-4Z M1000,620l10,-24M996,622l-14,-18" fill={c.a('#4a3a2c', 0.2)} stroke={c.a('#4a3a2c', 0.2)} strokeWidth="2" />
          <path d={grass(r, 0, 1600, 640, 900, 360, 70)} stroke={c.a('#55663f', 0.05)} strokeWidth="3" fill="none" />
          <path d={grass(r, 0, 1600, 780, 910, 200, 110)} stroke={c.a('#3f4a33', 0)} strokeWidth="4" fill="none" />
          <path d={dots(r, 0, 1600, 680, 900, 40)} stroke={c.a('#c9b48a', 0.1)} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
          <LeafyTree c={c} x={1560} y={940} h={900} color={c.a('#2c3526', 0)} />
        </g>
      );
    },
  },

  ruined_church: {
    horizon: 560,
    draw: (c) => {
      const { r, L } = c;
      const stone = '#6b665a';
      const vx = 800;
      const bays = [0, 1, 2, 3].map((k) => {
        const s = 1 - k * 0.22, w = 210 * s, xl = vx - 700 * s, xr = vx + 700 * s - w, yb = 560 + 340 * s, ys = 560 - 260 * s;
        return { s, w, xl, xr, yb, ys };
      });
      let pews = '';
      for (let k = 0; k < 6; k++) {
        const t = k / 6, y = 880 - t * 260, w = 300 * (1 - t * 0.55), h = 50 * (1 - t * 0.5);
        if (k === 3) continue;
        pews += `M${f(vx - 40 - w)},${f(y)}h${f(w)}v${f(-h)}h${f(-w)}zM${f(vx + 40)},${f(y)}h${f(w)}v${f(-h)}h${f(-w)}z`;
      }
      return (
        <g>
          <path d={`M${vx - 240},560V220L${vx},80L${vx + 240},220V560Z`} fill={c.a(stone, 0.35)} />
          <circle cx={vx} cy="260" r="90" fill={c.url('sky')} />
          <path d={`M${vx - 90},260H${vx + 90}M${vx},170V350M${vx - 64},196L${vx + 64},324M${vx + 64},196L${vx - 64},324`} stroke={c.a(stone, 0.35)} strokeWidth="10" />
          <circle cx={vx} cy="260" r="90" fill="none" stroke={c.a(stone, 0.35)} strokeWidth="16" />
          <path d={`M${vx + 40},200l40,30l-30,40l40,50`} stroke={c.a(stone, 0.35)} strokeWidth="2" fill="none" />
          <path d={pointed(620, 680, 520, 400) + pointed(920, 980, 520, 400)} fill={c.url('sky')} />
          <path d="M640,560h320v-40h-320Z" fill={c.a('#7a7468', 0.3)} />
          <path d="M760,520v-60h80v60Z" fill={c.a(P.bone, 0.3)} />
          {[700, 740, 860, 900].map((x) => <g key={x}><rect x={x - 4} y={500} width={8} height={20} fill={P.bone} /><circle cx={x} cy={494} r={L.night ? 40 : 18} fill={c.url('gw')} /><path d={`M${x},500c-4,-6 0,-10 0,-12c3,4 4,8 0,12Z`} fill={P.flame} /></g>)}
          {bays.slice().reverse().map((b, i) => {
            const col = c.a(mix(stone, '#000000', 0.1 + i * 0.06), 0.35 - i * 0.1);
            return (
              <g key={i}>
                <path d={pointed(b.xl, b.xl + b.w, b.yb, b.ys) + pointed(b.xr, b.xr + b.w, b.yb, b.ys)} stroke={col} strokeWidth={f(26 * b.s)} fill="none" />
                <path d={`M${f(b.xl - 40 * b.s)},${f(b.yb)}V${f(b.ys - b.w * 1.1)}h${f(40 * b.s)}V${f(b.yb)}ZM${f(b.xr + b.w)},${f(b.yb)}V${f(b.ys - b.w * 1.1)}h${f(40 * b.s)}V${f(b.yb)}Z`} fill={col} />
              </g>
            );
          })}
          <path d={`M0,900L${vx - 260},560H${vx + 260}L1600,900Z`} fill={c.a('#4a463c', 0.1)} />
          <path d={`M${vx - 40},900L${vx - 20},560M${vx + 40},900L${vx + 20},560`} stroke={c.a('#6b3a2c', 0.1)} strokeWidth="30" opacity="0.4" />
          <path d={pews} fill={c.a('#4a3a2c', 0.05)} />
          <path d="M1000,700l140,60l-10,30l-140,-50Z" fill={c.a('#4a3a2c', 0.05)} />
          <path d="M300,0L600,900H900L520,0Z" fill={c.url('shaft')} opacity={L.night ? 0.15 : 0.7} />
          <path d={foliage(r, 120, 200, 120, 200, 16, 30) + foliage(r, 1500, 260, 110, 200, 14, 28)} fill={c.a('#3f4a33', 0.1)} />
          <path d={rubble(r, 100, 1500, 720, 900, 46, 30)} fill={c.a(stone, 0.1)} />
          <Figure x={980} y={700} s={1.2} color={P.ink} coat hood />
        </g>
      );
    },
  },
} satisfies Partial<Record<SceneName, SceneDef>>;
