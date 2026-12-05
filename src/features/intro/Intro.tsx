import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Play, Target } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { IntroArt } from '../../assets/art';
import { DIFFICULTY } from '../../game/balance/config';
import { STAT_KEYS, type Difficulty } from '../../game/models/types';
import { STAT_ICON } from '../../components/icons';
import { LangToggle } from '../../components/LangToggle';
import { useActionLock } from '../../components/hooks';

const DIFFS: Difficulty[] = ['story', 'survivor', 'nightmare'];

export default function Intro() {
  const { go, newGame } = useGame();
  const { t } = useT();
  const [diff, setDiff] = useState<Difficulty>('survivor');
  const h1 = useRef<HTMLHeadingElement>(null);
  const lock = useActionLock('intro', 4000);
  useEffect(() => { h1.current?.focus(); }, []);

  return (
    <div className="intro">
      <header className="screen__bar intro__bar">
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => go('menu')}>
          <ChevronLeft aria-hidden="true" />{t('common.back')}
        </button>
        <LangToggle />
      </header>
      <div className="intro__hero" aria-hidden="true">
        <IntroArt className="intro__art" />
        <div className="intro__hero-fade" />
      </div>
      <main id="main" className="intro__main">
        <section className="intro__story" aria-labelledby="intro-title">
          <p className="kicker">{t('intro.kicker')}</p>
          <h1 id="intro-title" className="intro__title" ref={h1} tabIndex={-1}>{t('intro.title')}</h1>
          <div className="prose">
            <p className="prose__lead">{t('intro.p1')}</p>
            <p>{t('intro.p2')}</p>
            <p>{t('intro.p3')}</p>
          </div>
        </section>

        <section className="card intro__objectives" aria-labelledby="intro-obj">
          <h2 id="intro-obj" className="section-title"><Target aria-hidden="true" />{t('intro.objectivesTitle')}</h2>
          <ol className="objective-list">
            <li>{t('intro.obj1')}</li>
            <li>{t('intro.obj2')}</li>
            <li>{t('intro.obj3')}</li>
          </ol>
          <h3 className="label intro__how-title">{t('intro.howTitle')}</h3>
          <p className="muted intro__how">{t('intro.how')}</p>
        </section>

        <section className="intro__difficulty" aria-labelledby="intro-diff">
          <h2 id="intro-diff" className="section-title">{t('intro.difficultyTitle')}</h2>
          <div className="diff-grid" role="radiogroup" aria-labelledby="intro-diff">
            {DIFFS.map((d) => {
              const cfg = DIFFICULTY[d];
              const selected = d === diff;
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`diff-card diff-card--${d}${selected ? ' is-selected' : ''}`}
                  onClick={() => setDiff(d)}
                  data-sfx="select"
                >
                  <span className="diff-card__head">
                    <span className="diff-card__name">{t(`difficulty.${d}`)}</span>
                    {d === 'survivor' && <span className="tag tag--accent">{t('difficulty.recommended')}</span>}
                  </span>
                  <span className="diff-card__desc">{t(`difficulty.${d}.desc`)}</span>
                  <span className="diff-card__stats" aria-label={t('intro.startStats')}>
                    {STAT_KEYS.map((k) => {
                      const Icon = STAT_ICON[k];
                      return (
                        <span key={k} className="diff-card__stat" title={t(`stat.${k}`)}>
                          <Icon aria-hidden="true" />
                          <span className="sr-only">{t(`stat.${k}`)}</span>
                          {cfg.start[k]}
                        </span>
                      );
                    })}
                  </span>
                  <span className="diff-card__mult">{t('difficulty.scoreMult', { n: cfg.scoreMult })}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="intro__actions">
          <button
            type="button"
            className="btn btn--primary btn--lg"
            disabled={lock.busy}
            onClick={() => lock.run(() => newGame(diff))}
          >
            <Play aria-hidden="true" />{t('intro.start')}
          </button>
        </div>
      </main>
    </div>
  );
}
