/** Urban exterior & home scenes. Original procedural SVG. */
import {
  P, cloudBand, crack, dots, f, facadeWindows, foliage, gables, grass, mix, mulberry, ri, room, rr, rubble, streaks,
} from '../primitives';
import { Car, City, DeadTree, Figure, Fire, Lantern, Smoke, StreetLamp, ViewPort, type Ctx } from '../layers';
import type { SceneDef } from './types';
import type { SceneName } from '../../../game/world/scenes';

/** Perspective street: two facades converging on a vanishing point, road, sidewalks, far city. */
export function Street({ c, vp = 800, hz = 500, wallL = P.brick, wallR = P.char3, gap = 110, farCity = true }:
  { c: Ctx; vp?: number; hz?: number; wallL?: string; wallR?: string; gap?: number; farCity?: boolean }) {
  const { r, L } = c;
  const xfL = vp - gap, xfR = vp + gap, bN = 790, bF = hz + 28;
  const side = (sgn: 1 | -1, wall: string) => {
    const x0 = sgn > 0 ? 0 : 1600, xf = sgn > 0 ? xfL : xfR;
    const X = (u: number) => x0 + (xf - x0) * (1 - Math.pow(1 - u, 1.8));
    const top = (x: number) => -60 + ((hz - 130) + 60) * ((x - x0) / (xf - x0));
    let d = `M${x0},${bN}`, alt = '';
    const cuts = [0, 0.28, 0.5, 0.68, 0.82, 0.92, 1];
    for (let i = 0; i < cuts.length - 1; i++) {
      const xa = X(cuts[i]), xb = X(cuts[i + 1]), dy = -rr(r, 0, 90) * (1 - cuts[i]);
      d += `L${f(xa)},${f(top(xa) + dy)}L${f(xb)},${f(top(xb) + dy)}`;
      if (i % 2) alt += `M${f(xa)},${f(top(xa) + dy)}L${f(xb)},${f(top(xb) + dy)}L${f(xb)},${f(bF + (bN - bF) * (1 - (xb - x0) / (xf - x0)))}L${f(xa)},${f(bF + (bN - bF) * (1 - (xa - x0) / (xf - x0)))}Z`;
    }
    d += `L${f(xf)},${bF}Z`;
    const w = facadeWindows(r, { xn: x0, xf, ytn: 40, ybn: bN - 150, ytf: hz - 110, ybf: bF - 24, cols: 9, rows: 6, lit: L.litWindows * 1.5 });
    const shop = `M${x0},${bN - 130}L${xf},${bF - 16}V${bF}L${x0},${bN}Z`;
    const col = c.a(wall, 0.1);
    return (
      <g>
        <path d={d} fill={col} />
        <path d={alt} fill={mix(col, '#000000', 0.18)} />
        <path d={w.dark} fill={mix(col, L.night ? '#000000' : L.skyLow, L.night ? 0.5 : 0.25)} />
        {w.lit && <path d={w.lit} fill={P.amber} opacity={L.night ? 0.9 : 0.4} />}
        <path d={shop} fill={mix(col, '#000000', 0.45)} />
      </g>
    );
  };
  return (
    <g>
      {farCity && <City c={c} base={bF} depth={0.75} minH={60} maxH={240} x0={xfL - 60} x1={xfR + 60} minW={30} maxW={70} />}
      <path d={`M0,${bN}L${xfL},${bF}L${xfL + 18},${bF + 4}L180,900H0Z M1600,${bN}L${xfR},${bF}L${xfR - 18},${bF + 4}L1420,900H1600Z`} fill={c.a(P.concrete, 0.15)} />
      <path d={`M${xfL + 18},${bF + 4}H${xfR - 18}L1420,900H180Z`} fill={c.a(P.char3, 0.1)} />
      <path d={`M${vp},${bF + 8}L${vp - 6},${bF + 40}M${vp - 10},${bF + 80}L${vp - 22},${bF + 170}M${vp - 30},${bF + 240}L${vp - 52},${bF + 380}`} stroke={c.a(P.bone, 0.2)} strokeWidth="5" opacity="0.4" />
      {side(1, wallL)}
      {side(-1, wallR)}
    </g>
  );
}

const shaft = (c: Ctx, d: string, o = 1) => <path d={d} fill={c.url('shaft')} opacity={c.L.night ? 0.25 * o : o} />;

export const URBAN = {
  apartment_damaged: {
    sky: false, fx: [{ x: 480, y: 250, w: 270, h: 260 }],
    draw: (c) => {
      const R = room({ x: 420, y: 190, w: 760, h: 470 });
      const { r } = c;
      return (
        <g>
          <path d={R.ceil} fill={c.d('#34332d')} /><path d={R.back} fill={c.d('#57554a')} />
          <path d={R.left} fill={c.d('#45443b', 0.1)} /><path d={R.right} fill={c.d('#4d4b41')} />
          <path d={R.floor} fill={c.d('#3b2f25')} />
          <path d={R.floorLines(16)} stroke={c.d('#221a14')} strokeWidth="2" />
          <path d={Array.from({ length: 24 }, (_, i) => `M${430 + i * 32},200V650`).join('')} stroke={c.d('#4a483e')} strokeWidth="6" opacity="0.6" />
          <ViewPort c={c} id="win" d="M480,250h270v260h-270Z">
            <City c={c} base={520} depth={0.75} minH={60} maxH={200} x0={420} x1={800} minW={30} maxW={60} />
            <Smoke c={c} x={600} y={470} h={200} w={30} />
          </ViewPort>
          <path d="M470,240h290v280h-290ZM480,250v260h270v-260ZM612,250v260M480,380h270" fill={c.d('#2a2622')} fillRule="evenodd" stroke={c.d('#2a2622')} strokeWidth="10" />
          <path d="M480,250l60,0l-40,70ZM750,510l-70,0l50,-60ZM612,380l60,-60l20,40Z" fill={c.d('#9aa6a6')} opacity="0.35" />
          {/* ceiling hole and light */}
          <path d="M980,0L1010,50L1090,40L1120,110L1210,90L1280,140L1330,60L1340,0Z" fill={c.url('sky')} />
          {shaft(c, 'M990,40L1330,60L1420,880L940,880Z', 0.9)}
          <path d="M1060,60l-20,180M1150,100l10,140M1240,110l-30,120" stroke={c.d(P.char1)} strokeWidth="3" fill="none" />
          <path d="M960,170L1300,30L1312,48L980,190Z" fill={c.d('#3a2e24')} />
          <path d={rubble(r, 930, 1400, 760, 880, 50, 36)} fill={c.d('#6a665a')} />
          <path d={rubble(r, 960, 1380, 790, 890, 30, 26)} fill={c.d('#4a463d')} />
          <path d={crack(r, 860, 200, 260, 1.9) + crack(r, 430, 560, 200, -0.6)} stroke={c.d(P.char1)} strokeWidth="2.5" fill="none" />
          {/* sofa, tilted frame, overturned chair, table */}
          <path d="M820,660v-80q0,-20 20,-20h260q20,0 20,20v80Z" fill={c.d('#4a3a2c', 0.15)} />
          <path d="M800,660v-50h40v50ZM1100,660v-50h40v50Z" fill={c.d('#3a2c22', 0.15)} />
          <g transform="rotate(-8 950 360)"><rect x="900" y="320" width="110" height="80" fill={c.d('#2b241e')} /><rect x="910" y="330" width="90" height="60" fill={c.d('#6b7358')} /></g>
          <path d="M210,860l40,-140l20,6l-30,120h120l10,-60h20l-12,74Z" fill={c.d(P.char1)} />
          <path d="M560,760h260l-20,18h-220ZM580,778v90M800,778v90" stroke={c.d(P.char1)} strokeWidth="10" fill={c.d(P.char2)} />
          <path d="M600,750h40v10h-40ZM690,740l30,10l-10,12l-30,-8Z" fill={c.d(P.paper)} />
          <path d={dots(r, 960, 1380, 120, 760, 40)} stroke="#e9dfc4" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
          {c.L.night && <Lantern c={c} x={700} y={736} s={1.3} />}
        </g>
      );
    },
  },

  apartment_window: {
    fx: [{ x: 260, y: 90, w: 1080, h: 610 }], horizon: 640,
    draw: (c) => {
      const { r, L } = c;
      const wall = c.d('#3d3c34', 0.1);
      return (
        <g>
          <path d={`M0,640${foliage(r, 1300, 620, 160, 40, 6, 50)}`} fill={c.a(P.olive, 0.8)} />
          <City c={c} base={650} depth={0.8} minH={80} maxH={280} minW={40} maxW={90} />
          <Smoke c={c} x={560} y={560} h={360} w={50} opacity={0.4} />
          <Smoke c={c} x={1080} y={600} h={240} w={36} opacity={0.3} />
          <City c={c} base={720} depth={0.45} minH={60} maxH={220} minW={70} maxW={150} damage={0.4} />
          <path d="M0,0H1600V900H0ZM260,90V700H1340V90Z" fill={wall} fillRule="evenodd" />
          <path d="M260,90h1080v610h-1080ZM280,110v570h1040v-570Z" fill={c.d('#2a2722')} fillRule="evenodd" />
          <rect x="788" y="100" width="24" height="590" fill={c.d('#2a2722')} /><rect x="270" y="380" width="1060" height="18" fill={c.d('#2a2722')} />
          <g stroke={c.d(P.paper)} strokeWidth="16" opacity="0.55" strokeLinecap="round"><path d="M320,140L740,350M740,140L320,350M860,420L1280,650M1280,420L860,650" /></g>
          <path d="M860,140l90,70l-40,40l120,60M950,210l60,-60" stroke="#dfe6e6" strokeWidth="1.5" fill="none" opacity="0.4" />
          <path d="M300,700h1000l40,40H260Z" fill={c.d('#57524a')} /><rect x="250" y="740" width="1100" height="20" fill={c.d('#2c2924')} />
          {/* curtain */}
          <path d="M150,60h230c-30,120 10,240 -20,380c-20,120 30,220 0,320l-40,40c10,-150 -60,-260 -40,-420c-60,140 -70,260 -130,420Z" fill={c.d('#4a3428', 0.15)} />
          <path d="M230,80c-20,160 10,300 -40,520M310,80c-30,180 20,320 -10,540" stroke={c.d('#2c2019', 0.15)} strokeWidth="8" fill="none" />
          <path d="M140,50h1320" stroke={c.d(P.char1)} strokeWidth="10" />
          {/* sill props: jar plant, radio, candle */}
          <path d="M1030,700v-60h60v60Z" fill={c.d('#6b7358', 0.1)} opacity="0.8" />
          <path d={foliage(r, 1060, 610, 40, 30, 8, 16)} fill={c.d('#4f6a3a')} />
          <path d="M440,700v-56h120v56ZM450,652h60v20h-60ZM540,644v-40" stroke={c.d(P.char1)} strokeWidth="3" fill={c.d(P.char2)} />
          <circle cx="530" cy="672" r="10" fill={c.d(P.copper)} />
          <rect x="680" y="664" width="18" height="36" fill={c.d(P.bone)} />
          {L.night ? <g><circle cx="689" cy="650" r="130" fill={c.url('gw')} /><path d="M689,664c-6,-10 0,-18 0,-22c4,6 6,12 0,22Z" fill={P.flame} /></g> : null}
        </g>
      );
    },
  },

  street_residential: {
    horizon: 528,
    draw: (c) => {
      const { r, L } = c;
      return (
        <g>
          <Street c={c} vp={820} hz={500} />
          <Smoke c={c} x={860} y={480} h={300} w={40} />
          <path d={grass(r, 0, 300, 800, 900, 90, 40) + grass(r, 1350, 1600, 800, 900, 90, 40)} stroke={c.a(P.olive, 0.05)} strokeWidth="3" fill="none" />
          <Car x={560} y={640} s={1.3} color={c.a('#3c3a34', 0.2)} wreck tilt={-3} />
          <Car x={1080} y={610} s={0.9} flip color={c.a('#4b3a2e', 0.3)} />
          <Car x={340} y={790} s={2.4} color={c.a('#2e3330', 0.05)} wreck tilt={4} />
          <StreetLamp c={c} x={1240} y={720} h={330} color={c.a(P.char1, 0.05)} />
          <StreetLamp c={c} x={1000} y={590} h={150} color={c.a(P.char1, 0.25)} />
          <DeadTree c={c} x={150} y={830} h={460} color={c.a(P.char1, 0.02)} />
          <path d="M60,420Q380,520 760,470M1590,360Q1250,500 880,470" stroke={c.a(P.char1, 0.1)} strokeWidth="2" fill="none" />
          <path d={rubble(r, 200, 1400, 740, 900, 40, 18)} fill={c.a('#4a4a42', 0.05)} />
          <path d="M1440,860l60,-50l22,6l-40,60M1450,830h90" stroke={c.a(P.char1, 0)} strokeWidth="6" fill="none" />
          <circle cx="1460" cy="860" r="28" fill="none" stroke={c.a(P.char1, 0)} strokeWidth="6" />
          <circle cx="1540" cy="860" r="28" fill="none" stroke={c.a(P.char1, 0)} strokeWidth="6" />
          <Figure x={860} y={640} s={0.75} color={c.a(P.ink, 0.3)} pack coat walk />
          {L.night && <Lantern c={c} x={1300} y={520} s={0.9} />}
        </g>
      );
    },
  },

  rooftop_view: {
    horizon: 520,
    draw: (c) => {
      const { r, L } = c;
      return (
        <g>
          <path d="M900,560L1600,520V600H900Z" fill={c.a(P.sea, 0.85)} />
          <path d="M1000,520Q1180,300 1360,330Q1500,350 1640,450V600H1000Z" fill={c.a(P.moss, 0.85)} />
          <path d="M1290,330L1310,150L1330,330ZM1300,240h20M1296,280h28M1310,150V120" stroke={c.a(P.char1, 0.7)} strokeWidth="3" fill="none" />
          <circle cx="1310" cy="118" r="5" fill={P.red} />
          <circle cx="1310" cy="118" r="26" fill={c.url('gr')} />
          <City c={c} base={560} depth={0.85} minH={30} maxH={160} minW={30} maxW={70} />
          <path d="M1060,640Q1240,560 1600,600V660Q1300,610 1060,700Z" fill={c.a('#6f7d7a', 0.5)} opacity="0.8" />
          <path d="M1120,650l60,-14M1300,620l80,-6" stroke={L.night ? '#9aa3a3' : '#e8e2cc'} strokeWidth="2" opacity="0.5" />
          <City c={c} base={680} depth={0.5} minH={60} maxH={240} minW={60} maxW={130} x1={1080} damage={0.35} />
          <path d="M1440,560v-110l60,-40h10v150ZM1500,470h70M1540,470v90" stroke={c.a(P.char1, 0.6)} strokeWidth="4" fill={c.a(P.char1, 0.6)} />
          <Smoke c={c} x={520} y={600} h={360} w={50} opacity={0.4} />
          {/* rooftop foreground */}
          <path d="M0,700H1600V900H0Z" fill={c.a(P.char2, 0.02)} />
          <path d="M0,690H1600V720H0Z" fill={c.a('#4b4c44', 0.02)} />
          <path d="M120,700V470h160V700M110,470l90,-40l90,40Z M140,700l-20,0l20,-60ZM260,700l20,0l-20,-60Z" fill={c.a(P.char1, 0)} />
          <path d="M150,500h100M150,540h100M150,580h100" stroke={c.a(P.rust, 0.1)} strokeWidth="3" />
          <path d="M1380,690l-40,-120M1340,570a70,70 0 0,1 120,-40Z" stroke={c.a(P.char1, 0)} strokeWidth="5" fill={c.a('#585a52', 0)} />
          {[420, 520, 620].map((x) => <g key={x}><path d={`M${x},820v-60h70v60Z`} fill={c.a('#4e3a2c', 0)} />
            <path d={foliage(r, x + 35, 750, 40, 18, 6, 18)} fill={c.a('#4f6a3a', 0)} /></g>)}
          <path d="M700,760l300,-40M760,752v-30M860,740v-30M960,726v-30" stroke={c.a(P.char1, 0)} strokeWidth="2" fill="none" />
          <path d="M780,722l40,4l-6,30l-38,-4ZM880,710l44,2l-4,34l-42,-2Z" fill={c.a('#6b7358', 0)} />
          <Figure x={1060} y={700} s={1.15} color={P.ink} hood pack />
          {L.night && <Lantern c={c} x={980} y={692} s={1} />}
          <path d={rubble(r, 0, 1600, 760, 900, 26, 14)} fill={c.a('#3a3b35', 0)} />
        </g>
      );
    },
  },

  flooded_street: {
    horizon: 520,
    draw: (c) => {
      const { r, L } = c;
      const seed = ri(r, 1, 1e9);
      const street = (k: Ctx) => <Street c={k} vp={780} hz={480} wallL="#4a4238" wallR="#3a3f3a" />;
      return (
        <g>
          {street({ ...c, r: mulberry(seed) })}
          <rect x="0" y="560" width="1600" height="340" fill={c.a(P.water, 0.25)} />
          <clipPath id={c.u('wl')}><rect x="0" y="560" width="1600" height="340" /></clipPath>
          <g clipPath={c.url('wl')}><g transform="matrix(1,0,0,-0.55,0,868)" opacity="0.32">{street({ ...c, r: mulberry(seed) })}</g></g>
          <rect x="0" y="560" width="1600" height="340" fill={c.url('refl')} opacity="0.4" />
          <path d={streaks(r, 60, 120, 0, 1600, 340).replace(/M([\d.-]+),([\d.-]+)l0,([\d.-]+)/g, (_m, x, y, l) => `M${x},${f(560 + Number(y))}h${l}`)} stroke={L.night ? '#7d8a8a' : '#d6d6c6'} strokeWidth="2" opacity="0.25" />
          <path d="M380,700q40,-50 140,-48q90,2 120,48Z" fill={c.a('#3a2e26', 0.1)} />
          <path d="M412,690l30,-30h80l30,30Z" fill={c.a('#7a8a8a', 0.2)} opacity="0.5" />
          <path d="M1060,760V430M1020,440h80v40h-80Z" stroke={c.a(P.char1, 0.05)} strokeWidth="8" fill={c.a('#2f4a3e', 0.05)} />
          <path d="M1180,610l120,10l-10,12l-110,-8Z M300,800l90,-6l4,10l-90,8Z M900,660l40,0l-4,8h-36Z" fill={c.a('#4a3a2a', 0.1)} />
          <path d="M840,640q60,18 140,0l-14,16q-56,10 -112,0Z" fill={c.a('#4b3a2c', 0.2)} />
          <Figure x={910} y={642} s={0.6} color={c.a(P.ink, 0.25)} hood />
          <path d="M935,600l40,70" stroke={c.a(P.char1, 0.25)} strokeWidth="3" />
          <path d="M0,620H1600" stroke={c.a('#9ca4a0', 0.3)} strokeWidth="1" opacity="0.4" />
          <path d="M0,860H1600M0,860v-40M200,860v-40M400,860v-40M1200,860v-40M1400,860v-40M1600,860v-40M0,824H460M1180,824H1600" stroke={c.a(P.char1, 0)} strokeWidth="7" />
        </g>
      );
    },
  },

  storm_sky: {
    horizon: 690, boltX: 1040,
    force: (w, night) => ({ weather: w === 'rain' || w === 'heavyRain' || w === 'storm' ? w : 'storm', night }),
    draw: (c) => {
      const { r } = c;
      return (
        <g>
          <path d={'M0,0H1600V140H0Z' + cloudBand(r, -200, 1800, 120, 170, 220)} fill={c.a('#0e1114', 0.3)} opacity="0.85" />
          <path d={cloudBand(r, 150, 1500, 330, 80, 160)} fill={c.a('#1c2124', 0.4)} opacity="0.75" />
          <path d="M200,400L120,700H420L380,400ZM1180,380L1120,700H1420L1400,380Z" fill={c.a('#3a4446', 0.4)} opacity="0.35" />
          <City c={c} base={700} depth={0.85} minH={20} maxH={90} minW={20} maxW={50} windows={false} />
          <path d="M0,900V720Q300,690 700,730Q1100,770 1600,700V900Z" fill={c.a(P.char2, 0.05)} />
          {[300, 760, 1240].map((x, i) => {
            const s = 1 - i * 0.28, y = 735 - i * 8;
            return <path key={x} d={`M${x - 40 * s},${y}L${x},${y - 300 * s}L${x + 40 * s},${y}M${x - 70 * s},${y - 240 * s}H${x + 70 * s}M${x - 50 * s},${y - 200 * s}H${x + 50 * s}M${x - 30 * s},${y - 120 * s}L${x + 30 * s},${y - 60 * s}M${x + 30 * s},${y - 120 * s}L${x - 30 * s},${y - 60 * s}`} stroke={c.a(P.char1, 0.15 + i * 0.2)} strokeWidth={4 * s} fill="none" />;
          })}
          <path d="M-20,480Q130,520 300,450Q530,510 760,465Q1000,500 1240,465Q1450,500 1620,470" stroke={c.a(P.char1, 0.3)} strokeWidth="2" fill="none" />
          <path d={grass(r, 0, 1600, 730, 900, 180, 40)} stroke={c.a(P.olive, 0.05)} strokeWidth="2.5" fill="none" />
          <Figure x={1380} y={712} s={1.4} color={P.ink} hood coat />
        </g>
      );
    },
  },

  fog_street: {
    horizon: 560,
    force: (w, night) => ({ weather: w === 'clear' || w === 'cloudy' ? 'fog' : w, night }),
    draw: (c) => {
      const { r, L } = c;
      const layer = (k: number) => {
        const y = 560 + k * 70, depth = 0.85 - k * 0.22;
        return (
          <g key={k}>
            <path d={gables(r, -40 + k * 30, 1640, y, 120 + k * 40, 200 + k * 60)} fill={c.a(k % 2 ? '#3d3a33' : P.char3, depth)} />
            <rect x="0" y={y - 200} width="1600" height="260" fill={c.url('fog')} opacity={0.55 - k * 0.12} />
          </g>
        );
      };
      return (
        <g>
          {[0, 1, 2].map(layer)}
          <path d="M0,900L640,640H960L1600,900Z" fill={c.a('#3f413b', 0.3)} />
          <path d={Array.from({ length: 9 }, (_, i) => { const t = Math.pow(i / 8, 1.6); return `M${f(640 - 640 * t)},${f(640 + 260 * t)}H${f(960 + 640 * t)}`; }).join('')} stroke={c.a(P.char2, 0.3)} strokeWidth="2" opacity="0.6" />
          {[0, 1, 2, 3].map((i) => {
            const t = 1 - i * 0.28, x = 800 + 640 * t - 60, y = 640 + 260 * t;
            return <StreetLamp key={i} c={c} x={x} y={y} h={360 * t} lit={L.night} color={c.a(P.char1, 0.6 - t * 0.6)} />;
          })}
          {[0, 1, 2].map((i) => { const t = 1 - i * 0.32; return <StreetLamp key={`l${i}`} c={c} x={800 - 640 * t + 60} y={640 + 260 * t} h={340 * t} lit={L.night} color={c.a(P.char1, 0.6 - t * 0.6)} />; })}
          <Figure x={830} y={690} s={0.9} color={c.a(P.ink, 0.6)} coat />
          <Figure x={700} y={668} s={0.6} color={c.a(P.ink, 0.75)} />
          <rect x="0" y="560" width="1600" height="340" fill={c.url('fog')} opacity="0.4" />
        </g>
      );
    },
  },

  cold_night: {
    horizon: 560,
    force: (w) => ({ weather: w === 'clear' || w === 'cloudy' ? 'cold' : w, night: true }),
    draw: (c) => {
      const { r } = c;
      const snow = c.a('#c9d3d8', 0.25);
      return (
        <g>
          <City c={c} base={600} depth={0.7} minH={80} maxH={300} minW={50} maxW={120} />
          <path d={gables(r, -20, 1640, 680, 140, 220)} fill={c.a(P.char3, 0.35)} />
          <path d="M0,680H1600V900H0Z" fill={snow} />
          <path d="M0,760Q400,740 800,770T1600,760" stroke={c.a('#e2eaee', 0.3)} strokeWidth="30" opacity="0.25" fill="none" />
          <path d="M60,680v-26h300v26ZM1160,680v-26h330v26Z" fill={c.a('#d9e1e4', 0.3)} />
          <path d={Array.from({ length: 14 }, (_, i) => `M${70 + i * 21},680l4,${ri(r, 14, 34)}l4,-${10}`).join('')} fill={c.a('#d9e1e4', 0.3)} />
          <Car x={1300} y={760} s={2} color={c.a('#2c3338', 0.15)} wreck />
          <path d="M1190,676q110,-26 220,-2" stroke={snow} strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M760,800h80l-6,-90h-68Z" fill={c.a(P.rust, 0.1)} />
          <path d="M766,730h72M764,760h76" stroke={c.a(P.char1, 0.1)} strokeWidth="3" />
          <Fire c={c} x={800} y={716} s={0.8} />
          <Figure x={690} y={810} s={1.5} color={P.ink} hood coat />
          <Figure x={930} y={815} s={1.55} color={P.ink} coat pack flip />
          <Figure x={860} y={760} s={1.0} color={c.a(P.ink, 0.15)} hood flip />
          <path d="M690,812l-120,40h90ZM930,816l140,40h-100Z" fill="#000000" opacity="0.3" />
          <path d={dots(r, 0, 1600, 680, 900, 60)} stroke="#e8eef0" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    },
  },

  rain_alley: {
    horizon: 520,
    draw: (c) => {
      const { r, L } = c;
      const wl = c.a('#3a3631', 0.1), wr = c.a('#30332f', 0.1);
      return (
        <g>
          <City c={c} base={560} depth={0.7} minH={120} maxH={320} x0={620} x1={980} minW={40} maxW={80} />
          <path d="M0,0H700V600L0,900Z" fill={wl} />
          <path d="M1600,0H900V600L1600,900Z" fill={wr} />
          <path d="M0,900L700,600H900L1600,900Z" fill={c.a('#262824', 0.05)} />
          <path d={Array.from({ length: 10 }, (_, i) => { const y = 60 + i * 80; return `M0,${y}L700,${f(60 + i * 54)}`; }).join('')} stroke={mix(wl, '#000000', 0.25)} strokeWidth="3" />
          <path d="M120,0V860M150,0V846M600,40V630" stroke={c.a(P.steel, 0.1)} strokeWidth="10" />
          {/* fire escape on right wall */}
          <path d={[0, 1, 2, 3].map((i) => { const y = 120 + i * 140; return `M1040,${y + 20}L1400,${y - 20}M1040,${y + 40}L1400,${y + 10}M1080,${y + 36}L1340,${y - 120}`; }).join('')} stroke={c.a(P.char1, 0.05)} strokeWidth="5" />
          <path d="M1180,0V860M1420,0V880" stroke={c.a(P.char1, 0.05)} strokeWidth="4" />
          {/* dumpster */}
          <path d="M140,820l20,-140h300l-10,110Z" fill={c.a('#2f3d33', 0.05)} />
          <path d="M150,680l-20,-30h340l-10,30Z" fill={c.a('#26332a', 0.05)} />
          <path d="M1060,620h120v150h-120Z" fill={c.a('#4a3a2c', 0.15)} />
          <path d="M1070,640h100M1070,700h100" stroke={c.a(P.char1, 0.15)} strokeWidth="4" />
          {/* puddles */}
          <ellipse cx="700" cy="820" rx="240" ry="32" fill={c.url('refl')} />
          <ellipse cx="960" cy="700" rx="140" ry="16" fill={c.url('refl')} />
          <ellipse cx="460" cy="740" rx="90" ry="12" fill={c.url('refl')} />
          <path d={streaks(r, 30, 70, 0, 700, 700)} stroke="#b9c3c5" strokeWidth="1.5" opacity="0.25" />
          {/* bare bulb */}
          <path d="M800,0V250" stroke={c.a(P.char1, 0.2)} strokeWidth="2" />
          <circle cx="800" cy="260" r={L.night ? 240 : 140} fill={c.url('gw')} opacity={L.night ? 0.9 : 0.5} />
          <circle cx="800" cy="262" r="9" fill={P.flame} />
          <ellipse cx="800" cy="650" rx="120" ry="12" fill={P.amber} opacity="0.18" />
          <Figure x={780} y={640} s={0.5} color={c.a(P.ink, 0.35)} hood coat />
        </g>
      );
    },
  },

  alley_encounter: {
    horizon: 500,
    draw: (c) => {
      const { r } = c;
      const wl = c.a('#2f2c28', 0.05), wr = c.a('#353833', 0.05);
      return (
        <g>
          <path d="M0,0H560V560L0,900Z" fill={wl} />
          <path d="M1600,0H780V560L1600,900Z" fill={wr} />
          <path d="M0,900L560,560H780L1600,900Z" fill={c.a('#22231f', 0.02)} />
          <path d="M560,0H780V560H560Z" fill={c.a(P.char1, 0.3)} />
          <ellipse cx="670" cy="470" rx="260" ry="200" fill={c.url('gc')} />
          <circle cx="672" cy="430" r="11" fill="#f2efe2" />
          <Figure x={670} y={562} s={1.35} color="#08090a" coat hood />
          <path d="M645,562L520,900H860L700,562Z" fill="#000000" opacity="0.45" />
          <path d="M560,450V400L0,250M560,420L0,330M780,400L1600,220M780,430L1600,320" stroke={c.a(P.char1, 0.05)} strokeWidth="3" fill="none" />
          {/* chain-link fence on the right, part open */}
          <path d={Array.from({ length: 18 }, (_, i) => `M${900 + i * 30},${380 - i * 8}l60,${360 + i * 12}M${960 + i * 30},${380 - i * 8}l-60,${360 + i * 12}`).join('')} stroke={c.a('#6a6f6a', 0.1)} strokeWidth="1.5" opacity="0.6" />
          <path d="M900,380L1440,236M900,740L1440,950" stroke={c.a('#6a6f6a', 0.1)} strokeWidth="5" />
          <path d="M180,300l140,140M320,300l-140,140M300,560h120l-24,-20M420,560l-24,20" stroke={P.red} strokeWidth="10" opacity="0.55" strokeLinecap="round" fill="none" />
          <path d={rubble(r, 100, 1500, 700, 900, 34, 22)} fill={c.a('#3c3b34', 0)} />
          <path d="M160,880q30,-90 100,-100q60,10 60,100Z" fill={c.a('#26302a', 0)} />
          <path d={Array.from({ length: 6 }, (_, i) => `M${1240 + i * 8},${600 + i * 60}h${180 - i * 10}`).join('')} stroke={c.a('#4a3a2c', 0.05)} strokeWidth="14" />
        </g>
      );
    },
  },
} satisfies Partial<Record<SceneName, SceneDef>>;
