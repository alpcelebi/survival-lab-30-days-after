/** Character portraits: stylised graphic-novel busts, 400x500. Original procedural SVG. */
import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../../game/models/types';
import { P, mix } from './primitives';

interface BustOpts {
  skin: string; hair: string; coat: string; light?: 'left' | 'right';
  hairBack?: string; hairFront?: string; coatPath?: string; age?: number; under?: ReactNode; over?: ReactNode; mouth?: string;
}
const FACE = 'M142,190C142,118 258,118 258,190C258,252 232,292 200,294C168,292 142,252 142,190Z';
const SHADE_R = 'M200,116C242,120 258,150 258,190C258,252 232,292 200,294C222,262 228,220 220,180C214,150 208,130 200,116Z';
const SHADE_L = 'M200,116C158,120 142,150 142,190C142,252 168,292 200,294C178,262 172,220 180,180C186,150 192,130 200,116Z';
const SHOULDERS = 'M40,500C44,404 108,350 172,332H228C292,350 356,404 360,500Z';

/** One stylised bust. */
function Bust(o: BustOpts) {
  const shade = mix(o.skin, '#1a1410', 0.45);
  const light = o.light ?? 'left';
  return (
    <g>
      {o.hairBack && <path d={o.hairBack} fill={o.hair} />}
      <path d={o.coatPath ?? SHOULDERS} fill={o.coat} />
      <path d="M176,270L172,340H228L224,270Z" fill={shade} />
      {o.under}
      <ellipse cx="142" cy="204" rx="10" ry="18" fill={o.skin} /><ellipse cx="258" cy="204" rx="10" ry="18" fill={shade} />
      <path d={FACE} fill={o.skin} />
      <path d={light === 'left' ? SHADE_R : SHADE_L} fill={shade} opacity="0.75" />
      <path d="M164,197q13,-9 26,0q-13,6 -26,0ZM210,197q13,-9 26,0q-13,6 -26,0Z" fill="#141210" />
      <path d="M160,180q16,-10 32,-2M208,178q16,-8 32,2" stroke={mix(o.hair, '#000000', 0.2)} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M201,204l-7,30h12" stroke={shade} strokeWidth="3" fill="none" strokeLinejoin="round" />
      <path d={o.mouth ?? 'M186,256q14,5 28,0'} stroke={mix(shade, '#000000', 0.3)} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {(o.age ?? 0) > 0 && <path d="M156,214q8,8 20,6M224,220q12,2 20,-6M176,268q24,10 48,0" stroke={shade} strokeWidth="2" fill="none" opacity={o.age} />}
      {o.hairFront && <path d={o.hairFront} fill={o.hair} />}
      {o.over}
    </g>
  );
}

function Shell({ id, bg, accent, children, className }: { id: string; bg: string; accent: string; children: ReactNode; className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg className={className} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-portrait={id}>
      <defs>
        <radialGradient id={`${u}bg`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor={mix(bg, '#ffffff', 0.12)} /><stop offset="0.6" stopColor={bg} /><stop offset="1" stopColor={P.char0} />
        </radialGradient>
        <linearGradient id={`${u}rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={accent} stopOpacity="0.45" /><stop offset="0.35" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <filter id={`${u}g`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" /><feColorMatrix type="saturate" values="0" /></filter>
        <radialGradient id={`${u}v`} cx="0.5" cy="0.45" r="0.7"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${u}bg)`} />
      {children}
      <rect width="400" height="500" fill={`url(#${u}rim)`} />
      <rect width="400" height="500" fill={`url(#${u}v)`} />
      <rect width="400" height="500" filter={`url(#${u}g)`} opacity="0.07" />
    </svg>
  );
}

const SK = { a: '#c9a07c', b: '#a87a58', c: '#8a5e40', d: '#e0bc98', e: '#b88a66' };

const DEFS: Record<CharacterId, { bg: string; accent: string; art: ReactNode }> = {
  nadia: {
    bg: '#2f3f3d', accent: P.amber,
    art: <Bust skin={SK.b} hair="#8f8c84" coat="#4a5240" age={0.7}
      hairBack="M136,200C120,110 170,96 210,98C262,100 284,150 262,214L258,180C250,140 220,128 200,130C170,132 146,150 142,190Z"
      hairFront="M146,170C150,120 196,104 230,118C250,128 260,150 258,176C236,146 200,138 170,150C158,156 150,164 146,170ZM196,96a26,22 0 1,0 52,0a26,22 0 1,0 -52,0Z"
      under={<g><path d="M40,500C44,430 70,392 110,370L130,500ZM360,500C356,430 330,392 290,370L270,500Z" fill="#3b4234" />
        <path d="M70,440L330,440L336,462L64,462Z" fill={P.amber} opacity="0.75" /><path d="M70,446H330" stroke="#e8e2cc" strokeWidth="3" opacity="0.6" /></g>}
      over={<g><path d="M168,330C150,380 170,420 200,420C230,420 250,380 232,330" stroke={P.copper} strokeWidth="6" fill="none" />
        <circle cx="200" cy="424" r="14" fill={mix(P.copper, '#000', 0.2)} stroke={P.amber} strokeWidth="3" />
        <path d="M290,400h40v40h-40ZM302,404v32M294,420h32" stroke="#e8e2cc" strokeWidth="4" fill={P.red} opacity="0.85" /></g>} />,
  },
  teo: {
    bg: '#4a3326', accent: P.copper,
    art: <Bust skin={SK.c} hair="#1e1a16" coat="#3c4648" light="right" mouth="M184,256q16,2 32,-2"
      hairFront="M142,176C140,124 176,108 206,110C240,112 262,134 258,180C248,150 226,140 200,142C176,144 156,152 142,176Z"
      under={<g><path d="M110,372L150,500H190L170,336ZM290,372L250,500H210L230,336Z" fill="#2e3638" />
        <path d="M150,440h30v24h-30Z" fill="#8a8d84" /></g>}
      over={<g><path d="M150,258C160,290 186,300 200,300C214,300 240,290 250,258C240,276 220,286 200,286C180,286 160,276 150,258Z" fill="#1e1a16" opacity="0.55" />
        <path d="M150,146h100v20h-100Z" fill="#2a2a26" /><circle cx="176" cy="150" r="18" fill="#4a5a5a" stroke="#2a2a26" strokeWidth="6" /><circle cx="224" cy="150" r="18" fill="#4a5a5a" stroke="#2a2a26" strokeWidth="6" />
        <path d="M168,144l10,-6M216,144l10,-6" stroke="#cfd6d2" strokeWidth="3" />
        <path d="M232,228q10,4 18,-2" stroke="#1a1410" strokeWidth="5" opacity="0.6" />
        <path d="M300,500L340,280l24,-14l10,20l-14,10L330,500Z" fill="#7d827c" /><path d="M336,272a20,20 0 1,1 30,-14l-12,8l-8,-8Z" fill="#7d827c" /></g>} />,
  },
  wren: {
    bg: '#2c3540', accent: '#9fb0b8',
    art: <Bust skin={SK.d} hair="#5a4a3a" coat="#3a3f36" light="left"
      hairBack="M110,500C100,300 120,120 200,96C280,120 300,300 290,500Z"
      hairFront="M146,180C150,140 170,130 180,128L168,220ZM254,180C250,140 230,130 220,128L232,226Z"
      coatPath="M30,500C40,400 100,346 172,330H228C300,346 360,400 370,500Z"
      over={<g><path d="M120,250C110,150 150,92 200,90C250,92 290,150 280,250C270,170 240,130 200,128C160,130 130,170 120,250Z" fill="#2c302a" />
        <path d="M144,240C150,280 180,300 200,300C220,300 250,280 256,240L262,300C250,340 150,340 138,300Z" fill="#5b6248" />
        <path d="M150,262q50,20 100,0M146,290q54,20 108,0" stroke="#4a5240" strokeWidth="4" fill="none" />
        <path d="M120,360L150,500M280,360L250,500" stroke="#4a3a2c" strokeWidth="18" />
        <path d="M168,212l10,4M224,214l8,-4" stroke="#8a6a52" strokeWidth="2" /></g>} />,
  },
  marta: {
    bg: '#4a3a26', accent: P.flame,
    art: <Bust skin={SK.a} hair="#b9b4a8" coat="#2f3a34" age={0.8} light="left"
      hairFront="M138,214C130,140 160,108 200,106C246,108 272,140 262,214L256,170C240,140 210,136 176,146C156,152 144,170 142,214Z"
      coatPath="M40,500C46,410 106,350 160,326L176,300H224L240,326C294,350 354,410 360,500Z"
      under={<path d="M160,326L200,380L240,326L230,300H170Z" fill="#5a4632" />}
      over={<g><circle cx="96" cy="380" r="120" fill={P.amber} opacity="0.18" />
        <path d="M96,330v-18M80,334h32l6,8v40l-6,8h-32l-6,-8v-40Z" stroke="#1a1c19" strokeWidth="4" fill="#1a1c19" />
        <rect x="84" y="344" width="24" height="30" rx="3" fill={P.flame} />
        <path d="M200,380V500" stroke="#1e2622" strokeWidth="4" /><circle cx="200" cy="420" r="5" fill={P.copper} /><circle cx="200" cy="460" r="5" fill={P.copper} /></g>} />,
  },
  kai: {
    bg: '#3a4232', accent: '#c9c28a',
    art: <Bust skin={SK.e} hair="#2a2018" coat="#5a5f52" light="right" mouth="M188,256q12,3 24,0"
      hairFront="M138,192C130,120 170,96 210,100C250,102 276,130 262,196C258,160 240,150 230,140C224,160 200,150 194,136C180,150 166,150 160,140C150,156 144,170 138,192Z"
      coatPath="M50,500C56,410 110,350 164,334C176,370 224,370 236,334C290,350 344,410 350,500Z"
      under={<g><path d="M150,340C140,300 260,300 250,340C240,380 160,380 150,340Z" fill="#4a4f44" />
        <path d="M184,370v60M216,370v60" stroke="#c9c2a6" strokeWidth="4" strokeLinecap="round" /></g>}
      over={<g><path d="M90,380L120,500M310,380L280,500" stroke="#3a2c20" strokeWidth="22" />
        <g transform="rotate(-8 290 440)"><rect x="250" y="400" width="80" height="62" fill="#d8cfb8" /><rect x="258" y="408" width="64" height="40" fill="#6b7358" />
          <circle cx="280" cy="424" r="8" fill="#3a3c36" /><circle cx="300" cy="428" r="6" fill="#3a3c36" /></g></g>} />,
  },
  silas: {
    bg: '#3a2a30', accent: P.amber,
    art: <Bust skin={SK.a} hair="#3a2a20" coat="#3a2e26" light="right" mouth="M184,254q18,10 34,-6"
      coatPath="M30,500C40,400 110,340 170,326H230C290,340 360,400 370,500Z"
      under={<g><path d="M120,350C150,320 170,330 176,340L150,420ZM280,350C250,320 230,330 224,340L250,420Z" fill="#6b5a46" />
        <path d="M176,340L200,420L224,340Z" fill="#7a4a2c" /></g>}
      over={<g><path d="M90,150C130,150 150,140 200,140C250,140 270,150 310,150C300,166 270,170 200,170C130,170 100,166 90,150Z" fill="#1e1814" />
        <path d="M144,148C146,96 170,80 200,80C230,80 254,96 256,148Z" fill="#1e1814" /><path d="M146,134H254V148H146Z" fill={P.copper} opacity="0.7" />
        <path d="M210,256h8v6h-8Z" fill={P.amber} />
        <circle cx="258" cy="236" r="5" fill={P.amber} />
        <path d="M240,430q30,20 60,-10" stroke={P.amber} strokeWidth="3" fill="none" /><circle cx="302" cy="418" r="12" fill="none" stroke={P.amber} strokeWidth="4" />
        <path d="M166,198q12,-4 24,0M212,198q12,-6 24,-2" stroke="#141210" strokeWidth="4" /></g>} />,
  },
  ozan: {
    bg: '#22343a', accent: '#a9c4c4',
    art: <Bust skin={SK.b} hair="#2c2420" coat="#4a4a3e" light="left" age={0.4}
      hairFront="M140,184C134,130 166,106 206,106C244,108 268,134 260,184C250,150 230,136 200,136C174,136 152,150 140,184Z"
      coatPath="M44,500C50,410 106,352 168,334H232C294,352 350,410 356,500Z"
      under={<g><path d="M168,334L200,420L232,334Z" fill="#6b5236" /><path d="M120,400h30v60h-30Z" fill="#3a3a32" /><path d="M126,396v-22M138,396v-30" stroke={P.copper} strokeWidth="4" /></g>}
      over={<g><path d="M150,240C150,300 180,316 200,316C220,316 250,300 250,240C240,270 220,280 200,280C180,280 160,270 150,240Z" fill="#2c2420" />
        <circle cx="178" cy="198" r="20" fill="none" stroke="#1a1814" strokeWidth="5" /><circle cx="222" cy="198" r="20" fill="none" stroke="#1a1814" strokeWidth="5" /><path d="M198,198h4" stroke="#1a1814" strokeWidth="5" />
        <path d="M132,214C128,120 272,120 268,214" stroke="#22241f" strokeWidth="12" fill="none" />
        <rect x="118" y="190" width="26" height="46" rx="10" fill="#2c2f29" /><rect x="256" y="190" width="26" height="46" rx="10" fill="#2c2f29" />
        <path d="M300,80a40,40 0 0,1 40,40M300,60a60,60 0 0,1 60,60M300,40a80,80 0 0,1 80,80" stroke="#a9c4c4" strokeWidth="4" fill="none" opacity="0.4" /></g>} />,
  },
  iris: {
    bg: '#262a30', accent: '#c9d2d2',
    art: <Bust skin={SK.d} hair="#141414" coat="#2c3436" light="right"
      hairBack="M130,270C116,160 150,104 200,102C250,104 284,160 270,270L250,276C258,210 246,170 200,168C154,170 142,210 150,276Z"
      hairFront="M140,200C140,128 180,104 214,106C250,110 266,140 262,190C240,160 200,146 168,150C158,166 150,180 140,200Z"
      coatPath="M40,500C46,404 104,348 166,330L200,360L234,330C296,348 354,404 360,500Z"
      under={<path d="M166,330L200,400L234,330L220,316H180Z" fill="#c9c2a6" opacity="0.8" />}
      over={<g><path d="M60,0L190,200M40,60L170,240M340,0L240,140" stroke="#c9d2d2" strokeWidth="1.5" opacity="0.12" />
        <path d="M200,360L230,440" stroke="#4a4a42" strokeWidth="3" /><rect x="214" y="430" width="44" height="56" rx="4" fill="#d8cfb8" transform="rotate(-10 236 458)" />
        <path d="M228,450h16l3,4v14l-3,4h-16l-3,-4v-14Z" fill={P.copper} transform="rotate(-10 236 458)" /></g>} />,
  },
  novaks: {
    bg: '#33382c', accent: P.amber,
    art: <g>
      <g transform="translate(-70,-30) scale(0.82)"><Bust skin={SK.a} hair="#d8d6ce" coat="#3a3c34" age={0.9}
        over={<g><path d="M150,244C150,310 180,330 200,330C220,330 250,310 250,244C240,276 220,290 200,290C180,290 160,276 150,244Z" fill="#d8d6ce" />
          <path d="M120,150C140,90 260,90 280,150C260,138 140,138 120,150Z" fill="#2a2a24" /><path d="M140,150C150,100 250,100 260,150Z" fill="#2a2a24" /></g>} /></g>
      <g transform="translate(110,-10) scale(0.9)"><Bust skin={SK.b} hair="#3a2a1e" coat="#5a4632" light="right"
        hairBack="M134,280C116,160 150,100 200,98C250,100 284,160 266,280Z" hairFront="M142,190C140,124 180,106 210,108C246,112 262,140 258,188C240,156 210,144 180,148C164,156 150,170 142,190Z"
        under={<path d="M100,380C140,350 260,350 300,380" stroke="#6b7358" strokeWidth="26" fill="none" />} /></g>
      <g transform="translate(40,190) scale(0.62)"><Bust skin={SK.d} hair="#5a3a22" coat="#6b4a3a"
        hairFront="M140,196C136,120 180,100 210,104C250,108 268,140 260,194C250,160 230,150 214,140C200,156 170,150 160,150C150,164 144,176 140,196Z" /></g>
      <g transform="translate(200,230) scale(0.55)"><Bust skin={SK.e} hair="#2a1e16" coat="#3f5a5a" light="right"
        hairBack="M128,300C110,180 150,100 200,98C250,100 290,180 272,300Z" hairFront="M142,188C142,126 176,108 206,108C242,110 262,140 258,186C236,160 204,150 172,154Z" /></g>
      <path d="M0,470H400V500H0Z" fill="#141513" opacity="0.5" />
    </g>,
  },
  // ---------------------------------------------------------------- scenario characters
  leyla: {
    bg: '#23404a', accent: '#e0c27a',
    art: <Bust skin={SK.e} hair="#1e1612" coat="#2c3a5a" light="left"
      hairBack="M132,250C118,150 156,100 200,98C246,100 284,150 268,250L252,250C258,190 240,160 200,158C160,160 142,190 148,250Z"
      hairFront="M142,186C140,126 176,104 210,106C246,110 264,140 258,184C236,154 206,142 176,148C160,156 150,168 142,186Z"
      coatPath="M44,500C50,410 106,352 166,334L200,370L234,334C294,352 350,410 356,500Z"
      under={<path d="M166,334L200,370L234,334L222,316H178Z" fill="#e8e2cc" />}
      over={<g><path d="M170,346C190,372 230,380 262,350L276,372C240,404 186,396 160,364Z" fill={P.red} opacity="0.85" />
        <path d="M120,420h50v8h-50Z" fill="#e0c27a" /><circle cx="300" cy="80" r="40" fill="#f2d79a" opacity="0.25" /></g>} />,
  },
  tomas: {
    bg: '#3a3a2a', accent: '#d8c690',
    art: <Bust skin={SK.d} hair="#7a6a52" coat="#2c2c30" light="right" mouth="M186,258q14,-4 28,2"
      hairFront="M142,178C138,126 172,104 208,106C244,108 264,132 258,176C244,150 214,138 186,140C164,144 150,156 142,178Z"
      coatPath="M36,500C44,404 108,348 168,330L200,360L232,330C292,348 356,404 364,500Z"
      under={<g><path d="M168,330L200,420L232,330Z" fill="#e8e2cc" /><path d="M192,350L200,440L208,350L200,340Z" fill="#7a2a24" /></g>}
      over={<g><path d="M150,250C154,290 180,304 200,304C220,304 246,290 250,250C240,272 220,282 200,282C180,282 160,272 150,250Z" fill="#6a5a44" opacity="0.6" />
        <path d="M280,420h70v56h-70Z" fill="#4a3a2a" /><path d="M300,420v-10h30v10" stroke="#d8c690" strokeWidth="4" fill="none" /><circle cx="140" cy="456" r="14" fill="none" stroke="#d8c690" strokeWidth="4" /></g>} />,
  },
  ayaz: {
    bg: '#2a3a48', accent: '#cfe0ea',
    art: <Bust skin={SK.c} hair="#2a2420" coat="#b0402c" light="left" age={0.5}
      coatPath="M30,500C40,400 104,344 166,326H234C296,344 360,400 370,500Z"
      over={<g><path d="M136,182C132,110 268,110 264,182C250,150 230,132 200,132C170,132 150,150 136,182Z" fill="#3a4a5a" />
        <path d="M136,170h128v18h-128Z" fill="#d8d0c0" /><path d="M150,246C150,306 180,322 200,322C220,322 250,306 250,246C240,276 220,288 200,288C180,288 160,276 150,246Z" fill="#2a2420" />
        <path d="M166,326C180,360 220,360 234,326" stroke="#2c2c2c" strokeWidth="14" fill="none" />
        <path d="M300,500L320,300l8,0L330,500Z" fill="#7d827c" /><path d="M312,300l24,-12l4,10l-20,8Z" fill="#cfd6d2" /></g>} />,
  },
  greta: {
    bg: '#33404a', accent: '#e8eef0',
    art: <Bust skin={SK.d} hair="#d8c08a" coat="#3a5a6a" light="right" age={0.3}
      hairBack="M126,300C110,180 150,100 200,98C250,100 290,180 274,300L256,300C262,220 246,170 200,168C154,170 138,220 144,300Z"
      hairFront="M142,190C142,128 176,106 208,106C244,108 262,140 258,188C236,152 200,144 170,150Z"
      over={<g><circle cx="178" cy="198" r="18" fill="none" stroke="#c9b48a" strokeWidth="4" /><circle cx="222" cy="198" r="18" fill="none" stroke="#c9b48a" strokeWidth="4" /><path d="M196,198h8" stroke="#c9b48a" strokeWidth="4" />
        <path d="M150,380c20,40 60,50 80,30" stroke="#9aa6aa" strokeWidth="6" fill="none" /><circle cx="236" cy="406" r="12" fill="#9aa6aa" />
        <path d="M120,340h36v36h-36ZM132,344v28M124,358h28" stroke="#e8e2cc" strokeWidth="5" fill={P.red} /></g>} />,
  },
  chen: {
    bg: '#4a2a22', accent: '#f0b080',
    art: <Bust skin={SK.a} hair="#141414" coat="#d8d4cc" light="left"
      hairFront="M140,196C136,124 176,100 210,104C248,108 268,140 260,192C246,160 230,150 214,138C200,156 170,150 160,150C150,164 144,176 140,196Z"
      coatPath="M40,500C46,404 104,348 166,330H234C296,348 354,404 360,500Z"
      over={<g><path d="M120,330C130,280 270,280 280,330L290,360C250,340 150,340 110,360Z" fill="#9aa2a8" />
        <path d="M80,420h60v14h-60Z" fill="#e08050" /><path d="M120,410c-6,-30 10,-50 30,-56c-4,20 -14,40 -30,56Z" fill="#6b8a4a" />
        <path d="M250,400h70v40h-70Z" fill="#4a5a6a" /><path d="M262,420h46" stroke="#62e0c0" strokeWidth="3" /></g>} />,
  },
  orion: {
    bg: '#14181e', accent: '#ff6a3a',
    art: <g>
      <circle cx="200" cy="230" r="150" fill="#1e242c" stroke="#3a4250" strokeWidth="10" />
      <circle cx="200" cy="230" r="110" fill="#0e1014" stroke="#2c323c" strokeWidth="6" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M200,96v18" stroke="#3a4250" strokeWidth="6" transform={`rotate(${i * 30} 200 230)`} />)}
      <circle cx="200" cy="230" r="64" fill="#3a1208" />
      <circle cx="200" cy="230" r="44" fill="#ff6a3a" />
      <circle cx="200" cy="230" r="22" fill="#ffd0a0" />
      <circle cx="186" cy="214" r="8" fill="#ffffff" opacity="0.8" />
      <path d="M40,440h320M60,470h280" stroke="#ff6a3a" strokeWidth="3" opacity="0.4" />
    </g>,
  },
  // ---------------------------------------------------------------- creature nemeses
  oneEye: {
    bg: '#2e2a26', accent: '#d8c08a',
    art: <g>
      <path d="M40,500C60,380 110,320 200,320C290,320 340,380 360,500Z" fill="#4a4640" />
      <path d="M118,150L96,40L176,120ZM282,150L304,40L224,120Z" fill="#3a3632" />
      <path d="M120,160C120,90 280,90 280,160C290,220 270,280 240,320C220,350 180,350 160,320C130,280 110,220 120,160Z" fill="#6a645a" />
      <path d="M150,250C160,330 240,330 250,250C250,300 230,350 200,352C170,350 150,300 150,250Z" fill="#3a3632" />
      <path d="M170,300C170,280 230,280 230,300C230,320 170,320 170,300Z" fill="#141210" />
      <path d="M176,316l6,22l6,-20M212,318l6,20l6,-22" fill="#e8e2cc" />
      <path d="M146,190q22,-12 40,4q-20,10 -40,-4Z" fill="#d8c08a" /><circle cx="168" cy="193" r="6" fill="#141210" />
      <path d="M214,194q22,-16 40,-4q-18,14 -40,4Z" fill="#b8b4aa" opacity="0.9" />
      <path d="M220,160L250,232M226,170l8,-4M234,190l8,-4M242,210l8,-4" stroke="#2a2622" strokeWidth="4" />
      <path d="M90,380l40,-20M300,360l30,24" stroke="#2a2622" strokeWidth="6" opacity="0.5" />
    </g>,
  },
  oldScar: {
    bg: '#1e3430', accent: '#c9d08a',
    art: <g>
      <path d="M0,330C80,310 320,310 400,330V500H0Z" fill="#1a2e2a" />
      <path d="M0,330C80,320 120,340 200,334C280,328 320,320 400,330" stroke="#6a9a8a" strokeWidth="3" fill="none" opacity="0.6" />
      <path d="M40,300C80,240 160,220 240,226C320,232 380,270 400,300C360,330 300,340 220,338C140,336 80,330 40,300Z" fill="#4a5a3a" />
      <path d="M40,300C100,310 200,316 300,306C340,302 370,300 400,300C360,320 300,328 220,328C140,328 80,320 40,300Z" fill="#c9c08a" />
      <path d="M60,300l10,-12l8,14l10,-14l8,14l10,-14l8,14l10,-14l8,14l10,-14l8,14l10,-14l8,14" stroke="#e8e2cc" strokeWidth="3" fill="none" />
      {[100, 150, 200, 250, 300].map((x) => <path key={x} d={`M${x},236l12,-16l12,16Z`} fill="#3a4a2e" />)}
      <circle cx="290" cy="244" r="16" fill="#3a4a2e" /><circle cx="292" cy="244" r="10" fill="#e0d040" /><path d="M292,236v16" stroke="#141210" strokeWidth="4" />
      <path d="M120,256C150,244 190,250 220,262" stroke="#d8d4c0" strokeWidth="5" fill="none" />
    </g>,
  },
  ghost: {
    bg: '#2a3440', accent: '#e8eef0',
    art: <g>
      <path d="M20,500C30,360 100,290 200,290C300,290 370,360 380,500Z" fill="#c9ccc4" />
      <circle cx="120" cy="120" r="34" fill="#d8dbd2" /><circle cx="280" cy="120" r="34" fill="#d8dbd2" />
      <circle cx="120" cy="120" r="16" fill="#9aa09a" /><circle cx="280" cy="120" r="16" fill="#9aa09a" />
      <path d="M110,190C110,110 290,110 290,190C300,260 270,320 200,330C130,320 100,260 110,190Z" fill="#e2e4dc" />
      <path d="M150,240C150,300 250,300 250,240C250,290 230,320 200,322C170,320 150,290 150,240Z" fill="#c4c6bc" />
      <path d="M178,246C178,232 222,232 222,246C222,262 178,262 178,246Z" fill="#1a1c1e" />
      <path d="M160,272Q200,330 240,272Q200,292 160,272Z" fill="#3a0e10" />
      <path d="M168,276l6,16l6,-13M220,279l6,13l6,-16M186,286l-2,10M214,286l2,10" fill="#f0ece0" stroke="#f0ece0" strokeWidth="2" />
      <path d="M146,180l36,14M254,180l-36,14" stroke="#5a5e58" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="168" cy="202" rx="9" ry="6" fill="#6a1010" /><ellipse cx="232" cy="202" rx="9" ry="6" fill="#6a1010" />
      <circle cx="168" cy="202" r="3" fill="#141210" /><circle cx="232" cy="202" r="3" fill="#141210" />
      <path d="M126,330l-30,90M150,340l-14,80M274,330l30,90M250,340l14,80" stroke="#8a2a24" strokeWidth="4" opacity="0.7" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 97) % 400} cy={(i * 53) % 500} r={1.5 + (i % 3)} fill="#ffffff" opacity="0.5" />)}
    </g>,
  },
  crawler: {
    bg: '#3a1a14', accent: '#ff5a3a',
    art: <g>
      <path d="M0,380C100,360 300,360 400,380V500H0Z" fill="#6a2a1a" />
      {[[-1, 120], [-1, 200], [-1, 280], [1, 120], [1, 200], [1, 280]].map(([s, y], i) => (
        <path key={i} d={`M${200 + s * 70},${y + 40}L${200 + s * 150},${y - 10}L${200 + s * 180},${y + 140}`} stroke="#9aa0a8" strokeWidth="10" fill="none" strokeLinejoin="round" />
      ))}
      <ellipse cx="200" cy="250" rx="90" ry="70" fill="#5a606a" />
      <ellipse cx="200" cy="236" rx="70" ry="44" fill="#7a808a" />
      <path d="M150,220h100" stroke="#3a3e44" strokeWidth="5" />
      <rect x="170" y="150" width="60" height="44" rx="10" fill="#3a3e44" />
      <circle cx="200" cy="172" r="16" fill="#ff5a3a" /><circle cx="200" cy="172" r="7" fill="#ffd0a0" />
      <path d="M200,188L200,400" stroke="#ff5a3a" strokeWidth="4" opacity="0.7" /><circle cx="200" cy="400" r="10" fill="#ffb060" opacity="0.7" />
      <path d="M160,270h16M224,270h16" stroke="#e0b030" strokeWidth="6" />
    </g>,
  },
};

export function Portrait({ id, className }: { id: CharacterId; className?: string }) {
  const d = DEFS[id] ?? DEFS.wren;
  return <Shell id={id} bg={d.bg} accent={d.accent} className={className}>{d.art}</Shell>;
}
