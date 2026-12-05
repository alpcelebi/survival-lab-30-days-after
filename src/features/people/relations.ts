import type { TKey } from '../../locales/i18n';

/** Relationship as words only — never raw numbers or hidden flags. */
export function relWord(rel: number): TKey {
  if (rel <= -40) return 'rel.hostile';
  if (rel <= -10) return 'rel.distrustful';
  if (rel < 15) return 'rel.neutral';
  if (rel < 45) return 'rel.friendly';
  return 'rel.close';
}
