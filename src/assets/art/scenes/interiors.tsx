/** Interior scenes. Original procedural SVG. */
import { P, crack, dots, f, facadeWindows, foliage, mix, rr, room, rubble } from '../primitives';
import { City, Figure, Lantern, ViewPort, type Ctx } from '../layers';
import type { SceneDef } from './types';
import type { SceneName } from '../../../game/world/scenes';

const shaft = (c: Ctx, d: string, o = 1) => <path d={d} fill={c.url('shaft')} opacity={c.L.night ? 0.2 * o : o} />;
type Room = ReturnType<typeof room>;
const shell = (c: Ctx, R: Room, w: { ceil: string; back: string; left: string; right: string; floor: string }) => (
  <g>
    <path d={R.ceil} fill={c.d(w.ceil, 0.1)} /><path d={R.back} fill={c.d(w.back)} />
    <path d={R.left} fill={c.d(w.left, 0.05)} /><path d={R.right} fill={c.d(w.right, 0.08)} />
    <path d={R.floor} fill={c.d(w.floor)} />
  </g>
);
/** Shelf unit seen from the aisle, with product boxes in perspective. */
function ShelfRun({ c, xn, xf, tn, bn, tf, bf, rows, cols, fill, color }: { c: Ctx; xn: number; xf: number; tn: number; bn: number; tf: number; bf: number; rows: number; cols: number; fill: number; color: string }) {
  const items = facadeWindows(c.r, { xn, xf, ytn: tn, ybn: bn, ytf: tf, ybf: bf, cols, rows, lit: 0.35, skip: 1 - fill });
  let boards = '';
  for (let j = 0; j <= rows; j++) {
    const v = j / rows + 0.2 / rows;
    boards += `M${xn},${f(tn + (bn - tn) * v)}L${xf},${f(tf + (bf - tf) * v)}`;
  }
  return (
    <g>
      <path d={`M${xn},${tn}L${xf},${tf}V${bf}L${xn},${bn}Z`} fill={c.d(color, 0.1)} />
      <path d={items.dark} fill={c.d(P.paper, 0.15)} /><path d={items.lit} fill={c.d(P.copper, 0.15)} />
      <path d={boards} stroke={c.d(mix(color, '#9a9a90', 0.3))} strokeWidth="5" />
    </g>
  );
}

export const INTERIORS = {
  grocery_interior: {
    sky: false, fx: [{ x: 700, y: 360, w: 200, h: 200 }],
    draw: (c) => {
      const R = room({ x: 600, y: 300, w: 400, h: 260 });
      const { r, L } = c;
      return (
        <g>
          {shell(c, R, { ceil: '#3e3f39', back: '#5a5b52', left: '#4a4b43', right: '#4a4b43', floor: '#6b6a5f' })}
          <path d={R.floorLines(12) + R.floorRows(9)} stroke={c.d('#4e4d45')} strokeWidth="2" />
          <path d={Array.from({ length: 8 }, (_, i) => { const t = Math.pow((i + 1) / 9, 0.6); return `M${f(600 * (1 - t))},${f(300 * (1 - t))}H${f(1000 + 600 * t)}`; }).join('') + 'M800,300L800,0M700,300L400,0M900,300L1200,0'} stroke={c.d('#2e2f2a')} strokeWidth="3" />
          <ViewPort c={c} id="door" d="M700,360h200v200h-200Z"><City c={c} base={560} depth={0.6} minH={40} maxH={150} x0={680} x1={920} minW={30} maxW={60} /></ViewPort>
          <path d="M700,360h200v200h-200ZM800,360v200" stroke={c.d(P.char1)} strokeWidth="8" fill="none" />
          {shaft(c, 'M700,560H900L1150,900H520Z', 0.8)}
          <text x="800" y="335" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="34" letterSpacing="10" fill={c.d('#8a7a52')} opacity="0.7">FRESHWAY</text>
          <ShelfRun c={c} xn={0} xf={560} tn={120} bn={860} tf={330} bf={560} rows={5} cols={10} fill={0.22} color="#3c3e38" />
          <ShelfRun c={c} xn={1600} xf={1040} tn={120} bn={860} tf={330} bf={560} rows={5} cols={10} fill={0.18} color="#3c3e38" />
          <path d="M520,560L560,555V330L520,322ZM1080,560L1040,555V330L1080,322Z" fill={c.d('#2b2c27')} />
          {/* broken hanging lights */}
          <path d="M420,90L620,60M500,0V78M1060,40L1240,140M1100,0V58M1200,0V118" stroke={c.d(P.char1)} strokeWidth="3" />
          <path d="M420,90L620,60" stroke={c.d('#b8b8a8')} strokeWidth="10" strokeLinecap="round" />
          <path d="M1060,40L1240,140" stroke={c.d('#b8b8a8')} strokeWidth="10" strokeLinecap="round" />
          {/* toppled cart */}
          <g transform="translate(980,800) rotate(14)" stroke={c.d('#8d9089')} strokeWidth="4" fill="none">
            <path d="M0,0h240l-20,-110h-230ZM20,-110v110M60,-110v110M100,-110v110M140,-110v110M180,-110v110M220,-110v110M-6,-70h236M-2,-36h238" />
            <circle cx="30" cy="30" r="12" /><circle cx="210" cy="30" r="12" />
          </g>
          <path d={rubble(r, 300, 1300, 640, 900, 34, 22)} fill={c.d(P.paper, 0.2)} />
          <path d={rubble(r, 400, 1200, 700, 900, 18, 18)} fill={c.d(P.olive2, 0.2)} />
          <Figure x={760} y={540} s={0.85} color={c.d(P.ink)} pack />
          {L.night && <Lantern c={c} x={300} y={700} s={1.2} />}
        </g>
      );
    },
  },

  pharmacy_interior: {
    sky: false, fx: [{ x: 60, y: 160, w: 240, h: 360 }],
    draw: (c) => {
      const { r, L } = c;
      const box = (col: string, n: number) => {
        let d = '';
        for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) {
          if ((i * 7 + j * 3 + n) % 4) continue;
          const x = 420 + i * 58, y = 190 + j * 92, h = 34 + ((i + j) % 3) * 8;
          d += `M${x + 4},${y + 72 - h}h${40 + (i % 2) * 8}v${h}h${-(40 + (i % 2) * 8)}z`;
        }
        return <path d={d} fill={c.d(col, 0.08)} />;
      };
      return (
        <g>
          <rect width="1600" height="900" fill={c.d('#4b5046')} />
          <path d={Array.from({ length: 30 }, (_, i) => `M${i * 56},0V900`).join('')} stroke={c.d('#454a40')} strokeWidth="18" opacity="0.5" />
          <ViewPort c={c} id="w" d="M60,160h240v360h-240Z"><City c={c} base={560} depth={0.5} minH={80} maxH={300} x0={40} x1={320} minW={40} maxW={80} /></ViewPort>
          <path d="M50,150h260v380h-260ZM60,160v360h240v-360ZM180,160v360M60,340h240" fill={c.d(P.char1)} fillRule="evenodd" stroke={c.d(P.char1)} strokeWidth="6" />
          {shaft(c, 'M60,160L300,160L760,900H180Z', 0.6)}
          <rect x="400" y="160" width="960" height="400" fill={c.d('#3b3428')} />
          {box(P.bone, 0)}{box(P.olive2, 1)}{box(P.copper, 2)}{box('#8a9a9a', 3)}
          <path d={[0, 1, 2, 3, 4].map((j) => `M400,${262 + j * 92}H1360`).join('')} stroke={c.d('#2a231b')} strokeWidth="8" />
          <path d="M1410,200h50v40h40v50h-40v40h-50v-40h-40v-50h40Z" fill={c.d('#4f7a4a', 0.15)} stroke={c.d(P.char1)} strokeWidth="4" />
          <path d="M1408,230v-90M1460,230v-90" stroke={c.d(P.char1)} strokeWidth="2" />
          {/* counter */}
          <path d="M0,600H1600V900H0Z" fill={c.d('#3a2c20')} />
          <path d="M0,590H1600V620H0Z" fill={c.d('#5a4632')} />
          <path d="M120,650h500v200h-500ZM700,650h500v200h-500Z" fill={c.d('#2a3330')} stroke={c.d('#5a4632')} strokeWidth="8" />
          <path d="M140,670l120,160M720,670l90,140" stroke="#dfe6e6" strokeWidth="2" opacity="0.15" />
          <path d={[0, 1, 2, 3, 4, 5, 6].map((i) => `M${160 + i * 60},820v-${20 + (i % 3) * 14}h34v${20 + (i % 3) * 14}z`).join('')} fill={c.d(P.paper, 0.2)} />
          {/* scales, mortar, ledger */}
          <path d="M980,590v-120M920,470h120M920,470l-20,50h40ZM1040,470l-20,50h40Z" stroke={c.d(P.copper)} strokeWidth="4" fill="none" />
          <path d="M890,520q30,20 60,0ZM1010,520q30,20 60,0ZM940,590h80l-20,-14h-40Z" fill={c.d(P.copper)} />
          <path d="M1160,590q0,-60 60,-60q60,0 60,60Z" fill={c.d('#7d776a')} /><path d="M1240,540l40,-70" stroke={c.d('#7d776a')} strokeWidth="10" strokeLinecap="round" />
          <path d="M520,592l170,-6l10,-20l-170,6Z" fill={c.d(P.bone, 0.05)} /><path d="M610,566l-4,24" stroke={c.d(P.char1)} strokeWidth="2" />
          <Lantern c={c} x={420} y={568} s={1.6} glow={L.night ? 1.6 : 1} />
          <path d={dots(r, 60, 760, 160, 880, 30)} stroke="#efe6cc" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
        </g>
      );
    },
  },

  school_hall: {
    sky: false, fx: [{ x: 300, y: 270, w: 1000, h: 90 }],
    draw: (c) => {
      const R = room({ x: 300, y: 250, w: 1000, h: 380 });
      const { r } = c;
      const cots = [0.55, 0.32, 0.1].map((t, k) => {
        const p = R.at(t);
        let d = '', b = '';
        for (let i = 0; i < 4; i++) {
          const w = (p.xr - p.xl) / 4.6, x = p.xl + (p.xr - p.xl) * (0.06 + i * 0.235), h = 26 * p.s * 2.4;
          d += `M${f(x)},${f(p.y - h)}h${f(w)}l${f(-w * 0.08)},${f(h * 0.5)}h${f(-w * 0.84)}z`;
          b += `M${f(x + w * 0.1)},${f(p.y - h - 4)}h${f(w * 0.5)}v${f(h * 0.45)}h${f(-w * 0.5)}z`;
        }
        return <g key={k}><path d={d} fill={c.d('#57604a', 0.1)} /><path d={b} fill={c.d(k % 2 ? P.rust : '#6f6a58', 0.1)} /></g>;
      });
      return (
        <g>
          {shell(c, R, { ceil: '#33352f', back: '#6a675a', left: '#5a584c', right: '#5f5d50', floor: '#7a5a3a' })}
          <path d={R.floorLines(30)} stroke={c.d('#5f4429')} strokeWidth="2" opacity="0.7" />
          <path d="M300,630L-200,900M1300,630L1800,900" stroke={c.d('#c9b48a')} strokeWidth="4" opacity="0.4" />
          <ellipse cx="800" cy="720" rx="260" ry="50" fill="none" stroke={c.d('#c9b48a')} strokeWidth="4" opacity="0.4" />
          <ViewPort c={c} id="hw" d={Array.from({ length: 8 }, (_, i) => `M${320 + i * 122},275h100v80h-100Z`).join('')} />
          {shaft(c, 'M320,355H1300L1500,900H200Z', 0.5)}
          <path d="M700,380h200v120h-200Z" fill={c.d('#d8d2c0')} /><path d="M760,430h80v50h-80Z" fill="none" stroke={c.d(P.red, 0.2)} strokeWidth="4" />
          <ellipse cx="800" cy="510" rx="34" ry="8" fill="none" stroke={c.d(P.copper)} strokeWidth="4" />
          <path d="M772,512l10,40M800,518v40M828,512l-10,40" stroke={c.d('#cfcfc4')} strokeWidth="1.5" />
          <path d="M60,200V760M120,215V730M180,230V700M60,260L180,280M60,330L180,345M60,400L180,410M60,470L180,475M60,540L180,540M60,610L180,605" stroke={c.d('#6b5236')} strokeWidth="6" />
          {cots}
          <path d={rubble(r, 200, 1400, 760, 900, 20, 26)} fill={c.d('#4a4a3e', 0.1)} />
          <path d="M1320,840q20,-60 80,-60q60,0 70,60Z M1200,860q10,-40 50,-40q50,0 50,40Z" fill={c.d('#3c4a3a')} />
          <path d="M240,40l90,170M480,30l-60,180" stroke={c.d(P.char1)} strokeWidth="3" />
        </g>
      );
    },
  },

  school_classroom: {
    sky: false, fx: [{ x: 0, y: 120, w: 420, h: 560 }],
    draw: (c) => {
      const R = room({ x: 440, y: 200, w: 760, h: 420 });
      const desks: JSX.Element[] = [];
      [0.62, 0.38, 0.12].forEach((t, k) => {
        const p = R.at(t);
        for (let i = 0; i < 4; i++) {
          const w = (p.xr - p.xl) / 6.2, x = p.xl + (p.xr - p.xl) * (0.1 + i * 0.22), h = 110 * p.s * 1.6, top = p.y - h;
          desks.push(<path key={`${k}${i}`} d={`M${f(x)},${f(top)}h${f(w)}l${f(w * 0.08)},${f(h * 0.12)}h${f(-w * 1.16)}z M${f(x)},${f(top + h * 0.12)}v${f(h * 0.88)}M${f(x + w)},${f(top + h * 0.12)}v${f(h * 0.88)}`}
            fill={c.d('#6b5236')} stroke={c.d('#2a241e')} strokeWidth={f(5 * p.s * 1.6)} transform={(i + k) % 5 === 3 ? `rotate(12 ${f(x)} ${f(p.y)})` : undefined} />);
        }
      });
      return (
        <g>
          {shell(c, R, { ceil: '#3b3c35', back: '#6b6b5a', left: '#5c5d4f', right: '#626354', floor: '#5a4a3a' })}
          <path d={R.floorLines(18) + R.floorRows(10)} stroke={c.d('#46392c')} strokeWidth="2" />
          <ViewPort c={c} id="cw" d="M40,140L380,230V560L40,660ZM0,120V700" />
          <path d="M40,140L380,230V560L40,660ZM210,185V610M40,400L380,395" stroke={c.d(P.char1)} strokeWidth="10" fill="none" />
          {shaft(c, 'M380,230L380,560L1400,900H500L40,660Z', 0.55)}
          <rect x="560" y="260" width="520" height="230" fill={c.d('#2c3a31')} stroke={c.d('#6b5236')} strokeWidth="10" />
          <g stroke={c.d('#d8d6c8')} strokeWidth="3" fill="none" opacity="0.75">
            <path d="M600,420l50,-40l50,40v50h-100ZM640,470v-30h20v30" />
            <circle cx="760" cy="310" r="18" /><path d="M760,282v-10M788,310h10M732,310h-10" />
            <path d="M840,300h180M840,330h150M840,360h190" strokeDasharray="12 8" />
            <path d="M860,420v40M876,420v40M892,420v40M908,420v40M850,450l70,-20M940,420v40M956,420v40" />
          </g>
          <path d="M1080,550h160v-60h-160Z" fill={c.d('#5a4632')} />
          <circle cx="1130" cy="460" r="30" fill={c.d('#4f6a5a')} /><path d="M1130,490v14M1110,504h40" stroke={c.d(P.copper)} strokeWidth="4" />
          {desks}
          <path d="M240,880q10,-80 70,-80q50,0 60,80Z M1180,820q10,-60 60,-60q40,0 50,60Z" fill={c.d('#3b4a5a', 0.05)} />
          <path d="M260,820h90M1196,780h80" stroke={c.d(P.copper)} strokeWidth="3" />
          <path d={rubble(c.r, 500, 1300, 700, 900, 16, 20)} fill={c.d(P.bone, 0.2)} />
        </g>
      );
    },
  },

  hospital_reception: {
    sky: false, fx: [{ x: 1220, y: 220, w: 300, h: 420 }],
    draw: (c) => {
      const R = room({ x: 360, y: 220, w: 840, h: 420 });
      const { r, L } = c;
      const chairs = [0.5, 0.25].map((t, k) => {
        const p = R.at(t), w = 40 * p.s * 1.8;
        let d = '';
        for (let i = 0; i < 7; i++) {
          const x = p.xl + 60 + i * w * 1.3;
          d += `M${f(x)},${f(p.y)}v${f(-w * 1.6)}h${f(w)}v${f(w * 0.8)}h${f(w * 0.2)}v${f(w * 0.8)}z`;
        }
        return <path key={k} d={d} fill={c.d('#3f5a5a', 0.1)} />;
      });
      return (
        <g>
          {shell(c, R, { ceil: '#3e423f', back: '#6d716a', left: '#5a5f59', right: '#60655e', floor: '#4d5552' })}
          <path d={R.floorLines(14) + R.floorRows(8)} stroke={c.d('#3c4441')} strokeWidth="2" />
          <path d={Array.from({ length: 6 }, (_, i) => { const t = (i + 1) / 7; return `M${f(360 * (1 - t))},${f(220 * (1 - t))}H${f(1200 + 400 * t)}`; }).join('')} stroke={c.d('#2c302d')} strokeWidth="3" />
          <path d="M1220,230L1520,150V760L1220,640Z" fill={c.url('sky')} />
          <path d="M1220,230L1520,150V760L1220,640ZM1370,190V700" stroke={c.d(P.char1)} strokeWidth="10" fill="none" />
          {shaft(c, 'M1220,640L1520,760L900,900H600Z', 0.7)}
          {/* desk */}
          <path d="M560,640V520Q800,470 1040,520V640Z" fill={c.d('#7a7d74')} /><path d="M560,520Q800,470 1040,520V540Q800,490 560,540Z" fill={c.d('#a3a69c')} />
          <path d="M700,500h70v-46h-70ZM860,494l40,-30" stroke={c.d(P.char1)} strokeWidth="4" fill={c.d(P.char2)} />
          <path d="M560,300h300v60h-300ZM940,300h220v60h-220Z" fill={c.d('#2f3a36')} />
          <path d="M600,330h40l-12,-12M600,330l28,12M1110,330h-50l12,-12M1110,330l-12,12M690,320h120M970,320h90" stroke={c.d(P.bone)} strokeWidth="4" fill="none" />
          <path d="M770,240h30v30h30v30h-30v30h-30v-30h-30v-30h30Z" fill={c.d(P.red, 0.25)} transform="translate(0,-10) scale(1)" />
          <circle cx="1170" cy="250" r={L.night ? 70 : 40} fill={c.url('gr')} /><circle cx="1170" cy="250" r="6" fill={P.red} />
          {/* water on floor */}
          <path d="M0,760Q400,720 800,760T1600,750V900H0Z" fill={c.url('refl')} opacity="0.7" />
          <path d="M120,800h200M600,830h300M1100,790h180" stroke="#cfd6d2" strokeWidth="1.5" opacity="0.3" />
          {chairs}
          <path d="M80,700h300v20h-300ZM100,720v80M360,720v80M60,700l-20,-40h60" fill={c.d('#9a9d94')} stroke={c.d('#9a9d94')} strokeWidth="6" />
          <path d={rubble(r, 400, 1200, 680, 860, 18, 16)} fill={c.d(P.paper, 0.15)} />
        </g>
      );
    },
  },

  office_lobby: {
    sky: false, fx: [{ x: 480, y: 80, w: 640, h: 560 }],
    draw: (c) => {
      const R = room({ x: 480, y: 80, w: 640, h: 560 });
      const { r } = c;
      let grid = '', broken = '';
      for (let i = 0; i <= 8; i++) grid += `M${480 + i * 80},80V640`;
      for (let j = 0; j <= 7; j++) grid += `M480,${80 + j * 80}H1120`;
      for (let k = 0; k < 9; k++) { const x = 480 + Math.floor(r() * 8) * 80, y = 80 + Math.floor(r() * 6) * 80; broken += `M${x},${y}h80v80h-80Z`; }
      return (
        <g>
          {shell(c, R, { ceil: '#2e302c', back: '#8a8d84', left: '#53564f', right: '#585b54', floor: '#6f6c62' })}
          <ViewPort c={c} id="cw" d="M480,80h640v560h-640Z"><City c={c} base={640} depth={0.55} minH={200} maxH={480} x0={460} x1={1140} minW={70} maxW={140} /></ViewPort>
          <path d={broken} fill={c.d('#9aa4a4')} opacity="0.15" />
          <path d={grid} stroke={c.d(P.char2)} strokeWidth="6" />
          <path d={R.floorLines(10) + R.floorRows(6)} stroke={c.d('#5d5a51')} strokeWidth="3" />
          <path d="M0,760Q500,700 800,700T1600,760V900H0Z" fill={c.url('refl')} opacity="0.35" />
          {/* pillars */}
          {[[140, 60], [380, 36], [1220, 36], [1460, 60]].map(([x, w], i) => (
            <path key={i} d={`M${x - w},0h${w * 2}v900h${-w * 2}Z`} fill={c.d(i % 3 ? '#605f57' : '#4d4c45', 0.05)} />
          ))}
          <path d="M150,0V900M1450,0V900" stroke={c.d('#77766c')} strokeWidth="10" opacity="0.5" />
          {/* escalator */}
          <path d="M1260,840L1600,380V470L1290,900Z" fill={c.d('#3a3c37')} /><path d="M1260,840L1600,380" stroke={c.d('#8a8d84')} strokeWidth="10" />
          {/* desk + plants + vines */}
          <path d="M620,640v-80h360v80Z" fill={c.d('#3c3428')} /><path d="M610,560h380v-14h-380Z" fill={c.d('#7a6a52')} />
          <path d={foliage(r, 470, 640, 100, 60, 14, 30) + foliage(r, 1140, 650, 90, 60, 12, 30)} fill={c.d('#4b5e38', 0.1)} />
          <path d={Array.from({ length: 10 }, (_, i) => { const x = 500 + i * 64; return `M${x},80q${rr(r, -20, 20)},${rr(r, 60, 120)} ${rr(r, -10, 10)},${rr(r, 120, 260)}`; }).join('')} stroke={c.d('#4b5e38')} strokeWidth="6" fill="none" />
          <path d={rubble(r, 300, 1300, 680, 900, 30, 34)} fill={c.d('#7d8282', 0.1)} />
          <path d="M700,900l120,-210l20,8l-90,202Z" fill={c.d('#9aa4a4')} opacity="0.3" />
        </g>
      );
    },
  },

  library_ruin: {
    sky: false, fx: [{ x: 520, y: 0, w: 640, h: 200 }],
    draw: (c) => {
      const R = room({ x: 480, y: 220, w: 640, h: 420 });
      const { r } = c;
      return (
        <g>
          {shell(c, R, { ceil: '#3a302a', back: '#4e4236', left: '#463a30', right: '#4a3e33', floor: '#4b3c2e' })}
          <ViewPort c={c} id="hole" d="M520,0L600,90L700,60L760,170L900,120L1020,190L1100,80L1160,0Z" />
          <path d="M520,0L600,90L700,60L760,170L900,120L1020,190L1100,80L1160,0" stroke={c.d('#2a221c')} strokeWidth="14" fill="none" />
          {shaft(c, 'M600,90L1100,80L1300,900H460Z', 1)}
          <ShelfRun c={c} xn={0} xf={460} tn={20} bn={880} tf={230} bf={630} rows={7} cols={12} fill={0.55} color="#3a2c20" />
          <ShelfRun c={c} xn={1600} xf={1140} tn={20} bn={880} tf={230} bf={630} rows={7} cols={12} fill={0.5} color="#3a2c20" />
          <path d="M520,300h560v320h-560Z" fill={c.d('#3a2c20')} />
          <path d={Array.from({ length: 5 }, (_, j) => `M520,${360 + j * 60}H1080`).join('')} stroke={c.d('#2a2018')} strokeWidth="6" />
          <path d={Array.from({ length: 70 }, () => `M${f(rr(r, 525, 1070))},${f(300 + Math.floor(rr(r, 1, 6)) * 60 - 2)}v-${f(rr(r, 24, 46))}h${f(rr(r, 5, 10))}v${46}z`).join('')} fill={c.d('#6b5236')} />
          {/* tree through floor */}
          <path d="M800,900C790,780 830,700 790,560C780,520 760,460 740,420M800,640C840,560 900,520 940,440M790,560C740,500 700,470 660,450" stroke={c.d('#2c241c')} strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d={foliage(r, 800, 380, 260, 120, 22, 60)} fill={c.d('#4b6038')} />
          <path d={foliage(r, 760, 330, 160, 80, 10, 44)} fill={c.d('#6b7d48')} />
          <path d={rubble(r, 200, 1400, 700, 900, 60, 26)} fill={c.d('#6b5236', 0.05)} />
          <path d={rubble(r, 300, 1300, 760, 900, 30, 22)} fill={c.d(P.paper, 0.15)} />
          <path d="M1220,880L1340,260M1290,880L1410,260M1236,800h64M1252,720h64M1268,640h64M1284,560h64M1300,480h64M1316,400h64M1332,320h64" stroke={c.d('#5a4632')} strokeWidth="8" />
          <path d={dots(r, 500, 1200, 100, 800, 40)} stroke="#efe6cc" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    },
  },

  basement_shelter: {
    sky: false, fx: 'none',
    draw: (c) => {
      const R = room({ x: 380, y: 300, w: 840, h: 380 });
      const { r } = c;
      const warm = (col: string) => mix(c.d(col, -0.2), '#3a2a18', 0.15);
      return (
        <g>
          {shell(c, R, { ceil: '#2a2b27', back: '#4a4a40', left: '#3e3e35', right: '#434339', floor: '#33312b' })}
          <path d={Array.from({ length: 8 }, (_, j) => `M380,${330 + j * 46}H1220`).join('')} stroke={c.d('#3c3c33')} strokeWidth="3" />
          <path d="M0,60L380,320M0,110L380,335M1600,40L1220,315" stroke={c.d('#5a4a3a')} strokeWidth="16" />
          <path d="M600,300L500,0M680,300L640,0" stroke={c.d('#454a46')} strokeWidth="26" />
          {/* stair + door light */}
          <path d="M720,680V420h170v260Z" fill="#d9caa0" opacity="0.55" />
          <path d="M720,680h170l40,30h-250Z M740,640h130v12h-130ZM760,600h90v12h-90Z" fill={c.d('#2a2620')} />
          {shaft(c, 'M720,420H890L1040,800H560Z', 0.6)}
          <path d="M660,690q40,-40 110,-30q40,-30 90,0q60,-10 80,30z" fill={warm('#6b6046')} />
          {/* bunk bed */}
          <path d="M60,880V380M360,860V420M60,520H360M60,740H360" stroke={warm('#3a3028')} strokeWidth="14" />
          <path d="M70,470h280v50h-280ZM70,690h280v50h-280Z" fill={warm('#55603f')} />
          <path d="M90,470q40,-30 90,-10M90,690q40,-30 90,-10" stroke={warm(P.bone)} strokeWidth="14" strokeLinecap="round" />
          {/* crates, shelf with jars */}
          <path d="M1180,860v-140h200v140ZM1240,720v-110h170v110ZM1390,860v-120h160v120Z" fill={warm('#5a4632')} />
          <path d="M1180,790h200M1240,665h170M1390,800h160M1280,720l-40,-110M1470,860l-80,-120" stroke={warm('#3a2c20')} strokeWidth="5" />
          <path d="M1260,420h300M1260,520h300" stroke={warm('#3a2c20')} strokeWidth="10" />
          <path d={[0, 1, 2, 3, 4, 5].map((i) => `M${1280 + i * 46},415v-${30 + (i % 2) * 10}h30v${30 + (i % 2) * 10}zM${1284 + i * 46},515v-34h26v34z`).join('')} fill={warm(P.copper)} opacity="0.85" />
          <rect x="460" y="360" width="160" height="110" fill={warm(P.paper)} transform="rotate(-3 540 415)" />
          <path d="M480,390h110M480,420l40,30l60,-20" stroke={warm(P.red)} strokeWidth="3" fill="none" />
          <path d={rubble(r, 400, 1200, 760, 900, 10, 16)} fill={warm('#4a4a3e')} />
          <Lantern c={c} x={1300} y={596} s={1.6} glow={2.2} />
          <Figure x={980} y={860} s={1.6} color={c.d(P.ink)} hood flip />
        </g>
      );
    },
  },

  workshop_interior: {
    sky: false, fx: [{ x: 820, y: 360, w: 520, h: 300 }],
    draw: (c) => {
      const R = room({ x: 260, y: 200, w: 1080, h: 460 });
      const { r } = c;
      const tools = 'M330,300h14v90h-14ZM322,300h30v16h-30Z M400,290l10,0l4,110h-18Z M380,290h50v14h-50Z M470,300a22,22 0 1,1 0.1,0M466,320h8v80h-8Z M520,290h80v40l-20,10h-60ZM540,340h14v60h-14Z M640,300l50,100l-10,6l-50,-100Z';
      return (
        <g>
          {shell(c, R, { ceil: '#2c2d29', back: '#4e4f46', left: '#43443c', right: '#474840', floor: '#3c3b34' })}
          <path d={R.floorLines(10)} stroke={c.d('#2f2e29')} strokeWidth="3" />
          <ViewPort c={c} id="door" d="M820,360h520v300h-520Z"><City c={c} base={660} depth={0.55} minH={80} maxH={220} x0={800} x1={1360} minW={60} maxW={140} /></ViewPort>
          <path d="M820,200h520v160h-520Z" fill={c.d('#5a5b52')} />
          <path d={Array.from({ length: 8 }, (_, i) => `M820,${220 + i * 20}H1340`).join('')} stroke={c.d('#3a3b35')} strokeWidth="4" />
          {shaft(c, 'M820,660H1340L1560,900H640Z', 0.8)}
          <rect x="300" y="270" width="420" height="160" fill={c.d('#5a4632')} />
          <path d={tools} fill={c.d(P.char1)} />
          <path d="M260,560h560v30h-560ZM280,590v260M800,590v260" stroke={c.d('#2a231b')} strokeWidth="12" fill={c.d('#5a4632')} />
          <path d="M320,560v-40h70v40ZM340,520v-24h30v24ZM430,560l20,-30h160l20,30" fill={c.d('#6e706a')} />
          {/* chain hoist + engine */}
          <path d="M600,0V150M560,150h80" stroke={c.d(P.char1)} strokeWidth="8" />
          <path d={Array.from({ length: 10 }, (_, i) => `M600,${160 + i * 22}a6,10 0 1,0 0.1,0`).join('')} stroke={c.d('#77786f')} strokeWidth="3" fill="none" />
          <path d="M520,390h170v-30h40v40h20v110h-40v20h-170l-30,-30v-90Z" fill={c.d('#3c403e')} />
          <path d="M540,410h130v20h-130ZM540,450h130v20h-130Z" fill={c.d('#555a57')} />
          <path d="M1400,900v-170h120v170ZM1400,770h120M1400,840h120" fill={c.d('#3f4a3c')} stroke={c.d(P.char1)} strokeWidth="5" />
          <path d="M1000,200L1000,330M960,330h80l-14,30h-52Z" stroke={c.d(P.char1)} strokeWidth="4" fill={c.d(P.char1)} />
          <circle cx="1000" cy="370" r="220" fill={c.url('gw')} opacity={c.L.night ? 0.8 : 0.25} />
          <path d={dots(r, 480, 620, 520, 560, 16)} stroke={P.flame} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <Figure x={1180} y={760} s={1.7} color={c.d(P.ink)} coat />
          <path d={crack(r, 300, 450, 200, 0.4)} stroke={c.d(P.char1)} strokeWidth="2" fill="none" />
        </g>
      );
    },
  },

  radio_room: {
    sky: false, fx: [{ x: 1140, y: 100, w: 340, h: 260 }],
    force: (w) => ({ weather: w, night: true }),
    draw: (c) => {
      const { r } = c;
      const dials = Array.from({ length: 12 }, (_, i) => `M${f(260 + (i % 6) * 90)},${f(420 + Math.floor(i / 6) * 70)}m-16,0a16,16 0 1,0 32,0a16,16 0 1,0 -32,0`).join('');
      return (
        <g>
          <rect width="1600" height="900" fill={c.d('#33362f', -0.25)} />
          <ViewPort c={c} id="w" d="M1140,100h340v260h-340Z">
            <path d="M1140,360Q1300,250 1480,300V360Z" fill={c.a(P.moss, 0.5)} />
            <path d="M1360,300L1380,140L1400,300M1366,240h28M1372,200h16" stroke={c.a(P.char1, 0.3)} strokeWidth="3" fill="none" />
            <circle cx="1380" cy="136" r="5" fill={P.red} /><circle cx="1380" cy="136" r="24" fill={c.url('gr')} />
          </ViewPort>
          <path d="M1130,90h360v280h-360ZM1140,100v260h340v-260ZM1310,100v260" fill={c.d(P.char1)} fillRule="evenodd" stroke={c.d(P.char1)} strokeWidth="8" />
          {/* pinned map + string */}
          <rect x="760" y="110" width="300" height="200" fill={c.d(P.paper, -0.2)} transform="rotate(2 910 210)" />
          <path d="M780,160q60,40 120,0t120,30M800,260l60,-40l80,30l70,-50" stroke={c.d('#6b5a3a', -0.2)} strokeWidth="3" fill="none" />
          <path d="M820,200L960,170L1000,260" stroke={P.red} strokeWidth="2" fill="none" opacity="0.8" />
          <circle cx="820" cy="200" r="5" fill={P.red} /><circle cx="960" cy="170" r="5" fill={P.red} /><circle cx="1000" cy="260" r="5" fill={P.red} />
          {/* equipment racks */}
          <rect x="200" y="140" width="520" height="560" fill={c.d('#23261f', -0.2)} />
          <path d="M200,370h520M200,560h520" stroke={c.d(P.char1)} strokeWidth="6" />
          <rect x="230" y="170" width="200" height="170" fill={c.d('#2f332b', -0.2)} />
          <rect x="250" y="190" width="160" height="90" fill="#3d3220" />
          <path d="M250,250q40,-60 80,-10t80,-30" stroke={P.amber} strokeWidth="2.5" fill="none" opacity="0.9" />
          <path d="M260,300h140" stroke={P.amber} strokeWidth="6" strokeDasharray="10 6" opacity="0.6" />
          <rect x="460" y="180" width="230" height="60" fill="#4a3a20" /><path d="M470,210h210" stroke={P.flame} strokeWidth="2" /><path d="M560,190v40" stroke={P.red} strokeWidth="3" />
          <rect x="460" y="260" width="230" height="80" fill={c.d('#2f332b', -0.2)} />
          <path d={dials} fill={c.d('#3c3f38', -0.2)} stroke={c.d('#8a8d84', -0.2)} strokeWidth="3" />
          <path d={Array.from({ length: 12 }, (_, i) => `M${260 + (i % 6) * 90},${420 + Math.floor(i / 6) * 70}l${f(rr(r, -12, 12))},-12`).join('')} stroke={P.bone} strokeWidth="3" />
          <circle cx="250" cy="600" r="7" fill={P.amber} /><circle cx="290" cy="600" r="7" fill={P.red} opacity="0.8" /><circle cx="330" cy="600" r="7" fill={c.d(P.grey)} />
          {/* desk */}
          <path d="M0,700H1600V900H0Z" fill={c.d('#3a2c20', -0.2)} /><path d="M0,690H1600V712H0Z" fill={c.d('#5a4632', -0.2)} />
          <path d="M820,690v-30q0,-40 50,-40h80q50,0 50,40v30Z" fill={c.d('#2c2f29', -0.2)} />
          <path d="M760,690a110,90 0 0,1 220,-60" stroke={c.d(P.char1, -0.2)} strokeWidth="14" fill="none" />
          <path d="M1160,690V560L1120,520M1080,500l60,-10l10,60" stroke={c.d('#77786f', -0.2)} strokeWidth="8" fill="none" />
          <ellipse cx="1130" cy="510" rx="34" ry="22" fill={c.d('#2c2f29', -0.2)} />
          <path d="M1260,690l20,-120l60,-30M1330,520l60,30l-30,30z" stroke={c.d(P.char1, -0.2)} strokeWidth="10" fill={c.d(P.char1, -0.2)} />
          <circle cx="1350" cy="600" r="260" fill={c.url('gw')} />
          <path d="M100,700q80,60 300,40t340,60M400,720q120,-10 200,80" stroke={c.d(P.char1)} strokeWidth="6" fill="none" />
          <path d="M520,690l160,-6l4,-14l-160,6Z M560,680l120,-30l6,10l-120,30Z" fill={c.d(P.bone, -0.1)} />
        </g>
      );
    },
  },
} satisfies Partial<Record<SceneName, SceneDef>>;
