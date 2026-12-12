import { Backpack, CircleCheck, Sunrise, TriangleAlert } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT, type TKey } from '../../../locales/i18n';
import { WEATHER, chapterOf, isChapterStart } from '../../../game/balance/config';
import { chapterTitlesOf } from '../../../game/engine/game';
import { SCENARIOS, totalDaysOf } from '../../../game/scenarios/scenarios';
import { capacityOf, loadOf } from '../../../game/engine/inventory';
import { STAT_KEYS, type GameState, type ItemId } from '../../../game/models/types';
import { ITEMS } from '../../../game/items/items';
import type { PanelId } from '../GameNav';
import { ChapterArt, SceneArt } from '../../../assets/art';
import { WEATHER_ICON } from '../../../components/icons';
import { statLevel } from '../../../components/StatMeter';
import { useActionLock } from '../../../components/hooks';
import { ShelterSummary } from './ShelterSummary';

interface Warn { key: TKey; vars?: Record<string, string | number>; level: 'critical' | 'low' }

function warningsFor(s: GameState, t: (k: TKey, v?: Record<string, string | number>) => string): Warn[] {
  const out: Warn[] = [];
  for (const k of STAT_KEYS) {
    const lvl = statLevel(s.stats[k]);
    if (lvl !== 'ok') out.push({ key: lvl === 'critical' ? 'warn.critical' : 'warn.low', vars: { stat: t(`stat.${k}`) }, level: lvl });
  }
  if (s.shelter.id === 'none') out.push({ key: 'warn.noShelter', level: 'critical' });
  else if (s.shelter.condition < 30) out.push({ key: 'warn.shelterBad', vars: { n: s.shelter.condition }, level: s.shelter.condition < 15 ? 'critical' : 'low' });
  if (WEATHER[s.weather].severity >= 2) out.push({ key: 'warn.weather', vars: { weather: t(`weather.${s.weather}`) }, level: 'low' });
  if (loadOf(s.inventory) >= capacityOf(s) - 2) out.push({ key: 'warn.heavy', level: 'low' });
  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === 'critical' ? -1 : 1));
}

/** True when the player carries a usable item that would raise a low stat. */
function hasHelpfulSupplies(s: GameState): boolean {
  const low = STAT_KEYS.filter((k) => statLevel(s.stats[k]) !== 'ok');
  return (Object.keys(s.inventory) as ItemId[]).some((id) => {
    const use = ITEMS[id]?.use?.stats;
    return (s.inventory[id] ?? 0) > 0 && !!use && low.some((k) => (use[k] ?? 0) > 0);
  });
}

export function MorningPanel({ onInspect }: { onInspect: (p: PanelId) => void }) {
  const { state, beginDay } = useGame();
  const { t, L } = useT();
  const lock = useActionLock(state?.phase, 4000);
  if (!state) return null;
  const total = totalDaysOf(state);
  const chapter = chapterOf(state.day, total);
  const chapterStart = isChapterStart(state.day, total);
  const warns = warningsFor(state, t);
  const WIcon = WEATHER_ICON[state.weather];
  const left = total - state.day;

  return (
    <section className="phase phase--morning" aria-labelledby="morning-h">
      {chapterStart && (
        <div className="chapter-card">
          {(state.scenario ?? 'city') === 'city' ? <ChapterArt chapter={chapter} className="chapter-card__art" /> : <span className="chapter-card__art"><SceneArt id={SCENARIOS[state.scenario].scene} weather={state.weather} /></span>}
          <div className="chapter-card__text">
            <span className="kicker">{t('chapter.begins')}</span>
            <p className="chapter-card__title">{L(chapterTitlesOf(state)[chapter - 1])}</p>
          </div>
        </div>
      )}
      <p className="kicker"><Sunrise aria-hidden="true" />{t('phase.morning')}</p>
      <h2 id="morning-h" className="phase__title" tabIndex={-1} data-phase-heading>{t('morning.title', { n: state.day })}</h2>
      <p className="phase__lead">{t('morning.lead')} {left > 0 ? t('morning.daysLeft', { n: left }) : t('morning.lastDay')}</p>

      <div className="status-grid">
        <div className="info-card">
          <span className="label">{t('weather.today')}</span>
          <p className="info-card__value"><WIcon aria-hidden="true" />{t(`weather.${state.weather}`)}</p>
          <p className="info-card__hint">{t(`weather.${state.weather}.desc`)}</p>
        </div>
        <ShelterSummary />
      </div>

      <div className="warn-box" aria-labelledby="warn-h">
        <h3 id="warn-h" className="label">{t('morning.warnings')}</h3>
        {warns.length ? (
          <ul className="warn-list">
            {warns.map((w, i) => (
              <li key={i} className={`warn warn--${w.level}`}>
                <TriangleAlert aria-hidden="true" />
                <span>{t(w.key, w.vars)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="warn warn--ok"><CircleCheck aria-hidden="true" />{t('morning.noWarnings')}</p>
        )}
        {hasHelpfulSupplies(state) && (
          <div className="supply-hint">
            <p>{t('warn.useSupplies')}</p>
            <button type="button" className="btn btn--secondary btn--sm" onClick={() => onInspect('inventory')}>
              <Backpack aria-hidden="true" />{t('warn.openInventory')}
            </button>
          </div>
        )}
      </div>

      <div className="phase__actions">
        <button type="button" className="btn btn--primary btn--lg btn--block" disabled={lock.busy} onClick={() => lock.run(beginDay)}>
          {t('morning.begin')}
        </button>
      </div>
    </section>
  );
}
