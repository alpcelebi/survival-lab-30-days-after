/** Achievement badges: copper/amber emblems with unique glyphs, 96x96. Locked = desaturated + padlock. Original SVG. */
import { useId, type ReactNode } from 'react';
import { P } from './primitives';

export const BADGE_IDS = [
  'first_night', 'five_days', 'resourceful', 'explorer', 'helping_hand', 'trusted_companion', 'storm_ready', 'radio_restored',
  'community_member', 'never_give_up', 'against_all_odds', 'collector', 'guardian', 'independent', 'evacuation_complete',
  'thirty_days', 'nightmare_survivor', 'hidden_truth', 'multiple_endings', 'new_beginning', 'home_is_people', 'static', 'all_locations',
] as const;
export type BadgeId = (typeof BADGE_IDS)[number];

type Shape = 'shield' | 'hex' | 'round' | 'star' | 'diamond';
const SHAPES: Record<Shape, string> = {
  shield: 'M48,6L84,18V46C84,68 66,82 48,90C30,82 12,68 12,46V18Z',
  hex: 'M48,5L85,26V70L48,91L11,70V26Z',
  round: 'M48,6a42,42 0 1,0 0.1,0Z',
  star: 'M48,4L59,20L78,15L76,34L92,46L76,58L78,77L59,72L48,90L37,72L18,77L20,58L4,46L20,34L18,15L37,20Z',
  diamond: 'M48,4L90,48L48,92L6,48Z',
};

const G = (d: string, extra?: ReactNode) => <g><path d={d} />{extra}</g>;
const BADGES: Record<BadgeId, { shape: Shape; glyph: ReactNode }> = {
  first_night: { shape: 'round', glyph: G('M54,30a18,18 0 1,0 12,26a14,14 0 1,1 -12,-26Z', <path d="M30,30h0.1M36,22h0.1M26,44h0.1" strokeWidth="4" />) },
  five_days: { shape: 'hex', glyph: G('M32,32v32M40,32v32M48,32v32M56,32v32M26,58L64,38') },
  resourceful: { shape: 'shield', glyph: G('M28,40h40v24h-40ZM28,48h40M44,40v8M40,32h16v8', <path d="M34,56h8" />) },
  explorer: { shape: 'star', glyph: G('M48,24L54,46L48,72L42,46ZM24,48L46,42L72,48L46,54Z', <circle cx="48" cy="48" r="4" />) },
  helping_hand: { shape: 'round', glyph: G('M30,56c6,-2 10,-8 16,-8h12c4,0 4,6 0,6h-10M30,64l8,4h16l16,-12c3,-3 -1,-7 -4,-5l-10,7M44,40a6,6 0 1,0 0.1,0') },
  trusted_companion: { shape: 'shield', glyph: G('M38,36a6,6 0 1,0 0.1,0M58,36a6,6 0 1,0 0.1,0M30,64v-10c0,-8 16,-8 16,0v10M50,64v-10c0,-8 16,-8 16,0v10M46,54h4') },
  storm_ready: { shape: 'diamond', glyph: G('M52,22L36,50h12L42,74L62,42H50Z') },
  radio_restored: { shape: 'hex', glyph: G('M48,40L40,70M48,40L56,70M43,58h10M48,40v-4', <path d="M36,32a16,16 0 0,1 24,0M30,26a24,24 0 0,1 36,0" fill="none" />) },
  community_member: { shape: 'round', glyph: G('M44,26h8v4h-8ZM40,30h16l3,5v22l-3,5h-16l-3,-5v-22Z', <rect x="43" y="37" width="10" height="18" rx="2" />) },
  never_give_up: { shape: 'star', glyph: G('M48,24C56,36 62,42 58,56C56,64 40,66 38,56C34,46 44,42 46,32C50,40 52,44 48,24Z') },
  against_all_odds: { shape: 'diamond', glyph: G('M24,66L40,38L48,50L58,32L72,66ZM58,32v-8l8,3l-8,3') },
  collector: { shape: 'shield', glyph: G('M36,36c0,-10 24,-10 24,0v26c0,3 -24,3 -24,0ZM42,30c0,-6 12,-6 12,0M40,46h16v8h-16Z') },
  guardian: { shape: 'shield', glyph: G('M40,32a5,5 0 1,0 0.1,0M34,66v-18c0,-6 14,-6 14,0v18M58,46a4,4 0 1,0 0.1,0M54,66v-10c0,-5 10,-5 10,0v10M46,50l10,4') },
  independent: { shape: 'hex', glyph: G('M48,28a6,6 0 1,0 0.1,0M42,70l2,-24h8l2,24M40,46l-4,12M56,46l4,12', <path d="M26,70h44" />) },
  evacuation_complete: { shape: 'round', glyph: G('M24,56h48l-8,10h-32ZM34,56v-12h22v12M42,44v-10h8', <path d="M22,72q6,-4 12,0t12,0t12,0t12,0" fill="none" />) },
  thirty_days: { shape: 'star', glyph: <text x="48" y="58" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="28" stroke="none" fillOpacity="1">30</text> },
  nightmare_survivor: { shape: 'diamond', glyph: G('M28,48c8,-12 32,-12 40,0c-8,12 -32,12 -40,0Z', <><circle cx="48" cy="48" r="6" /><path d="M30,30l36,36" /></>) },
  hidden_truth: { shape: 'hex', glyph: G('M48,30a10,10 0 0,1 6,18l4,18h-20l4,-18a10,10 0 0,1 6,-18Z') },
  multiple_endings: { shape: 'star', glyph: G('M48,70V50M48,50L34,32M48,50L62,32M48,50V28', <><circle cx="34" cy="30" r="3" /><circle cx="62" cy="30" r="3" /><circle cx="48" cy="26" r="3" /></>) },
  new_beginning: { shape: 'round', glyph: G('M24,62h48M32,62a16,16 0 0,1 32,0M48,40v-8M34,46l-5,-5M62,46l5,-5', <path d="M48,62v-8c0,-6 6,-8 10,-8c0,6 -4,8 -10,8" />) },
  home_is_people: { shape: 'shield', glyph: G('M28,48L48,30L68,48M34,44v22h28v-22', <path d="M48,62l-8,-8a4,4 0 0,1 8,-4a4,4 0 0,1 8,4Z" />) },
  static: { shape: 'diamond', glyph: G('M22,48l6,-10l6,20l6,-26l6,30l6,-22l6,16l6,-8l6,4') },
  all_locations: { shape: 'hex', glyph: G('M48,70c-10,-12 -16,-20 -16,-28a16,16 0 0,1 32,0c0,8 -6,16 -16,28Z', <circle cx="48" cy="42" r="5" />) },
};

export function Badge({ id, locked, className }: { id: string; locked?: boolean; className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const b = BADGES[id as BadgeId] ?? { shape: 'round' as Shape, glyph: G('M40,40h16v16h-16Z') };
  const rim = locked ? '#5d625c' : P.copper, hi = locked ? '#80857d' : P.amber, inner = locked ? '#22241f' : '#2a2018', ink = locked ? '#6e706a' : P.flame;
  return (
    <svg className={className} viewBox="0 0 96 96" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-badge={id} data-locked={locked ? 'true' : undefined}>
      <defs>
        <linearGradient id={`${u}m`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={hi} /><stop offset="0.5" stopColor={rim} /><stop offset="1" stopColor={locked ? '#3a3d38' : '#6b4320'} /></linearGradient>
      </defs>
      <path d={SHAPES[b.shape]} fill={`url(#${u}m)`} />
      <path d={SHAPES[b.shape]} fill={inner} transform="translate(48 48) scale(0.8) translate(-48 -48)" />
      <path d={SHAPES[b.shape]} fill="none" stroke={hi} strokeOpacity="0.5" strokeWidth="1.5" transform="translate(48 48) scale(0.72) translate(-48 -48)" />
      <g fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity={locked ? 0.55 : 1}>
        <g fill={ink} fillOpacity="0.18">{b.glyph}</g>
      </g>
      {b.shape === 'round' || b.shape === 'star' ? null : <path d="M20,18l8,2" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />}
      {locked && <g>
        <rect x="58" y="62" width="26" height="22" rx="4" fill="#1a1c19" stroke="#a3a69c" strokeWidth="2" />
        <path d="M63,62v-6a8,8 0 0,1 16,0v6" fill="none" stroke="#a3a69c" strokeWidth="3" />
        <circle cx="71" cy="72" r="3" fill="#a3a69c" />
      </g>}
    </svg>
  );
}
