import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChartColumn, CircleHelp, Info, Play, Settings, TriangleAlert, Trophy, FlaskConical, Plus } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { Logo, MenuBackground } from '../../assets/art';
import { LangToggle } from '../../components/LangToggle';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { SCENARIOS } from '../../game/scenarios/scenarios';

export function MainMenu() {
  const { go, hasSave, state, continueGame, saveRecovered, storageOk } = useGame();
  const { t, L } = useT();
  const [confirmNew, setConfirmNew] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => { first.current?.focus({ preventScroll: true }); }, []);

  const startNew = () => (hasSave ? setConfirmNew(true) : go('scenario'));

  return (
    <div className="menu">
      <div className="menu__bg" aria-hidden="true">
        <MenuBackground className="menu__bg-art" />
        <div className="menu__vignette" />
      </div>
      <header className="menu__top">
        <LangToggle />
      </header>
      <main id="main" className="menu__main">
        <div className="menu__brand">
          <Logo className="menu__logo" />
          <h1 className="menu__title">
            <span className="menu__title-lab" lang="en">{t('app.title')}</span>
            <span className="menu__title-scenario">{t('app.scenario')}</span>
          </h1>
          <p className="menu__tagline">{t('app.tagline')}</p>
        </div>

        {(saveRecovered || !storageOk) && (
          <div className="notice notice--warn menu__notice" role="status">
            <TriangleAlert aria-hidden="true" />
            <div>
              {!storageOk && <p>{t('notice.storageUnavailable')}</p>}
              {saveRecovered && <p>{t('notice.saveRecovered')}</p>}
            </div>
          </div>
        )}

        <nav className="menu__nav" aria-label={t('menu.nav')}>
          {hasSave && state ? (
            <>
              <button type="button" ref={first} className="menu__btn menu__btn--primary" onClick={continueGame}>
                <Play aria-hidden="true" />
                <span className="menu__btn-text">
                  {t('menu.continue')}
                  <small>{t('menu.scenarioLine', { scenario: L(SCENARIOS[state.scenario ?? 'city'].name), n: state.day, difficulty: t(`difficulty.${state.difficulty}`) })}</small>
                </span>
              </button>
              <button type="button" className="menu__btn" onClick={startNew}><Plus aria-hidden="true" />{t('menu.newGame')}</button>
            </>
          ) : (
            <>
              <button type="button" ref={first} className="menu__btn menu__btn--primary" onClick={startNew}>
                <Play aria-hidden="true" /><span className="menu__btn-text">{t('menu.newGame')}</span>
              </button>
              <button type="button" className="menu__btn" disabled aria-disabled="true"><BookOpen aria-hidden="true" />{t('menu.continue')}</button>
            </>
          )}
          <div className="menu__grid">
            <button type="button" className="menu__btn menu__btn--minor" onClick={() => go('howto')}><CircleHelp aria-hidden="true" />{t('menu.howto')}</button>
            <button type="button" className="menu__btn menu__btn--minor" onClick={() => go('achievements')}><Trophy aria-hidden="true" />{t('menu.achievements')}</button>
            <button type="button" className="menu__btn menu__btn--minor" onClick={() => go('statistics')}><ChartColumn aria-hidden="true" />{t('menu.statistics')}</button>
            <button type="button" className="menu__btn menu__btn--minor" onClick={() => go('settings')}><Settings aria-hidden="true" />{t('menu.settings')}</button>
            <button type="button" className="menu__btn menu__btn--minor" onClick={() => go('credits')}><Info aria-hidden="true" />{t('menu.credits')}</button>
          </div>
        </nav>
      </main>
      <footer className="menu__footer">
        <FlaskConical aria-hidden="true" className="menu__footer-icon" />
        <span>{t('app.branding')}</span>
      </footer>

      <ConfirmDialog
        open={confirmNew}
        title={t('menu.overwriteTitle')}
        text={t('menu.overwriteText')}
        confirmLabel={t('menu.overwriteConfirm')}
        danger
        onCancel={() => setConfirmNew(false)}
        onConfirm={() => { setConfirmNew(false); go('scenario'); }}
      />
    </div>
  );
}
