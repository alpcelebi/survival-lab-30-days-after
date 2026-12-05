import { Languages } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { useT } from '../locales/i18n';

/** EN / TR segmented toggle. Switching language never touches game progress. */
export function LangToggle({ className }: { className?: string }) {
  const { settings, setSettings } = useGame();
  const { t } = useT();
  return (
    <div className={`lang-toggle${className ? ` ${className}` : ''}`} role="group" aria-label={t('a11y.langToggle')}>
      <Languages className="lang-toggle__icon" aria-hidden="true" />
      {(['en', 'tr'] as const).map((l) => (
        <button
          key={l}
          type="button"
          className="lang-toggle__btn"
          aria-pressed={settings.lang === l}
          lang={l}
          onClick={() => setSettings({ lang: l })}
        >
          {l === 'en' ? 'EN' : 'TR'}
          <span className="sr-only">{l === 'en' ? ' — English' : ' — Türkçe'}</span>
        </button>
      ))}
    </div>
  );
}
