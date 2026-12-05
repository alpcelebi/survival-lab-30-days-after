/**
 * WeatherFx: absolutely-positioned, pointer-events-none overlay with CSS-animated SVG weather.
 * No rapid flashing: storm uses one soft glow per ~9s cycle at low opacity.
 * Animations are disabled by `reducedMotion`, by prefers-reduced-motion and by html.reduced-motion.
 */
import { useId, useMemo, type CSSProperties } from 'react';
import type { WeatherId } from '../../game/models/types';
import { dots, mulberry, streaks } from './primitives';

const CSS = `
.slw-fall{animation:slw-fall .9s linear infinite}
.slw-fall.slow{animation-duration:1.4s}
.slw-snow{animation:slw-snow 14s linear infinite}
.slw-snow.slow{animation-duration:22s}
.slw-fog{animation:slw-fog 40s ease-in-out infinite alternate}
.slw-fog.b{animation-duration:55s;animation-direction:alternate-reverse}
.slw-flash{opacity:0;animation:slw-flash 9s ease-in-out infinite}
@keyframes slw-fall{from{transform:translate(0,0)}to{transform:translate(-72px,400px)}}
@keyframes slw-snow{from{transform:translate(0,0)}to{transform:translate(-30px,400px)}}
@keyframes slw-fog{from{transform:translateX(-80px)}to{transform:translateX(80px)}}
@keyframes slw-flash{0%,86%,100%{opacity:0}89%{opacity:.16}93%{opacity:.05}}
@media (prefers-reduced-motion: reduce){.slw-fall,.slw-snow,.slw-fog,.slw-flash{animation:none!important}}
.reduced-motion .slw-fall,.reduced-motion .slw-snow,.reduced-motion .slw-fog,.reduced-motion .slw-flash{animation:none!important}
`;

const wrap: CSSProperties = { position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' };

export function WeatherFx({ weather, reducedMotion, className }: { weather: WeatherId; reducedMotion?: boolean; className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const svg = useMemo(() => {
    const r = mulberry(17);
    const anim = !reducedMotion;
    const rain = weather === 'rain' ? 1 : weather === 'heavyRain' ? 2 : weather === 'storm' ? 3 : 0;
    // A 400x400 tile drawn twice (y and y-400) so a translateY(400) loop is seamless.
    // Copy offset (dx,-400) matches the keyframe end translate(-dx,400), so the loop has no visible jump.
    const tile = (d: string, dx: number) => d + d.replace(/M([\d.-]+),([\d.-]+)/g, (_m, x, y) => `M${(Number(x) + dx).toFixed(1)},${(Number(y) - 400).toFixed(1)}`);
    const rainA = rain ? tile(streaks(r, 30 + rain * 25, 22, -0.18, 470, 400), 72) : '';
    const rainB = rain ? tile(streaks(r, 12 + rain * 12, 38, -0.2, 470, 400), 72) : '';
    const snowA = weather === 'cold' ? tile(dots(r, -40, 430, 0, 400, 40), 30) : '';
    const snowB = weather === 'cold' ? tile(dots(r, -40, 430, 0, 400, 18), 30) : '';
    return (
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <style>{CSS}</style>
        <defs>
          <radialGradient id={`${u}fog`}><stop offset="0" stopColor="#b9bcb2" stopOpacity="0.55" /><stop offset="1" stopColor="#b9bcb2" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${u}frost`} cx="0.5" cy="0.5" r="0.72"><stop offset="0.55" stopColor="#dfe9ee" stopOpacity="0" /><stop offset="1" stopColor="#dfe9ee" stopOpacity="0.45" /></radialGradient>
          <radialGradient id={`${u}warm`} cx="0.85" cy="0.1" r="0.8"><stop offset="0" stopColor="#e0a85a" stopOpacity="0.16" /><stop offset="1" stopColor="#e0a85a" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${u}flash`} cx="0.6" cy="0.1" r="0.9"><stop offset="0" stopColor="#e8eef0" stopOpacity="1" /><stop offset="1" stopColor="#e8eef0" stopOpacity="0" /></radialGradient>
        </defs>
        {weather === 'clear' && <rect width="400" height="400" fill={`url(#${u}warm)`} />}
        {rain > 0 && <rect width="400" height="400" fill="#0b0f12" opacity={0.06 * rain} />}
        {rain > 0 && <g stroke="#c4ccce" strokeLinecap="round" fill="none">
          <g className={anim ? 'slw-fall slow' : undefined}><path d={rainA} strokeWidth="0.7" opacity={anim ? 0.35 : 0.22} /></g>
          <g className={anim ? 'slw-fall' : undefined}><path d={rainB} strokeWidth="1.1" opacity={anim ? 0.4 : 0.25} /></g>
        </g>}
        {weather === 'storm' && <rect className={anim ? 'slw-flash' : undefined} width="400" height="400" fill={`url(#${u}flash)`} opacity={anim ? undefined : 0.05} />}
        {(weather === 'fog' || weather === 'heavyRain') && <g opacity={weather === 'fog' ? 1 : 0.45}>
          <g className={anim ? 'slw-fog' : undefined}><ellipse cx="120" cy="300" rx="260" ry="90" fill={`url(#${u}fog)`} /><ellipse cx="360" cy="200" rx="220" ry="70" fill={`url(#${u}fog)`} /></g>
          <g className={anim ? 'slw-fog b' : undefined}><ellipse cx="260" cy="360" rx="300" ry="80" fill={`url(#${u}fog)`} /><ellipse cx="40" cy="160" rx="200" ry="60" fill={`url(#${u}fog)`} opacity="0.7" /></g>
        </g>}
        {weather === 'cold' && <g>
          <rect width="400" height="400" fill={`url(#${u}frost)`} />
          <g stroke="#eef3f4" strokeLinecap="round">
            <g className={anim ? 'slw-snow slow' : undefined}><path d={snowA} strokeWidth="2" opacity="0.5" /></g>
            <g className={anim ? 'slw-snow' : undefined}><path d={snowB} strokeWidth="3.2" opacity="0.4" /></g>
          </g>
        </g>}
      </svg>
    );
  }, [weather, reducedMotion, u]);
  return <div className={className} style={wrap} aria-hidden="true" data-weather={weather}>{svg}</div>;
}
