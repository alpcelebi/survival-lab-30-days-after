/**
 * Stylised maps for the island, blizzard and Mars scenarios on a 0..100 viewBox
 * (preserveAspectRatio="none" so markers at LOCATIONS x%/y% line up). Original procedural SVG.
 */
import { useId, useMemo } from 'react';
import type { ScenarioId } from '../../game/models/types';
import { f, mulberry, rr } from './primitives';

function blob(seed: number, cx: number, cy: number, rx: number, ry: number, n = 28, jitter = 0.18): string {
  const r = mulberry(seed);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + rr(r, -jitter, jitter);
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
    d += `${i ? 'L' : 'M'}${f(x)},${f(y)}`;
  }
  return d + 'Z';
}

function scatter(seed: number, n: number, test: (x: number, y: number) => boolean, size: [number, number]) {
  const r = mulberry(seed);
  let d = '';
  for (let i = 0; i < n * 3 && n > 0; i++) {
    const x = rr(r, 2, 98), y = rr(r, 2, 98);
    if (!test(x, y)) continue;
    const s = rr(r, size[0], size[1]);
    d += `M${f(x - s)},${f(y)}a${f(s)},${f(s * 0.8)} 0 1,0 ${f(s * 2)},0a${f(s)},${f(s * 0.8)} 0 1,0 ${f(-s * 2)},0Z`;
    n--;
  }
  return d;
}

export function ScenarioMapArt({ scenario, className }: { scenario: ScenarioId; className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const parts = useMemo(() => {
    if (scenario === 'island') {
      const land = blob(714, 47, 50, 42, 36, 36, 0.12);
      const inner = blob(715, 50, 44, 28, 22, 30, 0.15);
      const trees = scatter(7, 140, (x, y) => Math.hypot((x - 50) / 30, (y - 46) / 24) < 1, [0.8, 1.6]);
      return { land, inner, trees };
    }
    if (scenario === 'blizzard') {
      const trees = scatter(27, 160, (x, y) => (y > 38 && y < 66 && x < 60) || (y > 26 && y < 40 && x > 22 && x < 46), [0.6, 1.2]);
      return { land: '', inner: '', trees };
    }
    const craters = scatter(42, 26, () => true, [1.5, 5]);
    return { land: '', inner: '', trees: craters };
  }, [scenario]);

  const bg = scenario === 'island' ? '#1b3a40' : scenario === 'blizzard' ? '#c9d3d6' : '#5b2e1f';
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}v`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient>
        <filter id={`${u}g`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="2" seed="5" /><feColorMatrix type="saturate" values="0" /></filter>
      </defs>
      <rect width="100" height="100" fill={bg} />
      <path d={Array.from({ length: 9 }, (_, i) => `M${(i + 1) * 10},0V100M0,${(i + 1) * 10}H100`).join('')} stroke="#000" strokeOpacity="0.12" strokeWidth="0.15" />
      {scenario === 'island' && (
        <g>
          {[1.18, 1.1, 1.04].map((k, i) => <path key={k} d={blob(714, 47, 50, 42 * k, 36 * k, 36, 0.12)} fill="none" stroke="#5fa3a0" strokeOpacity={0.25 + i * 0.1} strokeWidth="0.3" />)}
          <path d={parts.land} fill="#d8c79a" />
          <path d={parts.inner} fill="#3f6b3a" />
          <path d={parts.trees} fill="#2d5430" />
          {[12, 9, 6, 3].map((k, i) => <ellipse key={k} cx={22} cy={30} rx={k * 0.9} ry={k * 0.7} fill={i === 3 ? '#6a6a52' : 'none'} stroke="#c9a36a" strokeOpacity={0.4} strokeWidth="0.25" />)}
          <path d="M60,36C56,44 52,50 48,58C44,66 38,70 32,74" stroke="#5aa6c0" strokeWidth="0.8" fill="none" />
          <path d="M66,70C72,74 80,78 86,76" stroke="#7fd0d8" strokeWidth="2.4" strokeOpacity="0.35" fill="none" strokeLinecap="round" />
          <path d="M28,73l4,-2l3,2l-3,1Z" fill="#cfd6d2" stroke="#444" strokeWidth="0.2" />
          <path d="M30,74C36,72 44,70 50,64M48,50C56,44 66,34 78,22M22,30C30,40 40,46 48,50M12,58C18,64 24,70 30,74" stroke="#7a5a3a" strokeWidth="0.35" strokeDasharray="1 0.7" fill="none" />
        </g>
      )}
      {scenario === 'blizzard' && (
        <g>
          <path d="M0,22L10,12L18,18L30,6L42,16L52,4L60,14L70,2L80,12L90,4L100,10V0H0Z" fill="#8c9aa1" />
          <path d="M52,4L58,16L64,8L70,2" stroke="#fff" strokeWidth="0.6" fill="none" />
          <path d="M0,40C20,36 40,30 58,16C70,10 80,8 100,6" stroke="#6b7a82" strokeWidth="0.5" fill="none" strokeDasharray="1.2 0.8" />
          <path d={parts.trees} fill="#2f4a3a" />
          <ellipse cx="64" cy="70" rx="14" ry="7" fill="#a9c4d1" stroke="#7d9eac" strokeWidth="0.3" />
          <path d="M0,84C14,80 22,76 30,74C44,70 56,60 74,44C80,38 84,30 86,10" stroke="#5d6a70" strokeWidth="0.9" fill="none" />
          <path d="M18,78l6,-2l2,3l-6,2Z" fill="#c4413a" />
          <path d="M84,8h6v4h-6Z" fill="#e0a85a" />
        </g>
      )}
      {scenario === 'mars' && (
        <g>
          <path d={blob(5, 76, 30, 14, 11, 30, 0.08)} fill="#4a2418" stroke="#c9774c" strokeWidth="0.4" />
          <path d={blob(6, 76, 30, 8, 6, 24, 0.12)} fill="#d9e1e4" opacity="0.5" />
          <path d={parts.trees} fill="none" stroke="#3e1e14" strokeWidth="0.5" />
          <path d="M0,40C6,44 10,52 12,62C14,70 10,80 6,100" stroke="#3a1a10" strokeWidth="3" fill="none" />
          <path d="M44,56L58,62M44,56L28,70M44,56L30,34M58,62L84,66M58,62L76,30" stroke="#e6b08a" strokeWidth="0.35" strokeDasharray="1 0.6" fill="none" />
          <rect x="42" y="54" width="4" height="4" fill="#d8cfb8" />
          <circle cx="58" cy="62" r="2.2" fill="#9fc7a0" opacity="0.8" />
          <path d={Array.from({ length: 6 }, (_, i) => `M${20 + (i % 3) * 4},${68 + Math.floor(i / 3) * 3}h3v1.6h-3Z`).join('')} fill="#2c3a4a" />
        </g>
      )}
      <rect width="100" height="100" filter={`url(#${u}g)`} opacity="0.1" />
      <rect width="100" height="100" fill={`url(#${u}v)`} />
    </svg>
  );
}
