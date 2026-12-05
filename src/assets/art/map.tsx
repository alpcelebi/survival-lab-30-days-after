/**
 * Stylised map of Merrow on a 0..100 viewBox. Geography matches LOCATIONS (x,y %):
 * old town west, river east, canal + industry east, harbour SE, Signal Hill NE.
 * preserveAspectRatio="none" so UI markers placed at x%/y% line up exactly.
 */
import { useId, useMemo } from 'react';
import { P, f, mulberry, rr } from './primitives';

const RIVER = 'M78,0C80,8 84,14 87,22C90,30 89,38 89,46C89,54 90,62 93,70C95,76 97,80 98,86';
const COAST = 'M50,100C58,97 66,95 74,93C80,91.5 86,90 91,88C95,86.5 98,85 100,83V100Z';
const CANAL = 'M90,58L80,60.5L70,63.5L62,64';
const RAIL = 'M0,79C20,77.5 40,76 58,74.5C70,73.5 82,71 100,68';

const inWater = (x: number, y: number) => {
  // river band
  const t = y / 100, rx = y < 22 ? 78 + (y / 22) * 9 : y < 46 ? 87 + ((y - 22) / 24) * 2 : y < 70 ? 89 + ((y - 46) / 24) * 4 : 93 + ((y - 70) / 16) * 5;
  if (Math.abs(x - rx) < 3.2 + t) return true;
  if (y > 100 - (x - 50) * 0.34 && x > 50) return true; // sea (approx.)
  if (Math.abs(y - (58 + (90 - x) * 0.25)) < 1.5 && x > 62 && x < 90) return true; // canal
  return false;
};
const inOpen = (x: number, y: number) =>
  Math.hypot((x - 70) / 13, (y - 16) / 11) < 1 || // Signal Hill
  Math.hypot((x - 18) / 7, (y - 72) / 5) < 1 || // sports field
  Math.hypot((x - 47) / 6, (y - 22) / 5) < 1; // park

export function CityMapArt({ className }: { className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const blocks = useMemo(() => {
    const r = mulberry(2024);
    let old = '', mid = '', ind = '';
    for (let y = 3; y < 99; y += 2.6) for (let x = 2; x < 99; x += 2.6) {
      const jx = x + rr(r, -0.4, 0.4), jy = y + rr(r, -0.4, 0.4);
      if (inWater(jx, jy) || inOpen(jx, jy) || r() < 0.18) continue;
      if (Math.hypot(jx - 70, jy - 16) < 18 && r() < 0.7) continue; // sparse hillside
      const w = rr(r, 1.2, 2.1), h = rr(r, 1.2, 2.1);
      const s = `M${f(jx)},${f(jy)}h${f(w)}v${f(h)}h${f(-w)}z`;
      if (jx < 36 && jy > 26 && jy < 60) old += s; else if (jx > 66 && jy > 52 && jy < 74) ind += s; else mid += s;
    }
    return { old, mid, ind };
  }, []);
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}v`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient>
        <pattern id={`${u}h`} width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0,0.8H1.6" stroke="#3d5050" strokeWidth="0.25" /></pattern>
        <filter id={`${u}g`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="2" seed="5" /><feColorMatrix type="saturate" values="0" /></filter>
      </defs>
      <rect width="100" height="100" fill="#24251f" />
      <rect width="100" height="100" filter={`url(#${u}g)`} opacity="0.08" />
      {/* grid */}
      <path d={Array.from({ length: 9 }, (_, i) => `M${(i + 1) * 10},0V100M0,${(i + 1) * 10}H100`).join('')} stroke="#3a3b31" strokeWidth="0.15" />
      {/* Signal Hill contours */}
      {[13, 10, 7, 4].map((k, i) => <ellipse key={k} cx={70 - i * 0.4} cy={16 + i * 0.3} rx={k * 1.1} ry={k * 0.85} fill={i === 3 ? '#33352a' : 'none'} stroke={P.copper} strokeOpacity={0.25 + i * 0.08} strokeWidth="0.22" />)}
      {/* parks & field */}
      <ellipse cx="47" cy="22" rx="6" ry="5" fill="#2f3a28" />
      <path d={Array.from({ length: 8 }, (_, i) => `M${43 + (i % 4) * 2.4},${19.5 + Math.floor(i / 4) * 4}h0.01`).join('')} stroke="#46553a" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="11.5" y="67.5" width="13" height="9" rx="4.5" fill="#2f3a28" stroke="#4a5240" strokeWidth="0.3" />
      <rect x="14" y="69.5" width="8" height="5" rx="2.5" fill="none" stroke="#5a6248" strokeWidth="0.25" />
      {/* city blocks */}
      <path d={blocks.mid} fill="#3a3b32" />
      <path d={blocks.old} fill="#45403a" />
      <path d={blocks.ind} fill="#3c3e3a" />
      {/* water */}
      <path d={COAST} fill="#1d2a2b" /><path d={COAST} fill={`url(#${u}h)`} />
      <path d={RIVER} stroke="#1d2a2b" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      <path d={RIVER} stroke={`url(#${u}h)`} strokeWidth="5.5" fill="none" />
      <path d={RIVER} stroke="#4a6060" strokeWidth="0.25" fill="none" strokeDasharray="1.5 1.2" opacity="0.7" />
      <path d={CANAL} stroke="#1d2a2b" strokeWidth="2.4" fill="none" strokeLinecap="round" /><path d={CANAL} stroke="#4a6060" strokeWidth="0.25" fill="none" strokeDasharray="1 0.8" />
      <path d="M74,93.2V90.2M80,91.6V88.4M86,90.2V87M91,88.4l1.6,3.2" stroke="#55564a" strokeWidth="1.3" />
      <path d="M50,100C58,97 66,95 74,93C80,91.5 86,90 91,88C95,86.5 98,85 100,83" stroke={P.copper} strokeOpacity="0.5" strokeWidth="0.3" fill="none" />
      {/* roads */}
      <g stroke="#6b6a58" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M0,58C20,57 40,54 60,52C72,51 84,50 100,49" strokeWidth="0.9" />
        <path d="M30,100C32,80 34,60 38,36C40,24 44,12 48,0" strokeWidth="0.9" />
        <path d="M52,46C58,40 62,36 64,34C66,28 68,22 70,16" strokeWidth="0.6" strokeDasharray="1.2 0.6" />
        <path d="M22,44C30,42 36,38 38,36M42,66C50,70 54,72 58,74C66,72 72,66 78,62M18,72C24,66 28,60 30,58M58,74C70,80 80,82 88,84" strokeWidth="0.55" />
        <path d="M10,10C30,20 40,30 52,46M2,30C12,36 18,40 22,44" strokeWidth="0.45" />
      </g>
      <path d="M87,49.5h4.4M88.5,48l-0.8,3M90.5,48l0.8,3" stroke="#8a8670" strokeWidth="0.45" />
      {/* railway */}
      <path d={RAIL} stroke="#55564a" strokeWidth="0.8" fill="none" />
      <path d={RAIL} stroke="#24251f" strokeWidth="0.45" strokeDasharray="0.6 0.6" fill="none" />
      <rect x="55" y="72.6" width="6.5" height="3.2" rx="0.6" fill="#4a463a" stroke="#6b6a58" strokeWidth="0.2" />
      {/* hospital cross, old-town wall, compass, scale */}
      <path d="M63.4,31.2h1.2v1.2h1.2v1.2h-1.2v1.2h-1.2v-1.2h-1.2v-1.2h1.2Z" fill={P.red} opacity="0.55" />
      <path d="M8,30C14,25 26,24 34,28C37,36 37,48 34,56C26,60 14,60 8,54C6,46 6,38 8,30Z" fill="none" stroke="#7a6a52" strokeWidth="0.35" strokeDasharray="1 0.6" opacity="0.7" />
      <path d="M70,16V9.5" stroke="#8a8670" strokeWidth="0.35" /><path d="M68.6,16L70,10.5L71.4,16" stroke="#8a8670" strokeWidth="0.25" fill="none" />
      <g transform="translate(8,90)"><circle r="4.2" fill="none" stroke={P.copper} strokeWidth="0.25" strokeOpacity="0.7" /><path d="M0,-3.6L1,0L0,3.6L-1,0Z" fill={P.copper} opacity="0.8" /><path d="M0,-3.6L1,0H-1Z" fill={P.amber} />
        <text y="-5" textAnchor="middle" fontSize="2.4" fontFamily="system-ui,sans-serif" fontWeight="700" fill={P.amber}>N</text></g>
      <path d="M16,95H28M16,94.2V95.8M22,94.5V95.5M28,94.2V95.8" stroke="#8a8670" strokeWidth="0.3" />
      <rect width="100" height="100" fill={`url(#${u}v)`} />
      <rect x="0.6" y="0.6" width="98.8" height="98.8" fill="none" stroke={P.copper} strokeOpacity="0.4" strokeWidth="0.35" />
    </svg>
  );
}
