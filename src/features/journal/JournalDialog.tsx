import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { BookOpen, CircleCheck, CircleDot, Circle } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { Dialog } from '../../components/Dialog';
import { chapterOf, chaptersOf } from '../../game/balance/config';
import { chapterTitlesOf } from '../../game/engine/game';
import { totalDaysOf } from '../../game/scenarios/scenarios';
import type { JournalEntry } from '../../game/models/types';
import { objectivesFor } from './objectives';

type Tab = 'history' | 'discoveries' | 'objectives' | 'chapters';
const TABS: Tab[] = ['history', 'discoveries', 'objectives', 'chapters'];

export default function JournalDialog({ onClose }: { onClose: () => void }) {
  const { state } = useGame();
  const { t, L } = useT();
  const [tab, setTab] = useState<Tab>('history');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const byDay = useMemo(() => {
    const m = new Map<number, JournalEntry[]>();
    (state?.journal ?? []).forEach((e) => { const a = m.get(e.day) ?? []; a.push(e); m.set(e.day, a); });
    return [...m.entries()].sort((a, b) => b[0] - a[0]);
  }, [state?.journal]);

  if (!state) return null;
  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : e.key === 'Home' ? -i : e.key === 'End' ? TABS.length - 1 - i : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setTab(TABS[n]);
    tabRefs.current[n]?.focus();
  };
  const total = totalDaysOf(state);
  const ch = chapterOf(state.day, total);
  const CHAPTER_TITLES = chapterTitlesOf(state);

  return (
    <Dialog open onClose={onClose} title={t('journal.title')} icon={<BookOpen aria-hidden="true" className="dialog__icon" />} size="lg">
      <div className="tabs" role="tablist" aria-label={t('journal.title')}>
        {TABS.map((k, i) => (
          <button
            key={k}
            ref={(el) => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            id={`jt-${k}`}
            aria-selected={tab === k}
            aria-controls={`jp-${k}`}
            tabIndex={tab === k ? 0 : -1}
            className="tab"
            onClick={() => setTab(k)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {t(`journal.${k}`)}
          </button>
        ))}
      </div>
      <div className="tabpanel" role="tabpanel" id={`jp-${tab}`} aria-labelledby={`jt-${tab}`} tabIndex={0}>
        {tab === 'history' && (byDay.length ? (
          <ol className="history">
            {byDay.map(([day, entries]) => (
              <li key={day} className="history__day">
                <h3 className="history__day-title">{t('common.dayN', { n: day })}</h3>
                <ul className="history__entries">
                  {entries.map((e, i) => (
                    <li key={i} className={`entry entry--${e.kind}`}>
                      <span className="entry__kind">{t(`journal.kind.${e.kind}`)}</span>
                      <span className="entry__text">{L(e.text)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        ) : <p className="empty">{t('journal.empty')}</p>)}

        {tab === 'discoveries' && (state.learned.length ? (
          <ul className="discoveries">{state.learned.map((l, i) => <li key={i}>{L(l)}</li>)}</ul>
        ) : <p className="empty">{t('journal.noDiscoveries')}</p>)}

        {tab === 'objectives' && (
          <ul className="objectives">
            {objectivesFor(state).map((o, i) => (
              <li key={i} className={`objective${o.done ? ' is-done' : ''}${o.main ? ' is-main' : ''}`}>
                {o.done ? <CircleCheck aria-hidden="true" /> : <CircleDot aria-hidden="true" />}
                <span>{o.text ? L(o.text) : t(o.key, o.vars)}</span>
                {o.done && <span className="sr-only"> ({t('journal.completed')})</span>}
              </li>
            ))}
          </ul>
        )}

        {tab === 'chapters' && (
          <ol className="chapters">
            {chaptersOf(total).map((c) => {
              const status = c.n < ch ? 'completed' : c.n === ch ? 'current' : 'upcoming';
              const len = c.end - c.start + 1;
              const prog = status === 'completed' ? 1 : status === 'current' ? (state.day - c.start + (state.phase === 'night' ? 1 : 0.5)) / len : 0;
              return (
                <li key={c.n} className={`chapter-row is-${status}`}>
                  {status === 'completed' ? <CircleCheck aria-hidden="true" /> : status === 'current' ? <CircleDot aria-hidden="true" /> : <Circle aria-hidden="true" />}
                  <div className="chapter-row__body">
                    <span className="chapter-row__title">{L(CHAPTER_TITLES[c.n - 1])}</span>
                    <span className="chapter-row__meta">
                      {t('journal.daysRange', { a: c.start, b: c.end })} · {t(status === 'completed' ? 'journal.completed' : status === 'current' ? 'journal.current' : 'journal.upcoming')}
                    </span>
                    <span className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(prog * 100)} aria-label={L(CHAPTER_TITLES[c.n - 1])}>
                      <span className="progress__fill" style={{ transform: `scaleX(${Math.min(1, prog)})` }} />
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </Dialog>
  );
}
