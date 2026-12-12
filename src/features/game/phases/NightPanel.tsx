import { ArrowRight, Moon, NotebookPen, ShieldCheck, Skull, Trophy } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT } from '../../../locales/i18n';
import { ACHIEVEMENTS } from '../../../game/achievements/achievements';
import { Badge } from '../../../assets/art';
import { WEATHER_ICON } from '../../../components/icons';
import { useActionLock } from '../../../components/hooks';
import { StatDeltaList } from '../Deltas';

export function NightPanel() {
  const { state, nextDay } = useGame();
  const { t, L } = useT();
  const lock = useActionLock(state?.phase, 4000);
  const n = state?.lastNight;
  if (!state || !n) return null;
  const W = WEATHER_ICON[n.nextWeather];
  const hc = n.healthChange;
  const hasConsumed = Object.values(n.consumed).some((v) => v);
  const hasGained = Object.values(n.gained).some((v) => v);
  return (
    <section className="phase phase--night" aria-labelledby="night-h">
      <p className="kicker"><Moon aria-hidden="true" />{t('phase.night')}</p>
      <h2 id="night-h" className="phase__title" tabIndex={-1} data-phase-heading>{t('night.title', { n: n.day })}</h2>
      <p className="phase__lead">{t('night.lead')}</p>

      {n.threat && (
        <div className={`threat-card${n.threat.repelled ? ' is-repelled' : ''}`} role="status">
          <h3 className="threat-card__title">{n.threat.repelled ? <ShieldCheck aria-hidden="true" /> : <Skull aria-hidden="true" />}{t(n.threat.repelled ? 'night.threatRepelled' : 'night.threat')}</h3>
          <p>{L(n.threat.text)}</p>
        </div>
      )}

      <div className="outcome__grid">
        <div className="result-block">
          <h3 className="label">{t('night.consumed')}</h3>
          {hasConsumed ? <StatDeltaList delta={n.consumed} invert /> : <p className="muted">{t('night.nothing')}</p>}
        </div>
        <div className="result-block">
          <h3 className="label">{t('night.gained')}</h3>
          {hasGained ? <StatDeltaList delta={n.gained} /> : <p className="muted">{t('night.nothing')}</p>}
        </div>
        <div className="result-block">
          <h3 className="label">{t('night.health')}</h3>
          <p className={`big-num ${hc > 0 ? 'is-up' : hc < 0 ? 'is-down' : ''}`}>{hc > 0 ? `+${hc}` : hc < 0 ? `−${-hc}` : '±0'}</p>
        </div>
        <div className="result-block">
          <h3 className="label">{t('night.shelter')}</h3>
          <p className={`big-num ${n.shelterAfter < n.shelterBefore ? 'is-down' : ''}`}>
            {n.shelterBefore}% <span aria-hidden="true">→</span><span className="sr-only">→</span> {n.shelterAfter}%
          </p>
        </div>
        <div className="result-block result-block--wide">
          <h3 className="label">{t('weather.tomorrow')}</h3>
          <p className="info-card__value"><W aria-hidden="true" />{t(`weather.${n.nextWeather}`)}</p>
          <p className="info-card__hint">{t(`weather.${n.nextWeather}.desc`)}</p>
        </div>
      </div>

      {n.notes.filter((x) => x !== n.threat?.text && x.en !== n.threat?.text.en).length > 0 && (
        <div className="result-block">
          <h3 className="label"><NotebookPen aria-hidden="true" />{t('night.notes')}</h3>
          <ul className="plain-list notes-list">{n.notes.filter((x) => x.en !== n.threat?.text.en).map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
        </div>
      )}
      {n.achievements.length > 0 && (
        <div className="result-block">
          <h3 className="label"><Trophy aria-hidden="true" />{t('outcome.achievements')}</h3>
          <ul className="plain-list">
            {n.achievements.map((id) => {
              const a = ACHIEVEMENTS.find((x) => x.id === id);
              return a ? <li key={id} className="ach-line"><Badge id={a.badge} className="ach-line__badge" />{L(a.name)}</li> : null;
            })}
          </ul>
        </div>
      )}

      <div className="phase__actions">
        <button type="button" className="btn btn--primary btn--lg btn--block" disabled={lock.busy} onClick={() => lock.run(nextDay)} data-sfx="none">
          {t('night.next', { n: state.day + 1 })}<ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
