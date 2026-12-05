import { useCallback, useMemo } from 'react';
import { useGame } from '../hooks/useGame';
import type { Lang, Loc } from '../game/models/types';
import en, { type TKey } from './en';
import tr from './tr';

export type { TKey };
export const DICTS = { en, tr } as const;
export type Vars = Record<string, string | number>;

/** Pure translator (usable outside React, e.g. for the share card). */
export function translate(lang: Lang, key: TKey, vars?: Vars): string {
  const raw = (DICTS[lang] as Record<string, string>)[key] ?? (en as Record<string, string>)[key] ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export const locText = (lang: Lang, l: Loc | null | undefined): string => (l ? l[lang] || l.en : '');

/** Locale for Intl formatting. */
export const intlLocale = (lang: Lang) => (lang === 'tr' ? 'tr-TR' : 'en-GB');

export function useT() {
  const { settings } = useGame();
  const lang = settings.lang;
  const t = useCallback((key: TKey, vars?: Vars) => translate(lang, key, vars), [lang]);
  const L = useCallback((l: Loc | null | undefined) => locText(lang, l), [lang]);
  return useMemo(() => ({ t, L, lang }), [t, L, lang]);
}
