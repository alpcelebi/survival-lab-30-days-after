/** Item icons: 64x64, consistent bone line-work over muted fills, readable at 40px. Original SVG. */
import type { ReactNode } from 'react';
import type { ItemId } from '../../game/models/types';
import { P } from './primitives';

const O = P.olive2, C = P.copper, A = P.amber, B = P.bone, S = '#7d827c', D = '#2c2f29', R = P.red, W = '#6f8a8e';

const ICONS: Record<ItemId, ReactNode> = {
  cannedFood: <g><path d="M16,18v30c0,4 32,4 32,0v-30" fill={S} /><ellipse cx="32" cy="18" rx="16" ry="5" fill={D} /><path d="M16,26c0,4 32,4 32,0v14c0,4 -32,4 -32,0Z" fill={C} stroke="none" /><path d="M16,18v30c0,4 32,4 32,0v-30" fill="none" /><ellipse cx="32" cy="18" rx="16" ry="5" fill="none" /><path d="M26,17h10" /><path d="M24,33h16" stroke={D} /></g>,
  energyBar: <g transform="rotate(-30 32 32)"><path d="M10,24h44v16h-44Z" fill={O} /><path d="M10,24l-4,4l4,4l-4,4l4,4M54,24l4,4l-4,4l4,4l-4,4" fill="none" /><path d="M22,24v16" /><path d="M28,30h18" stroke={A} /></g>,
  driedFruit: <g><path d="M18,20h28l4,32c0,4 -36,4 -36,0Z" fill={O} /><path d="M16,14h32v8h-32Z" fill={S} /><circle cx="28" cy="38" r="6" fill={C} /><circle cx="38" cy="42" r="5" fill={A} /><path d="M28,34v8M24,38h8" stroke={D} strokeWidth="1.5" /></g>,
  waterBottle: <g><path d="M26,8h12v6h-12Z" fill={W} /><path d="M26,14c-6,6 -8,8 -8,14v24c0,4 28,4 28,0v-24c0,-6 -2,-8 -8,-14Z" fill="#3a4a4c" /><path d="M18,32h28v20c0,4 -28,4 -28,0Z" fill={W} stroke="none" /><path d="M26,14c-6,6 -8,8 -8,14v24c0,4 28,4 28,0v-24c0,-6 -2,-8 -8,-14Z" fill="none" /><path d="M24,38v10" stroke="#cfe0e0" /></g>,
  waterPack: <g><path d="M12,20h40v34h-40Z" fill={W} /><path d="M20,20v-8h24v8M28,12v-4h8v4" fill="none" /><path d="M12,30h40M22,38l20,10M42,38l-20,10" stroke={D} /><path d="M12,20h40v34h-40Z" fill="none" /></g>,
  purifyTabs: <g><rect x="12" y="14" width="40" height="36" rx="4" fill={S} />{[0, 1, 2].map((i) => [0, 1].map((j) => <circle key={`${i}${j}`} cx={22 + i * 10} cy={26 + j * 12} r="4" fill={i + j === 3 ? D : '#e8eef0'} />))}<path d="M12,52l6,-4M52,14l-6,4" /></g>,
  firstAid: <g><rect x="10" y="18" width="44" height="34" rx="4" fill="#d8cfb8" stroke={B} /><path d="M24,18v-6h16v6" fill="none" /><path d="M28,26h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill={R} stroke="none" /></g>,
  bandage: <g><circle cx="26" cy="28" r="14" fill="#e8e2cc" /><circle cx="26" cy="28" r="5" fill={D} /><path d="M38,36c6,4 10,8 16,16l-8,4c-4,-6 -8,-10 -14,-14" fill="#e8e2cc" /><path d="M30,16a14,14 0 0,1 8,6" stroke={S} /></g>,
  painkillers: <g><rect x="18" y="20" width="24" height="32" rx="3" fill={C} /><path d="M16,12h28v8h-28Z" fill="#e8e2cc" /><path d="M22,30h16v12h-16Z" fill="#e8e2cc" stroke="none" /><path d="M46,46l8,-8a4,4 0 0,1 6,6l-8,8a4,4 0 0,1 -6,-6ZM50,42l6,6" fill="#e8e2cc" /></g>,
  flashlight: <g><path d="M8,26h28l8,-6v24l-8,-6h-28Z" fill={S} /><path d="M44,20l14,-8v40l-14,-8" fill={A} opacity="0.5" stroke="none" /><path d="M44,20v24" /><path d="M14,26v12M20,26v12" stroke={D} /><circle cx="28" cy="32" r="3" fill={R} /></g>,
  batteries: <g><rect x="12" y="18" width="16" height="34" rx="3" fill={O} /><rect x="36" y="18" width="16" height="34" rx="3" fill={C} /><path d="M17,14h6v4h-6ZM41,14h6v4h-6Z" fill={S} /><path d="M20,26v6M17,29h6M44,26v6M41,29h6" /></g>,
  radio: <g><rect x="14" y="20" width="36" height="34" rx="4" fill={O} /><path d="M40,20l8,-14" /><circle cx="48" cy="6" r="2" fill={B} /><path d="M20,28h12M20,34h12M20,40h12M20,46h12" stroke={D} strokeWidth="2.5" /><circle cx="42" cy="34" r="5" fill={A} /><path d="M38,46h8" /></g>,
  blanket: <g><path d="M10,22h44v10h-44ZM12,32h40v10h-40ZM10,42h44v10h-44Z" fill={O} /><path d="M10,22h44v10h-44ZM12,32h40v10h-40ZM10,42h44v10h-44Z" fill="none" /><path d="M16,27h32M16,47h32" stroke={C} strokeDasharray="4 3" /></g>,
  backpack: <g><path d="M18,20c0,-10 28,-10 28,0v30c0,4 -28,4 -28,0Z" fill={O} /><path d="M26,12c0,-6 12,-6 12,0" fill="none" /><path d="M22,32h20v12h-20Z" fill="#5a6248" /><path d="M18,28h28M32,32v4" /><path d="M14,30v16M50,30v16" stroke={S} strokeWidth="4" /></g>,
  raincoat: <g><path d="M24,10c4,-4 12,-4 16,0l6,10l8,30h-12v6h-20v-6h-12l8,-30Z" fill="#6b7a5a" /><path d="M24,10c-2,10 18,10 16,0" fill={D} /><path d="M32,18v38M28,30h0M28,40h0" /><path d="M14,46l8,-24M50,46l-8,-24" stroke={D} /></g>,
  boots: <g><path d="M18,10h16v28l16,6c4,2 6,6 6,10h-38Z" fill="#5a4632" /><path d="M18,48h38v6h-38Z" fill={D} /><path d="M22,18h8M22,24h8M22,30h8" stroke={A} /></g>,
  rope: <g><ellipse cx="32" cy="34" rx="20" ry="14" fill="none" stroke={C} strokeWidth="6" /><ellipse cx="32" cy="34" rx="12" ry="8" fill="none" stroke={A} strokeWidth="5" /><path d="M48,42c6,6 8,10 6,16" stroke={C} strokeWidth="5" fill="none" /><ellipse cx="32" cy="34" rx="20" ry="14" fill="none" strokeWidth="1.2" /></g>,
  multitool: <g transform="rotate(-25 32 32)"><rect x="10" y="26" width="40" height="12" rx="5" fill={S} /><path d="M46,28l14,-6l-2,8ZM12,28l-6,-10l6,2Z" fill="#cfd6d2" /><circle cx="16" cy="32" r="2" fill={D} /><circle cx="44" cy="32" r="2" fill={D} /><path d="M20,32h20" stroke={D} /></g>,
  repairKit: <g><path d="M8,26h48v26h-48Z" fill={R} opacity="0.85" /><path d="M24,26v-8h16v8" fill="none" /><path d="M8,34h48" /><path d="M28,32h8v6h-8Z" fill={B} /><path d="M8,26h48v26h-48Z" fill="none" /></g>,
  cityMap: <g><path d="M8,14l16,-4l16,4l16,-4v40l-16,4l-16,-4l-16,4Z" fill="#bfb49a" /><path d="M24,10v40M40,14v40" stroke={S} /><path d="M14,40c8,-4 10,-14 18,-12s10,-10 18,-12" stroke={R} strokeDasharray="3 3" fill="none" /><path d="M8,14l16,-4l16,4l16,-4v40l-16,4l-16,-4l-16,4Z" fill="none" /></g>,
  compass: <g><circle cx="32" cy="34" r="20" fill={C} /><circle cx="32" cy="34" r="15" fill={D} /><path d="M32,20l5,14l-5,14l-5,-14Z" fill="#e8e2cc" stroke="none" /><path d="M32,20l5,14h-10Z" fill={R} stroke="none" /><path d="M28,12h8v4h-8Z" fill={C} /><circle cx="32" cy="34" r="20" fill="none" /></g>,
  journal: <g><rect x="14" y="10" width="34" height="44" rx="3" fill="#5a4632" /><path d="M18,10v44" stroke={D} /><path d="M40,10v44" stroke={C} strokeWidth="4" /><path d="M24,22h12M24,28h10" stroke={B} /><path d="M50,14l6,6l-16,30l-6,2l0,-6Z" fill={A} /></g>,
  accessCard: <g><path d="M32,4v14" stroke={R} strokeWidth="3" /><rect x="12" y="18" width="40" height="30" rx="4" fill="#d8cfb8" /><rect x="18" y="26" width="10" height="8" rx="1" fill={A} /><path d="M32,28h14M32,34h10M18,42h28" stroke={S} /><path d="M28,18h8v-4h-8Z" fill={S} /></g>,
  shelterKey: <g><circle cx="20" cy="24" r="10" fill={C} /><circle cx="20" cy="24" r="4" fill={D} /><path d="M28,30l22,22M40,42l-6,6M46,48l-4,4" stroke={C} strokeWidth="5" /><path d="M28,30l22,22" strokeWidth="1.2" /><path d="M34,10h18l4,6l-4,6h-18Z" fill="#d8cfb8" /></g>,
  radioPart: <g><rect x="12" y="14" width="40" height="36" rx="2" fill="#3f5a46" /><path d="M18,14v-6M26,14v-6M34,14v-6M42,14v-6M18,50v6M26,50v6M34,50v6M42,50v6" stroke={C} /><rect x="22" y="24" width="20" height="16" fill={D} /><path d="M16,20h6M42,46h6M16,44c8,0 6,-8 12,-8" stroke={A} fill="none" /></g>,
  communityToken: <g><circle cx="32" cy="32" r="22" fill={C} /><circle cx="32" cy="32" r="17" fill="none" stroke={D} strokeWidth="1.5" /><path d="M28,20h8v4h-8ZM26,24h12l2,4v12l-2,4h-12l-2,-4v-12Z" fill={D} stroke="none" /><rect x="28" y="28" width="8" height="12" rx="2" fill={A} stroke="none" /><circle cx="32" cy="32" r="22" fill="none" /></g>,
  evacDocument: <g><path d="M14,8h26l10,10v38h-36Z" fill="#e8e2cc" /><path d="M40,8v10h10" fill="none" /><path d="M20,22h16M20,28h22M20,34h18" stroke={S} /><circle cx="38" cy="46" r="7" fill="none" stroke={R} strokeWidth="3" /><path d="M34,46h8" stroke={R} strokeWidth="2" /></g>,
  photograph: <g transform="rotate(-8 32 32)"><rect x="12" y="10" width="40" height="46" fill="#e8e2cc" /><rect x="16" y="14" width="32" height="30" fill={W} /><path d="M16,44v-8l8,-6l10,8l6,-4l8,6v4Z" fill={O} stroke="none" /><circle cx="26" cy="26" r="3" fill={D} stroke="none" /><circle cx="36" cy="28" r="3" fill={D} stroke="none" /><path d="M24,30h4v10h-4ZM34,32h4v8h-4Z" fill={D} stroke="none" /></g>,
  evacMap: <g><path d="M8,14l16,-4l16,4l16,-4v40l-16,4l-16,-4l-16,4Z" fill="#bfb49a" /><path d="M40,14v40M24,10v40" stroke={S} /><path d="M36,40c6,4 10,6 18,6v8h-14Z" fill={W} stroke="none" /><path d="M12,22c10,2 16,8 20,14s6,8 10,8" stroke={R} strokeWidth="3" fill="none" /><path d="M42,40l6,6M48,40l-6,6" stroke={R} strokeWidth="3" /><path d="M8,14l16,-4l16,4l16,-4v40l-16,4l-16,-4l-16,4Z" fill="none" /></g>,
};

export function ItemIcon({ id, className }: { id: ItemId; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-icon={id}>
      <g stroke={B} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">{ICONS[id] ?? ICONS.journal}</g>
    </svg>
  );
}
