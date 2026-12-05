/** Cinematic illustrations: intro, game over, chapter cards, animated menu background. Original procedural SVG. */
import { useId, useMemo, type ReactNode } from 'react';
import { P, cloudBand, dots, f, grass, hashStr, mulberry, ridge, rubble, skyline, windowGrid, type Look } from './primitives';
import { City, DeadTree, Figure, Fire, Illustration, Lantern, SceneDefs, Smoke, makeCtx, type Ctx } from './layers';
import { tune } from './endings';
import { Street } from './scenes/urban';

const SUNSET = tune('cloudy', false, { skyTop: '#232a30', skyMid: '#6a4a3a', skyLow: '#c9763c', haze: '#8a5a3e', light: 0.7, litWindows: 0.08 });

export function IntroArt({ className }: { className?: string }) {
  return <Illustration seed="intro" look={SUNSET} horizon={620} className={className} fx="none" draw={(c) => (
    <g>
      <circle cx="1050" cy="600" r="420" fill={c.url('gw')} opacity="0.55" />
      <City c={c} base={640} depth={0.8} minH={80} maxH={300} minW={40} maxW={90} />
      <Smoke c={c} x={420} y={560} h={420} w={60} opacity={0.45} />
      <Smoke c={c} x={1250} y={600} h={300} w={40} opacity={0.35} />
      <City c={c} base={720} depth={0.45} minH={100} maxH={320} minW={70} maxW={160} damage={0.45} />
      <path d="M1290,330L1310,190L1330,330M1296,280h28" stroke={c.a(P.char1, 0.6)} strokeWidth="3" fill="none" /><circle cx="1310" cy="186" r="5" fill={P.red} />
      <path d="M0,0H1600V900H0ZM180,70V720H1420V70Z" fill="#141513" fillRule="evenodd" />
      <path d="M180,70h1240v650h-1240ZM196,86v618h1208v-618Z" fill="#1d1c18" fillRule="evenodd" />
      <rect x="786" y="80" width="28" height="630" fill="#1d1c18" /><rect x="190" y="390" width="1220" height="20" fill="#1d1c18" />
      <path d="M240,120L740,370M740,120L240,370" stroke={P.paper} strokeWidth="14" opacity="0.35" />
      <path d="M900,150l90,80l-60,50l150,80M990,230l80,-70M930,280l-50,90" stroke="#efe6d0" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M1230,420l100,120l-140,40Z" fill="#0f0f0d" opacity="0.7" />
      <path d="M150,720h1300l40,40H110Z" fill="#2c2924" /><rect x="100" y="760" width="1400" height="140" fill="#161512" />
      <Figure x={560} y={760} s={3.4} color="#0b0b0a" hood />
      <path d="M1100,720v-40h30v40ZM1150,720v-70h50v70Z" fill="#26231e" />
      <text x="1170" y="700" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="14" fill={P.paper} opacity="0.5">30</text>
      <circle cx="1115" cy="664" r="70" fill={c.url('gw')} /><path d="M1115,680c-6,-8 0,-16 0,-20c4,6 6,12 0,20Z" fill={P.flame} />
    </g>
  )} />;
}

const DREAD = tune('storm', true, { skyTop: '#050505', skyMid: '#1a0f0e', skyLow: '#4a1c16', haze: '#2a1614', light: 0.35 });
export function GameOverArt({ className }: { className?: string }) {
  return <Illustration seed="gameover" look={DREAD} horizon={600} className={className} draw={(c) => (
    <g>
      <circle cx="800" cy="640" r="520" fill={c.url('gr')} opacity="0.35" />
      <City c={c} base={640} depth={0.6} minH={100} maxH={380} minW={50} maxW={120} damage={0.6} windows={false} />
      <Smoke c={c} x={600} y={600} h={500} w={70} opacity={0.25} />
      <path d={ridge(c.r, -20, 1640, 700, 20, 120)} fill="#0b0a09" />
      <path d={rubble(c.r, 0, 1600, 720, 900, 70, 40)} fill="#1a1714" />
      <path d="M740,840c-10,-80 20,-140 90,-150c70,0 100,60 90,150Z" fill="#2a2a22" />
      <path d="M770,760h120v40h-120ZM800,700c0,-20 60,-20 60,0" stroke="#141310" strokeWidth="6" fill="#33342b" />
      <path d="M960,850l40,-50h50l20,30l-30,24Z" fill="#191917" />
      <path d="M990,806h44v-26h-44Z" fill="#1d1d1a" stroke="#3a3a33" strokeWidth="3" />
      <path d="M1008,780v-10M1016,780v-14" stroke="#4a4a40" strokeWidth="2" opacity="0.6" />
      <path d="M1012,770c-4,-10 2,-20 8,-30" stroke="#5a5650" strokeWidth="3" opacity="0.4" fill="none" />
      <DeadTree c={c} x={240} y={760} h={520} color="#0c0b0a" />
      <path d="M260,360l14,8l14,-8M320,300l12,6l12,-6M1300,260l14,8l14,-8" stroke="#0c0b0a" strokeWidth="3" fill="none" />
    </g>
  )} />;
}

const CHAPTERS: { look: Look; horizon: number; draw: (c: Ctx) => ReactNode }[] = [
  { // 1 The First Days — leaving home at dawn
    look: tune('clear', false, { skyTop: '#2c3640', skyMid: '#7a6a5e', skyLow: '#d89a5a', haze: '#9a8068' }), horizon: 528,
    draw: (c) => <g><circle cx="820" cy="500" r="380" fill={c.url('gw')} opacity="0.7" /><Street c={c} vp={820} hz={500} />
      <path d="M820,560L1300,900H1100Z" fill="#000" opacity="0.25" /><Figure x={820} y={700} s={2} color={P.ink} pack walk /><path d="M820,700L1100,900H980Z" fill="#000" opacity="0.3" /></g>,
  },
  { // 2 Search for resources — climbing rubble toward a looted market
    look: tune('cloudy', false, { light: 0.9 }), horizon: 560,
    draw: (c) => <g>
      <City c={c} base={580} depth={0.75} minH={120} maxH={360} minW={60} maxW={140} damage={0.5} />
      <path d="M900,580V340H1500V580Z" fill={c.a('#4a4a40', 0.35)} /><path d="M920,400h560v20h-560Z" fill={c.a(P.copper, 0.35)} opacity="0.6" />
      <path d="M960,580v-120h120v120ZM1120,580v-120h120v120ZM1280,580v-120h120v120Z" fill={c.a(P.char1, 0.35)} />
      <path d="M-20,900L300,700L520,640L760,700L1000,620L1300,760L1640,700V900Z" fill={c.a('#3c3a32', 0.1)} />
      <path d={rubble(c.r, 0, 1600, 640, 900, 90, 46)} fill={c.a('#5a564a', 0.05)} />
      <path d="M520,640l40,-120M540,580l60,10M760,700l90,-100l30,10" stroke={c.a(P.rust, 0.05)} strokeWidth="10" fill="none" />
      <Figure x={560} y={652} s={1.8} color={P.ink} pack hood walk />
      <path d="M620,560h40v30h-40Z" fill={c.a(P.copper, 0)} /><path d="M700,700l40,-20h30l-10,30Z" fill={c.a(P.bone, 0)} />
    </g>,
  },
  { // 3 Trust and betrayal — two figures, a hand offered, the other hidden
    look: tune('cloudy', true, {}), horizon: 600,
    draw: (c) => <g>
      <City c={c} base={620} depth={0.7} minH={80} maxH={260} />
      <path d="M0,620H1600V900H0Z" fill="#121311" />
      <Fire c={c} x={800} y={760} s={1.1} />
      <Figure x={560} y={800} s={3} color="#0b0b0a" coat />
      <Figure x={1040} y={800} s={3} color="#0b0b0a" hood flip />
      <path d="M610,600L740,610L746,624L612,624Z" fill="#0b0b0a" /><path d="M740,606l14,-4l6,10l-12,8Z" fill="#0b0b0a" />
      <path d="M1080,600l30,90l-12,4l-30,-88Z" fill="#0b0b0a" /><path d="M1096,690l8,24" stroke="#9aa3a3" strokeWidth="3" />
      <path d="M560,800L200,900H420ZM1040,800L1400,900H1180Z" fill="#000" opacity="0.4" />
    </g>,
  },
  { // 4 The city closes in — towering, leaning streets under storm
    look: tune('storm', false, {}), horizon: 540,
    draw: (c) => <g>
      <path d="M-200,0L560,0L700,560L-200,900Z" fill={c.a('#26282a', 0.1)} />
      <path d="M1800,0L1040,0L900,560L1800,900Z" fill={c.a('#2a2826', 0.1)} />
      <path d={windowGrid(c.r, [{ x: 40, w: 420, top: 40, base: 700 }, { x: 1140, w: 420, top: 40, base: 700 }], { cw: 36, ch: 52, ww: 16, wh: 26, lit: 0.05 }).dark} fill="#121414" transform="skewY(0)" />
      <path d="M0,900L700,560H900L1600,900Z" fill={c.a(P.water, 0.2)} />
      <path d="M200,900L760,580M1400,900L840,580" stroke="#9aa3a3" strokeWidth="2" opacity="0.2" />
      <Figure x={800} y={640} s={1} color={P.ink} hood />
      <path d="M800,640l-8,10h16Z" fill="#000" opacity="0.4" />
    </g>,
  },
  { // 5 The final choice — a fork: harbour or the hill
    look: tune('cloudy', false, { skyTop: '#2c3438', skyMid: '#6a6a60', skyLow: '#c99a62', haze: '#8a7a64' }), horizon: 560,
    draw: (c) => <g>
      <circle cx="400" cy="560" r="300" fill={c.url('gw')} opacity="0.5" />
      <path d="M0,560H700V620H0Z" fill={c.a(P.sea, 0.7)} />
      <path d="M200,560v-30h140v-14h40v44Z M460,560v-20h90v20Z" fill={c.a(P.char2, 0.8)} />
      <path d="M800,600Q1100,330 1400,380Q1560,410 1640,480V620H800Z" fill={c.a(P.moss, 0.6)} />
      <path d="M1300,390L1320,200L1340,390" stroke={c.a(P.char1, 0.5)} strokeWidth="4" fill="none" /><circle cx="1320" cy="196" r="6" fill={P.red} />
      <path d="M0,600Q800,580 1600,610V900H0Z" fill={c.a('#4a4a3c', 0.2)} />
      <path d="M700,900Q780,760 800,700Q720,640 420,600L380,604Q640,660 740,720Q720,800 600,900Z" fill={c.a('#7a7060', 0.15)} />
      <path d="M800,700Q900,640 1200,600L1240,604Q980,660 880,740Q900,820 1000,900H900Z" fill={c.a('#7a7060', 0.15)} />
      <path d="M790,760V600M770,620h80l10,10l-10,10h-80ZM730,660h60l-10,10l10,10h-60Z" fill={c.a('#5a4632', 0.1)} stroke={c.a('#5a4632', 0.1)} strokeWidth="6" />
      <path d={grass(c.r, 0, 1600, 640, 900, 160, 40)} stroke={c.a(P.olive, 0.05)} strokeWidth="2.5" fill="none" />
      <Figure x={820} y={880} s={2.6} color={P.ink} pack coat />
    </g>,
  },
];

export function ChapterArt({ chapter, className }: { chapter: number; className?: string }) {
  const i = Math.min(5, Math.max(1, Math.round(chapter || 1))) - 1;
  const ch = CHAPTERS[i];
  return <Illustration seed={`chapter-${i + 1}`} look={ch.look} horizon={ch.horizon} draw={ch.draw} className={className} />;
}

// ---------------------------------------------------------------- animated menu background

const MENU_CSS = `
.slm-smoke{animation:slm-drift 38s ease-in-out infinite alternate}
.slm-smoke2{animation:slm-drift 52s ease-in-out infinite alternate-reverse}
.slm-cloud{animation:slm-cloud 120s linear infinite alternate}
.slm-win{animation:slm-flicker 7s steps(1,end) infinite}
.slm-win.b{animation-duration:11s;animation-delay:-3s}
.slm-win.c{animation-duration:17s;animation-delay:-8s}
.slm-beacon{animation:slm-beacon 3.2s ease-in-out infinite}
.slm-ember{animation:slm-rise 9s linear infinite}
@keyframes slm-drift{from{transform:translate(0,0)}to{transform:translate(90px,-30px)}}
@keyframes slm-cloud{from{transform:translateX(-60px)}to{transform:translateX(60px)}}
@keyframes slm-flicker{0%{opacity:.9}40%{opacity:.55}42%{opacity:.85}70%{opacity:.4}72%{opacity:.9}}
@keyframes slm-beacon{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes slm-rise{from{transform:translateY(0);opacity:.8}to{transform:translateY(-220px);opacity:0}}
@media (prefers-reduced-motion: reduce){.slm-smoke,.slm-smoke2,.slm-cloud,.slm-win,.slm-beacon,.slm-ember{animation:none!important}}
.reduced-motion .slm-smoke,.reduced-motion .slm-smoke2,.reduced-motion .slm-cloud,.reduced-motion .slm-win,.reduced-motion .slm-beacon,.reduced-motion .slm-ember{animation:none!important}
`;

export function MenuBackground({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return useMemo(() => {
    const L = tune('cloudy', true, { skyTop: '#07090b', skyMid: '#151a1c', skyLow: '#3a2a20', haze: '#22201c', litWindows: 0 });
    const c = makeCtx(L, mulberry(hashStr('menu')), `m${uid}`);
    const r = mulberry(99);
    const far = skyline(r, { x0: -60, x1: 1660, base: 640, minH: 120, maxH: 380, minW: 40, maxW: 100, damage: 0.3 });
    const near = skyline(r, { x0: -60, x1: 1660, base: 760, minH: 140, maxH: 420, minW: 80, maxW: 170, damage: 0.45 });
    const wf = windowGrid(r, far.blds, { cw: 12, ch: 18, ww: 5, wh: 8, lit: 0.05 });
    const wn = windowGrid(r, near.blds, { cw: 18, ch: 26, ww: 8, wh: 12, lit: 0 });
    // three independently flickering lit-window groups
    const lit = ['', '', ''];
    near.blds.forEach((b, i) => { if (i % 2) lit[i % 3] += `M${f(b.x + b.w * 0.4)},${f(b.top + 60 + (i % 5) * 30)}h9v13h-9z`; });
    return (
      <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <style>{MENU_CSS}</style>
        <SceneDefs c={c} />
        <rect width="1600" height="900" fill={c.url('sky')} />
        <path d={dots(r, 0, 1600, 0, 420, 90)} stroke="#c9ccc0" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        <g className="slm-cloud"><path d={cloudBand(r, -200, 1000, 120, 60, 160)} fill="#1a1f22" opacity="0.7" /><path d={cloudBand(r, 500, 1800, 230, 50, 140)} fill="#22282a" opacity="0.55" /><path d={cloudBand(r, -200, 1800, 330, 40, 200)} fill="#2a2a26" opacity="0.4" /></g>
        <circle cx="900" cy="700" r="700" fill={c.url('gw')} opacity="0.35" />
        <path d={ridge(r, 1000, 1660, 560, 40, 160)} fill="#141a1a" />
        <path d="M1380,480L1396,300L1412,480M1386,420h20M1390,370h12" stroke="#0e1212" strokeWidth="4" fill="none" />
        <circle className="slm-beacon" cx="1396" cy="296" r="5" fill={P.red} />
        <circle className="slm-beacon" cx="1396" cy="296" r="30" fill={c.url('gr')} />
        <path d={far.d} fill="#1a1d1d" /><path d={wf.dark} fill="#121414" /><path d={wf.lit} fill={P.amber} opacity="0.6" />
        <g className="slm-smoke"><Smoke c={c} x={420} y={640} h={460} w={70} opacity={0.22} /></g>
        <g className="slm-smoke2"><Smoke c={c} x={1100} y={660} h={360} w={50} opacity={0.18} /></g>
        <path d={near.d} fill="#0f1110" /><path d={wn.dark} fill="#161918" />
        {lit.map((d, i) => <path key={i} className={`slm-win ${['', 'b', 'c'][i]}`} d={d} fill={P.amber} opacity="0.9" />)}
        <path d="M0,760H1600V900H0Z" fill="#0b0c0b" />
        <path d={rubble(r, 0, 1600, 770, 900, 30, 30)} fill="#141513" />
        <Fire c={c} x={240} y={850} s={0.6} />
        <g className="slm-ember"><path d={dots(r, 200, 290, 700, 800, 10)} stroke={P.flame} strokeWidth="3" strokeLinecap="round" /></g>
        <Lantern c={c} x={1320} y={820} s={0.9} />
        <rect width="1600" height="900" fill={c.url('vig')} />
        <rect width="1600" height="900" filter={c.url('grain')} opacity="0.06" />
      </svg>
    );
  }, [className, uid]);
}
