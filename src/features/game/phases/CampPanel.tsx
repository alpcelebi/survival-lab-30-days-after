import { useEffect, useRef, useState } from 'react';
import { ArrowRightLeft, Backpack, Bed, Hammer, Moon, PenLine, Search, Sunset } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT, type TKey } from '../../../locales/i18n';
import { CAMP } from '../../../game/balance/config';
import { unlockedShelters, type CampAction } from '../../../game/engine/game';
import type { ShelterId } from '../../../game/models/types';
import { useActionLock } from '../../../components/hooks';
import { ItemDeltaList, StatDeltaList } from '../Deltas';
import { ShelterSummary } from './ShelterSummary';
import type { PanelId } from '../GameNav';

interface ActionDef { type: CampAction['type']; Icon: typeof Bed; title: TKey; desc: TKey; disabled?: string | null; extra?: string | null }

export function CampPanel({ onInspect }: { onInspect: (p: PanelId) => void }) {
  const { state, campAction, endDay } = useGame();
  const { t, L } = useT();
  const lock = useActionLock(state ? `${state.phase}-${state.campActionDone}` : null, 4000);
  const [relocating, setRelocating] = useState(false);
  const [armed, setArmed] = useState(false);
  const armTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(armTimer.current), []);
  if (!state) return null;

  const done = state.campActionDone;
  const shelters = unlockedShelters(state).filter((id) => id !== state.shelter.id);
  const hasKit = (state.inventory.repairKit ?? 0) > 0;
  const actions: ActionDef[] = [
    { type: 'rest', Icon: Bed, title: 'camp.rest', desc: 'camp.rest.desc' },
    { type: 'repair', Icon: Hammer, title: 'camp.repair', desc: 'camp.repair.desc',
      disabled: state.shelter.id === 'none' ? t('camp.repair.none') : null, extra: hasKit ? t('camp.repair.kit') : null },
    { type: 'scavenge', Icon: Search, title: 'camp.scavenge', desc: 'camp.scavenge.desc',
      disabled: state.stats.energy < -CAMP.scavenge.energy ? t('camp.scavenge.tired') : null },
    { type: 'reflect', Icon: PenLine, title: 'camp.reflect', desc: 'camp.reflect.desc' },
    { type: 'relocate', Icon: ArrowRightLeft, title: 'camp.relocate', desc: 'camp.relocate.desc',
      disabled: shelters.length ? null : t('camp.relocate.none') },
  ];

  const act = (a: CampAction) => lock.run(() => campAction(a));
  const onEnd = () => {
    if (!armed) {
      setArmed(true);
      window.clearTimeout(armTimer.current);
      armTimer.current = window.setTimeout(() => setArmed(false), 4000);
      return;
    }
    window.clearTimeout(armTimer.current);
    setArmed(false);
    lock.run(endDay);
  };
  const pickShelter = (id: ShelterId) => { setRelocating(false); act({ type: 'relocate', to: id }); };

  return (
    <section className="phase phase--camp" aria-labelledby="camp-h">
      <p className="kicker"><Sunset aria-hidden="true" />{t('phase.camp')}</p>
      <h2 id="camp-h" className="phase__title" tabIndex={-1} data-phase-heading>{t('camp.title')}</h2>
      <p className="phase__lead">{done ? t('camp.done') : t('camp.lead')}</p>

      {state.lastCamp && (
        <div className="result-block result-block--camp" aria-live="polite">
          <h3 className="label">{t('camp.result')}</h3>
          <p className="prose prose--narrative prose--compact">{L(state.lastCamp.text)}</p>
          <StatDeltaList delta={state.lastCamp.statDelta} />
          <ItemDeltaList delta={state.lastCamp.itemDelta} />
        </div>
      )}

      {!done && (
        <ul className="camp-actions" aria-label={t('camp.actionsAria')}>
          {actions.map(({ type, Icon, title, desc, disabled, extra }) => (
            <li key={type}>
              <button
                type="button"
                className={`camp-action${relocating && type === 'relocate' ? ' is-open' : ''}`}
                disabled={!!disabled || lock.busy}
                aria-expanded={type === 'relocate' ? relocating : undefined}
                onClick={() => (type === 'relocate' ? setRelocating((v) => !v) : act({ type } as CampAction))}
              >
                <Icon aria-hidden="true" className="camp-action__icon" />
                <span className="camp-action__body">
                  <span className="camp-action__title">{t(title)}</span>
                  <span className="camp-action__desc">{disabled ?? t(desc)}</span>
                  {extra && !disabled && <span className="tag tag--accent">{extra}</span>}
                </span>
              </button>
              {type === 'relocate' && relocating && (
                <div className="relocate" role="group" aria-label={t('camp.relocate.choose')}>
                  {shelters.map((id) => (
                    <button key={id} type="button" className="btn btn--ghost btn--sm" onClick={() => pickShelter(id)} disabled={lock.busy}>
                      <ArrowRightLeft aria-hidden="true" />{t(`shelter.${id}`)}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="status-grid">
        <ShelterSummary detailed />
        <button type="button" className="info-card info-card--link" onClick={() => onInspect('inventory')}>
          <span className="label">{t('nav.inventory')}</span>
          <span className="info-card__value"><Backpack aria-hidden="true" />{t('nav.inventory')} →</span>
        </button>
      </div>

      <div className="phase__actions">
        {!done && !armed && <p className="hint">{t('camp.skipHint')}</p>}
        {armed && <p className="hint hint--warn" role="status">{t('camp.endDayHint')}</p>}
        <button
          type="button"
          className={`btn btn--lg btn--block ${armed ? 'btn--danger' : done ? 'btn--primary' : 'btn--secondary'}`}
          disabled={lock.busy}
          onClick={onEnd}
        >
          <Moon aria-hidden="true" />{armed ? t('camp.endDayConfirm') : t('camp.endDay')}
        </button>
      </div>
    </section>
  );
}
