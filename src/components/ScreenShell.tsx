import { useEffect, useRef, type ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { useT } from '../locales/i18n';
import { LangToggle } from './LangToggle';

/** Layout for secondary full screens (achievements, statistics, settings, how to play, credits). */
export function ScreenShell({ title, icon, children, onBack, wide }: { title: string; icon?: ReactNode; children: ReactNode; onBack?: () => void; wide?: boolean }) {
  const { go } = useGame();
  const { t } = useT();
  const h1 = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h1.current?.focus(); }, []);
  const back = onBack ?? (() => go('menu'));
  return (
    <div className="screen">
      <header className="screen__bar">
        <button type="button" className="btn btn--ghost btn--sm screen__back" onClick={back}>
          <ChevronLeft aria-hidden="true" />{t('common.back')}
        </button>
        <LangToggle />
      </header>
      <main id="main" className={`screen__main${wide ? ' screen__main--wide' : ''}`}>
        <h1 className="screen__title" ref={h1} tabIndex={-1}>{icon}{title}</h1>
        {children}
      </main>
    </div>
  );
}
