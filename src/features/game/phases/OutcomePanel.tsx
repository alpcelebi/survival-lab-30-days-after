import { useEffect, useRef } from 'react';
import { ArrowRight, Compass, HeartHandshake, MapPin, ShieldAlert, Trophy } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT } from '../../../locales/i18n';
import { EVENT_MAP } from '../../../game/events';
import { ACHIEVEMENTS } from '../../../game/achievements/achievements';
import { CHARACTERS } from '../../../game/characters/characters';
import { LOCATIONS } from '../../../game/world/locations';
import type { CharacterId } from '../../../game/models/types';
import { Badge } from '../../../assets/art';
import { audio } from '../../../services/audio/audio';
import { useActionLock } from '../../../components/hooks';
import { ItemDeltaList, StatDeltaList } from '../Deltas';

export function OutcomePanel() {
  const { state, continueOutcome } = useGame();
  const { t, L } = useT();
  const lock = useActionLock(state?.phase, 4000);
  const o = state?.lastOutcome;
  const played = useRef<string | null>(null);

  // Sound cues, once per outcome.
  useEffect(() => {
    if (!o) return;
    const key = `${o.eventId}:${o.choiceId}:${state?.day}`;
    if (played.current === key) return;
    played.current = key;
    const vals = Object.values(o.statDelta).filter((v): v is number => typeof v === 'number');
    const neg = vals.some((v) => v < 0) || o.failed;
    const pos = vals.some((v) => v > 0);
    if (neg) audio.sfx('loss'); else if (pos) audio.sfx('gain');
    if (Object.values(o.itemDelta).some((v) => (v ?? 0) > 0)) window.setTimeout(() => audio.sfx('pickup'), 260);
  }, [o, state?.day]);

  if (!state || !o) return null;
  const ev = EVENT_MAP[o.eventId];
  const choice = ev?.choices.find((c) => c.id === o.choiceId);
  const rels = (Object.keys(o.relDelta) as CharacterId[]).filter((k) => (o.relDelta[k] ?? 0) !== 0);
  const hasStats = Object.values(o.statDelta).some((v) => v);
  const hasItems = Object.values(o.itemDelta).some((v) => v);
  const nothing = !hasStats && !hasItems && !rels.length && !o.discovered.length && !o.learned.length && !o.achievements.length;

  return (
    <section className={`phase phase--outcome${o.failed ? ' is-failed' : ''}`} aria-labelledby="outcome-h">
      <p className="kicker">{ev ? L(ev.title) : t('outcome.title')}</p>
      <h2 id="outcome-h" className="phase__title" tabIndex={-1} data-phase-heading>
        {o.failed ? <><ShieldAlert aria-hidden="true" className="phase__title-icon" />{t('outcome.failed')}</> : t('outcome.title')}
      </h2>
      {choice && <p className="outcome__choice">“{L(choice.text)}”</p>}
      <div className="prose prose--narrative" aria-live="polite" aria-label={t('a11y.outcomeRegion')}>
        {L(o.text).split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <div className="outcome__grid">
        {hasStats && (
          <div className="result-block">
            <h3 className="label">{t('outcome.resources')}</h3>
            <StatDeltaList delta={o.statDelta} />
          </div>
        )}
        {hasItems && (
          <div className="result-block">
            <h3 className="label">{t('outcome.items')}</h3>
            <ItemDeltaList delta={o.itemDelta} />
          </div>
        )}
        {rels.length > 0 && (
          <div className="result-block">
            <h3 className="label">{t('outcome.relations')}</h3>
            <ul className="plain-list">
              {rels.map((id) => {
                const up = (o.relDelta[id] ?? 0) > 0;
                return (
                  <li key={id} className={`rel-change ${up ? 'is-up' : 'is-down'}`}>
                    <HeartHandshake aria-hidden="true" />
                    {t(up ? 'outcome.relUp' : 'outcome.relDown', { name: L(CHARACTERS[id].name) })}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {(o.discovered.length > 0 || o.learned.length > 0) && (
          <div className="result-block">
            <h3 className="label">{t('outcome.discoveries')}</h3>
            <ul className="plain-list">
              {o.discovered.map((l) => <li key={l}><MapPin aria-hidden="true" />{t('outcome.discovered', { name: L(LOCATIONS[l].name) })}</li>)}
              {o.learned.map((l, i) => <li key={i}><Compass aria-hidden="true" />{L(l)}</li>)}
            </ul>
          </div>
        )}
        {o.achievements.length > 0 && (
          <div className="result-block">
            <h3 className="label"><Trophy aria-hidden="true" />{t('outcome.achievements')}</h3>
            <ul className="plain-list">
              {o.achievements.map((id) => {
                const a = ACHIEVEMENTS.find((x) => x.id === id);
                return a ? <li key={id} className="ach-line"><Badge id={a.badge} className="ach-line__badge" />{L(a.name)}</li> : null;
              })}
            </ul>
          </div>
        )}
        {nothing && <p className="muted">{t('outcome.noChanges')}</p>}
      </div>

      <div className="phase__actions">
        <button type="button" className="btn btn--primary btn--lg btn--block" disabled={lock.busy} onClick={() => lock.run(continueOutcome)}>
          {t('common.continue')}<ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
