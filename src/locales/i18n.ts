import { useCallback, useMemo } from 'react';
import { useGame } from '../hooks/useGame';
import type { Lang, Loc, ScenarioId } from '../game/models/types';
import { SCENARIO_TEXT } from './scenarioText';
import en, { type TKey } from './en';
import tr from './tr';

export type { TKey };
export const DICTS = { en, tr } as const;
export type Vars = Record<string, string | number>;

/** Pure translator (usable outside React, e.g. for the share card). */
export function translate(lang: Lang, key: TKey, vars?: Vars, scenario?: ScenarioId): string {
  const over = scenario ? SCENARIO_TEXT[scenario]?.[key] : undefined;
  const raw = (over ? over[lang] || over.en : undefined) ?? (DICTS[lang] as Record<string, string>)[key] ?? (en as Record<string, string>)[key] ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export const locText = (lang: Lang, l: Loc | null | undefined): string => (l ? l[lang] || l.en : '');

/** Locale for Intl formatting. */
export const intlLocale = (lang: Lang) => (lang === 'tr' ? 'tr-TR' : 'en-GB');

/** Translator bound to the UI language and (by default) the active campaign's scenario. */
export function useT(scenarioOverride?: ScenarioId) {
  const { settings, state } = useGame();
  const lang = settings.lang;
  const scenario = scenarioOverride ?? state?.scenario;
  const t = useCallback((key: TKey, vars?: Vars) => translate(lang, key, vars, scenario), [lang, scenario]);
  const L = useCallback((l: Loc | null | undefined) => locText(lang, l), [lang]);
  return useMemo(() => ({ t, L, lang, scenario }), [t, L, lang, scenario]);
}
