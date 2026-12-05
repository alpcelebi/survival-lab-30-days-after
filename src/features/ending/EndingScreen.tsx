import { useEffect, useRef } from 'react';
import { House, RotateCcw } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { EndingArt, GameOverArt, Badge } from '../../assets/art';
import { ENDING_MAP } from '../../game/endings/endings';
import { EVENT_MAP } from '../../game/events';
import { ACHIEVEMENTS } from '../../game/achievements/achievements';
import { CHARACTERS } from '../../game/characters/characters';
import { scoreBreakdown } from '../../game/engine/score';
import { STAT_KEYS } from '../../game/models/types';
import { StatMeter } from '../../components/StatMeter';
import { audio } from '../../services/audio/audio';
import { SharePanel } from './SharePanel';
import { LangToggle } from '../../components/LangToggle';

const PART_KEYS = ['days', 'stats', 'helped', 'discoveries', 'achievements', 'ending'] as const;

export default function EndingScreen() {
  const { state, go } = useGame();
  const { t, L, lang } = useT();
  const h1 = useRef<HTMLHeadingElement>(null);
  const played = useRef(false);
  useEffect(() => {
    h1.current?.focus();
    if (state && !played.current) { played.current = true; audio.sfx(state.ending ? 'endingGood' : 'gameOver'); }
  }, [state]);

  if (!state || state.phase !== 'ended') {
    return (
      <div className="screen"><main id="main" className="screen__main">
        <p className="empty">{t('ending.noSave')}</p>
        <button type="button" className="btn btn--primary" onClick={() => go('menu')}>{t('common.mainMenu')}</button>
      </main></div>
    );
  }
  const failed = !state.ending;
  const end = state.ending ? ENDING_MAP[state.ending] : null;
  const b = scoreBreakdown(state);
  const score = state.score ?? b.total;
  const decisions = state.decisions
    .map((d) => {
      const ev = EVENT_MAP[d.eventId];
      const ch = ev?.choices.find((c) => c.id === d.choiceId);
      return ev && ch ? { day: d.day, ev, ch } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  const main = decisions.filter((d) => d.ev.category === 'main');
  const shown = (main.length >= 4 ? main : [...main, ...decisions.filter((d) => d.ev.category !== 'main')])
    .sort((a, c) => a.day - c.day).slice(-8);
  const num = (n: number) => n.toLocaleString(lang);

  return (
    <div className={`ending${failed ? ' ending--failed' : ''}`}>
      <header className="screen__bar ending__bar"><span /><LangToggle /></header>
      <div className="ending__hero" aria-hidden="true">
        {failed ? <GameOverArt className="ending__art" /> : <EndingArt id={state.ending!} className="ending__art" />}
        <div className="ending__fade" />
      </div>
      <main id="main" className="ending__main">
        <section className="ending__intro">
          <p className="kicker">{failed ? t('common.dayN', { n: state.gameOver?.day ?? state.day }) : t('ending.endingLabel')}</p>
          <h1 className="ending__title" ref={h1} tabIndex={-1}>{failed ? t('ending.gameOver') : L(end!.title)}</h1>
          <div className="prose prose--narrative">
            {L(failed ? state.gameOver?.text : end!.text).split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

        <dl className="stat-tiles stat-tiles--hero">
          <div className="stat-tile"><dt>{t('ending.daysSurvived')}</dt><dd>{b.daysSurvived} / 30</dd></div>
          <div className="stat-tile"><dt>{t('ending.difficulty')}</dt><dd>{t(`difficulty.${state.difficulty}`)}</dd></div>
          <div className="stat-tile stat-tile--accent"><dt>{t('ending.score')}</dt><dd>{num(score)}</dd></div>
        </dl>

        <div className="ending__grid">
          <section className="card" aria-labelledby="end-dec">
            <h2 id="end-dec" className="section-title">{t('ending.decisions')}</h2>
            {shown.length ? (
              <ol className="decisions">
                {shown.map((d, i) => (
                  <li key={i}>
                    <span className="decisions__day">{t('common.dayN', { n: d.day })}</span>
                    <span className="decisions__event">{L(d.ev.title)}</span>
                    <span className="decisions__choice">{L(d.ch.text)}</span>
                  </li>
                ))}
              </ol>
            ) : <p className="muted">{t('ending.noDecisions')}</p>}
          </section>

          <section className="card" aria-labelledby="end-score">
            <h2 id="end-score" className="section-title">{t('ending.breakdown')}</h2>
            <table className="score-table">
              <tbody>
                {PART_KEYS.map((k) => <tr key={k}><th scope="row">{t(`ending.part.${k}`)}</th><td>{num(b.parts[k])}</td></tr>)}
                <tr className="is-sub"><th scope="row">{t('ending.subtotal')}</th><td>{num(b.subtotal)}</td></tr>
                <tr><th scope="row">{t('ending.multiplier')}</th><td>×{b.mult}</td></tr>
                <tr className="is-total"><th scope="row">{t('ending.total')}</th><td>{num(score)}</td></tr>
              </tbody>
            </table>
          </section>

          <section className="card" aria-labelledby="end-res">
            <h2 id="end-res" className="section-title">{t('ending.resources')}</h2>
            <div className="meters-list">{STAT_KEYS.map((k) => <StatMeter key={k} stat={k} value={state.stats[k]} />)}</div>
            <h3 className="label">{t('ending.helped')}</h3>
            <p>{state.helped.length ? state.helped.map((id) => L(CHARACTERS[id]?.name)).join(', ') : <span className="muted">{t('ending.helpedNone')}</span>}</p>
          </section>

          <section className="card" aria-labelledby="end-ach">
            <h2 id="end-ach" className="section-title">{t('ending.achievements')}</h2>
            {state.runAchievements.length ? (
              <ul className="plain-list">
                {state.runAchievements.map((id) => {
                  const a = ACHIEVEMENTS.find((x) => x.id === id);
                  return a ? <li key={id} className="ach-line"><Badge id={a.badge} className="ach-line__badge" />{L(a.name)}</li> : null;
                })}
              </ul>
            ) : <p className="muted">{t('ending.achievementsNone')}</p>}
          </section>
        </div>

        <SharePanel />

        <div className="ending__actions">
          <button type="button" className="btn btn--primary btn--lg" onClick={() => go('intro')}><RotateCcw aria-hidden="true" />{t('ending.replay')}</button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => go('menu')}><House aria-hidden="true" />{t('common.mainMenu')}</button>
        </div>
      </main>
    </div>
  );
}
