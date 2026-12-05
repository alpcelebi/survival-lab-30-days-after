import { useEffect, useRef } from 'react';
import { CircleSlash, Lock, Shuffle, Zap } from 'lucide-react';
import { useGame } from '../../../hooks/useGame';
import { useT } from '../../../locales/i18n';
import { EVENT_MAP } from '../../../game/events';
import { choiceStatus, type ChoiceStatus } from '../../../game/engine/game';
import { ITEMS } from '../../../game/items/items';
import { CHARACTERS } from '../../../game/characters/characters';
import type { Choice } from '../../../game/models/types';
import { Portrait } from '../../../assets/art';
import { useActionLock } from '../../../components/hooks';

const riskLevel = (p: number) => (p < 0.25 ? 'low' : p < 0.45 ? 'medium' : 'high');

export function EventPanel() {
  const { state, choose } = useGame();
  const { t, L } = useT();
  const lock = useActionLock(state?.phase, 4000);
  const ev = state?.currentEventId ? EVENT_MAP[state.currentEventId] : undefined;
  const choices: { c: Choice; st: ChoiceStatus }[] = state && ev
    ? ev.choices.map((c) => ({ c, st: choiceStatus(state, c) })).filter((x) => x.st.visible)
    : [];
  const pickRef = useRef<(i: number) => void>(() => {});
  pickRef.current = (i: number) => {
    const x = choices[i];
    if (x && x.st.enabled) lock.run(() => choose(x.c.id));
  };

  // Number keys 1–4 pick a choice (ignored while a dialog is open or typing).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || document.body.classList.contains('has-dialog')) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) pickRef.current(n - 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  if (!state) return null;
  if (!ev) return <p className="notice notice--warn">{t('event.missing')}</p>;

  return (
    <section className="phase phase--event" aria-labelledby="event-h">
      <p className="kicker">{t(`evcat.${ev.category}`)} · {t('common.dayN', { n: state.day })}</p>
      <h2 id="event-h" className="phase__title" tabIndex={-1} data-phase-heading>{L(ev.title)}</h2>
      {ev.characters && ev.characters.length > 0 && (
        <ul className="chips" aria-label={t('event.involved')}>
          {ev.characters.map((id) => (
            <li key={id} className="chip chip--person">
              <Portrait id={id} className="chip__portrait" />
              <span>{L(CHARACTERS[id].name)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="prose prose--narrative">
        {L(ev.text).split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <h3 className="label choices__title" id="choices-h">{t('event.decide')}</h3>
      <ol className="choices" aria-labelledby="choices-h">
        {choices.map(({ c, st }, i) => {
          const energy = -(c.effect.stats?.energy ?? 0);
          const reason = !st.enabled
            ? st.reason === 'items'
              ? t('event.requires', { items: st.missing.map((m) => L(ITEMS[m].name)).join(', ') })
              : st.reason === 'energy' ? t('event.tooTired') : t('event.notAvailable')
            : null;
          return (
            <li key={c.id}>
              <button
                type="button"
                className={`choice${st.enabled ? '' : ' is-disabled'}`}
                disabled={!st.enabled || lock.busy}
                aria-disabled={!st.enabled}
                onClick={() => lock.run(() => choose(c.id))}
                data-sfx="select"
              >
                <span className="choice__num" aria-hidden="true">{i + 1}</span>
                <span className="choice__body">
                  <span className="choice__text">{L(c.text)}</span>
                  <span className="choice__meta">
                    {reason && (
                      <span className="tag tag--muted">
                        {st.reason === 'items' ? <Lock aria-hidden="true" /> : <CircleSlash aria-hidden="true" />}{reason}
                      </span>
                    )}
                    {c.risk && st.enabled && (
                      <span className={`tag tag--risk tag--risk-${riskLevel(st.failChance)}`}>
                        <Shuffle aria-hidden="true" />{t('event.uncertain')} · {t(`event.risk.${riskLevel(st.failChance)}`)}
                      </span>
                    )}
                    {energy > 0 && st.enabled && (
                      <span className="tag tag--cost"><Zap aria-hidden="true" />{t('event.energyCost', { n: energy })}</span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="hint hide-touch">{t('event.keyHint')}</p>
    </section>
  );
}
