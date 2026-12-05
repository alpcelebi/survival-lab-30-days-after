import { ChartColumn } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { ScreenShell } from '../../components/ScreenShell';
import { ACHIEVEMENTS } from '../../game/achievements/achievements';
import { ENDINGS } from '../../game/endings/endings';
import { EVENTS } from '../../game/events';
import type { Difficulty } from '../../game/models/types';

export default function StatisticsScreen() {
  const { profile } = useGame();
  const { t, L } = useT();
  const st = profile.stats;
  const achN = ACHIEVEMENTS.filter((a) => profile.achievements[a.id]).length;
  const tiles: [string, string | number][] = [
    [t('stats.gamesStarted'), st.gamesStarted],
    [t('stats.gamesCompleted'), st.gamesCompleted],
    [t('stats.longest'), t('stats.longestValue', { n: st.longestSurvival })],
    [t('stats.bestScore'), st.bestScore.toLocaleString()],
    [t('stats.achievements'), t('stats.ratio', { n: achN, total: ACHIEVEMENTS.length })],
    [t('stats.helped'), st.charactersHelped],
    [t('stats.deaths'), st.deaths],
    [t('stats.totalDays'), st.totalDays],
    [t('stats.events'), t('stats.ratio', { n: st.eventsSeen.length, total: EVENTS.length })],
  ];
  return (
    <ScreenShell title={t('stats.title')} icon={<ChartColumn aria-hidden="true" />} wide>
      <dl className="stat-tiles">
        {tiles.map(([k, v]) => (
          <div key={k} className="stat-tile"><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="two-col">
        <section className="card" aria-labelledby="st-end">
          <h2 id="st-end" className="section-title">{t('stats.endings')} <span className="muted">{t('stats.ratio', { n: profile.endings.length, total: ENDINGS.length })}</span></h2>
          {profile.endings.length ? (
            <ul className="plain-list">
              {ENDINGS.filter((e) => profile.endings.includes(e.id)).map((e) => <li key={e.id}>{L(e.title)}</li>)}
            </ul>
          ) : <p className="muted">{t('stats.endingsNone')}</p>}
        </section>
        <section className="card" aria-labelledby="st-diff">
          <h2 id="st-diff" className="section-title">{t('stats.byDifficulty')}</h2>
          <dl className="kv">
            {(['story', 'survivor', 'nightmare'] as Difficulty[]).map((d) => (
              <div key={d}><dt>{t(`difficulty.${d}`)}</dt><dd>{st.completedByDifficulty[d] ?? 0}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </ScreenShell>
  );
}
