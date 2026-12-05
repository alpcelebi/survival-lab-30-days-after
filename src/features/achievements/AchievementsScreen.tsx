import { Lock, Trophy } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { intlLocale, useT } from '../../locales/i18n';
import { ScreenShell } from '../../components/ScreenShell';
import { ACHIEVEMENTS } from '../../game/achievements/achievements';
import { Badge } from '../../assets/art';

export default function AchievementsScreen() {
  const { profile } = useGame();
  const { t, L, lang } = useT();
  const fmt = new Intl.DateTimeFormat(intlLocale(lang), { dateStyle: 'medium' });
  const n = ACHIEVEMENTS.filter((a) => profile.achievements[a.id]).length;
  return (
    <ScreenShell title={t('ach.title')} icon={<Trophy aria-hidden="true" />} wide>
      <div className="progress-head">
        <p>{t('ach.progress', { n, total: ACHIEVEMENTS.length })}</p>
        <span className="progress progress--lg" role="progressbar" aria-valuemin={0} aria-valuemax={ACHIEVEMENTS.length} aria-valuenow={n} aria-label={t('ach.progress', { n, total: ACHIEVEMENTS.length })}>
          <span className="progress__fill" style={{ transform: `scaleX(${n / ACHIEVEMENTS.length})` }} />
        </span>
      </div>
      <ul className="ach-grid">
        {ACHIEVEMENTS.map((a) => {
          const at = profile.achievements[a.id];
          return (
            <li key={a.id} className={`ach-card${at ? ' is-unlocked' : ' is-locked'}`}>
              <Badge id={a.badge} locked={!at} className="ach-card__badge" />
              <div className="ach-card__body">
                <h2 className="ach-card__name">{L(a.name)}</h2>
                <p className="ach-card__desc">{L(a.desc)}</p>
                <p className="ach-card__state">
                  {at ? t('ach.unlockedOn', { date: fmt.format(new Date(at)) }) : <><Lock aria-hidden="true" />{t('ach.locked')}</>}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </ScreenShell>
  );
}
