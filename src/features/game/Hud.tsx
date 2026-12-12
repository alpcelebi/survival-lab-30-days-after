import { House, MapPin, Moon, Save, Sun } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { chapterOf } from '../../game/balance/config';
import { chapterTitlesOf } from '../../game/engine/game';
import { totalDaysOf } from '../../game/scenarios/scenarios';
import { LOCATIONS } from '../../game/world/locations';
import { STAT_KEYS } from '../../game/models/types';
import { StatMeter } from '../../components/StatMeter';
import { WEATHER_ICON } from '../../components/icons';
import { usePulse } from '../../components/hooks';

/** Compact top HUD: day/chapter, location, time of day, weather, five meters, autosave indicator. */
export function Hud({ onMenu }: { onMenu: () => void }) {
  const { state, lastSavedAt } = useGame();
  const { t, L } = useT();
  const saved = usePulse(lastSavedAt);
  if (!state) return null;
  const total = totalDaysOf(state);
  const chapter = chapterOf(state.day, total);
  const night = state.phase === 'night';
  const WIcon = WEATHER_ICON[state.weather];
  const chapterTitle = L(chapterTitlesOf(state)[chapter - 1]).replace(/^.*?—\s*/, '');
  return (
    <header className="hud">
      <div className="hud__row">
        <div className="hud__day">
          <span className="hud__day-num">{t('common.dayOf', { n: state.day, total })}</span>
          <span className="hud__chapter"><span className="hud__chapter-n">{t('hud.chapter', { n: chapter })}</span><span className="hud__chapter-t"> · {chapterTitle}</span></span>
        </div>
        <div className="hud__loc" title={t('hud.location')}>
          <MapPin aria-hidden="true" />
          <span className="sr-only">{t('hud.location')}: </span>
          <span className="hud__loc-name">{L(LOCATIONS[state.location].name)}</span>
        </div>
        <div className="hud__env">
          <span className={`hud__time${night ? ' is-night' : ''}`} title={night ? t('phase.nightTime') : t('phase.dayTime')}>
            {night ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            <span className="hud__env-text">{t(`phase.${state.phase}`)}</span>
          </span>
          <span className="hud__weather" title={t(`weather.${state.weather}.desc`)}>
            <WIcon aria-hidden="true" />
            <span className="sr-only">{t('weather.label')}: </span>
            <span className="hud__env-text">{t(`weather.${state.weather}`)}</span>
          </span>
        </div>
        <span className={`hud__saved${saved ? ' is-on' : ''}`} aria-hidden={!saved}>
          <Save aria-hidden="true" />{t('notice.saved')}
        </span>
        <span className="sr-only" role="status" aria-live="polite">{saved ? t('notice.savedAria') : ''}</span>
        <button type="button" className="icon-btn hud__menu" onClick={onMenu} aria-label={t('hud.menu')} title={t('nav.menu')}>
          <House aria-hidden="true" />
        </button>
      </div>
      <div className="hud__meters" role="group" aria-label={t('stat.groupAria')}>
        {STAT_KEYS.map((k) => <StatMeter key={k} stat={k} value={state.stats[k]} />)}
      </div>
    </header>
  );
}
