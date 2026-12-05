/** SURVIVAL LAB wordmark + flask/radio-wave emblem. Original SVG, system font stack (no external fonts). */
import { P } from './primitives';

const FONT = "'Bahnschrift','DIN Alternate','Arial Narrow',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";

/** Emblem in a 64x64 box: hexagon, lab flask, radio waves. */
export function Emblem({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M32,3L57,17.5V46.5L32,61L7,46.5V17.5Z" fill="#1a1c19" stroke={P.copper} strokeWidth="3" strokeLinejoin="round" />
      <path d="M32,9L52,20.5V43.5L32,55L12,43.5V20.5Z" fill="none" stroke={P.copper} strokeOpacity="0.35" strokeWidth="1" />
      <path d="M22,41H42L45.5,47Q47,51 42,51H22Q17,51 18.5,47Z" fill={P.amber} />
      <path d="M26,16H38M28.5,16V28L18.5,46Q16.5,51 22,51H42Q47.5,51 45.5,46L35.5,28V16" fill="none" stroke={P.bone} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="27" cy="45" r="1.6" fill="#1a1c19" /><circle cx="35" cy="43.5" r="1.1" fill="#1a1c19" />
      <path d="M40,13A8,8 0 0,1 45,20M43,8A14,14 0 0,1 51,20" fill="none" stroke={P.amber} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  if (compact) {
    return (
      <svg className={className} viewBox="0 0 300 64" preserveAspectRatio="xMinYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Survival Lab — 30 Days After">
        <Emblem x={2} y={2} s={0.94} />
        <text x="70" y="40" fontFamily={FONT} fontWeight="800" fontSize="26" letterSpacing="3" textLength="222" lengthAdjust="spacingAndGlyphs" fill={P.bone}>SURVIVAL<tspan fill={P.amber} dx="8">LAB</tspan></text>
        <text x="71" y="56" fontFamily={FONT} fontWeight="600" fontSize="9.5" letterSpacing="4" textLength="120" lengthAdjust="spacingAndGlyphs" fill={P.grey3}>30 DAYS AFTER</text>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 640 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Survival Lab — 30 Days After">
      <Emblem x={262} y={0} s={1.8} />
      <text x="320" y="158" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="54" letterSpacing="9" textLength="500" lengthAdjust="spacingAndGlyphs" fill={P.bone}>
        SURVIVAL<tspan fill={P.amber} dx="18">LAB</tspan>
      </text>
      <path d="M120,184H206M434,184H520" stroke={P.copper} strokeWidth="1.5" opacity="0.7" />
      <text x="320" y="189" textAnchor="middle" fontFamily={FONT} fontWeight="600" fontSize="15" letterSpacing="7" textLength="210" lengthAdjust="spacingAndGlyphs" fill={P.grey3}>30 DAYS AFTER</text>
    </svg>
  );
}
