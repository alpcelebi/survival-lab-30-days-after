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
};

export function Portrait({ id, className }: { id: CharacterId; className?: string }) {
  const d = DEFS[id] ?? DEFS.wren;
  return <Shell id={id} bg={d.bg} accent={d.accent} className={className}>{d.art}</Shell>;
}
