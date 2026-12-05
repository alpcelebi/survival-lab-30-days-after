import { useEffect, useRef } from 'react';
import { ACHIEVEMENTS } from '../game/achievements/achievements';
import { useGame } from '../hooks/useGame';
import { useT } from '../locales/i18n';
import { Badge } from '../assets/art';
import { audio } from '../services/audio/audio';

/** Shows store.toasts one at a time (achievement unlocks), auto-dismiss after ~3.5s. */
export function AchievementToast() {
  const { toasts, dismissToast } = useGame();
  const { t, L } = useT();
  const dismissRef = useRef(dismissToast);
  dismissRef.current = dismissToast;
  const id = toasts[0];
  const def = id ? ACHIEVEMENTS.find((a) => a.id === id) : undefined;
  useEffect(() => {
    if (!id) return;
    audio.sfx('achievement');
    const h = window.setTimeout(() => dismissRef.current(), 3600);
    return () => window.clearTimeout(h);
  }, [id]);
  return (
    <div className="ach-toast-region" aria-live="polite" role="status">
      {def && (
        <div className="ach-toast" key={id}>
          <Badge id={def.badge} className="ach-toast__badge" />
          <div className="ach-toast__body">
            <span className="ach-toast__kicker">{t('ach.toast')}</span>
            <strong className="ach-toast__name">{L(def.name)}</strong>
          </div>
          <button type="button" className="icon-btn icon-btn--sm" onClick={dismissToast} aria-label={t('a11y.dismiss')}>×</button>
        </div>
      )}
    </div>
  );
}
