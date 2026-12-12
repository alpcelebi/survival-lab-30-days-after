import { Suspense, lazy } from 'react';
import { useGame } from '../hooks/useGame';
import { useT } from '../locales/i18n';
import { MainMenu } from '../features/menu/MainMenu';
import { GameScreen } from '../features/game/GameScreen';
import { AchievementToast } from '../components/AchievementToast';
import { NotifyProvider } from '../components/Notify';
import { useAppEffects } from './useAppEffects';
import { ErrorBoundary } from '../components/ErrorBoundary';

const Intro = lazy(() => import('../features/intro/Intro'));
const ScenarioSelect = lazy(() => import('../features/scenario/ScenarioSelect'));
const EndingScreen = lazy(() => import('../features/ending/EndingScreen'));
const AchievementsScreen = lazy(() => import('../features/achievements/AchievementsScreen'));
const StatisticsScreen = lazy(() => import('../features/statistics/StatisticsScreen'));
const SettingsScreen = lazy(() => import('../features/settings/SettingsScreen'));
const HowToPlay = lazy(() => import('../features/info/HowToPlay'));
const Credits = lazy(() => import('../features/info/Credits'));

function Loading() {
  const { t } = useT();
  return <div className="loading" role="status"><span className="loading__dot" aria-hidden="true" />{t('app.loading')}</div>;
}

function CurrentScreen() {
  const { screen, state } = useGame();
  switch (screen) {
    case 'scenario': return <ScenarioSelect />;
    case 'intro': return <Intro />;
    case 'game': return state ? <GameScreen /> : <MainMenu />;
    case 'ending': return <EndingScreen />;
    case 'achievements': return <AchievementsScreen />;
    case 'statistics': return <StatisticsScreen />;
    case 'settings': return <SettingsScreen />;
    case 'howto': return <HowToPlay />;
    case 'credits': return <Credits />;
    default: return <MainMenu />;
  }
}

export default function App() {
  useAppEffects();
  const { t } = useT();
  return (
    <NotifyProvider>
      <a className="skip-link" href="#main">{t('app.skip')}</a>
      <ErrorBoundary message={t('notice.error')} action={t('common.continue')}>
        <Suspense fallback={<Loading />}>
          <CurrentScreen />
        </Suspense>
      </ErrorBoundary>
      <AchievementToast />
    </NotifyProvider>
  );
}
