import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { Hud } from './Hud';
import { SceneView } from './SceneView';
import { GameNav, type PanelId } from './GameNav';
import { MorningPanel } from './phases/MorningPanel';
import { EventPanel } from './phases/EventPanel';
import { OutcomePanel } from './phases/OutcomePanel';
import { CampPanel } from './phases/CampPanel';
import { NightPanel } from './phases/NightPanel';
import { ConfirmDialog } from '../../components/ConfirmDialog';

const InventoryDialog = lazy(() => import('../inventory/InventoryDialog'));
const MapDialog = lazy(() => import('../map/MapDialog'));
const JournalDialog = lazy(() => import('../journal/JournalDialog'));
const PeopleDialog = lazy(() => import('../people/PeopleDialog'));
const SettingsDialog = lazy(() => import('../settings/SettingsDialog'));

/** Main gameplay screen: HUD, cinematic scene, phase-driven narrative panel, navigation and panels. */
export function GameScreen() {
  const { state, go } = useGame();
  const { t } = useT();
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [quit, setQuit] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const phase = state?.phase;

  // Move focus to the new phase heading so keyboard and screen-reader users follow the story.
  useEffect(() => {
    const h = panelRef.current?.querySelector<HTMLElement>('[data-phase-heading]');
    h?.focus({ preventScroll: true });
    if (window.matchMedia?.('(max-width: 1023px)').matches) panelRef.current?.scrollIntoView({ block: 'nearest' });
  }, [phase, state?.day]);

  if (!state) return null;
  const close = () => setPanel(null);

  return (
    <div className={`game game--${state.phase}${state.phase === 'night' ? ' is-night' : ''}`}>
      <Hud onMenu={() => setQuit(true)} />
      <GameNav active={panel} onOpen={setPanel} />
      <main id="main" className="game__main">
        <SceneView />
        <div className="game__panel" ref={panelRef} aria-label={t('a11y.statusRegion')}>
          <div className="phase-panel" key={`${state.phase}-${state.day}`}>
            {state.phase === 'morning' && <MorningPanel onInspect={setPanel} />}
            {state.phase === 'event' && <EventPanel />}
            {state.phase === 'outcome' && <OutcomePanel />}
            {state.phase === 'camp' && <CampPanel onInspect={setPanel} />}
            {state.phase === 'night' && <NightPanel />}
          </div>
        </div>
      </main>

      <Suspense fallback={null}>
        {panel === 'inventory' && <InventoryDialog onClose={close} />}
        {panel === 'map' && <MapDialog onClose={close} />}
        {panel === 'journal' && <JournalDialog onClose={close} />}
        {panel === 'people' && <PeopleDialog onClose={close} />}
        {panel === 'settings' && <SettingsDialog onClose={close} />}
      </Suspense>
      <ConfirmDialog
        open={quit}
        title={t('nav.quitTitle')}
        text={t('nav.quitText')}
        confirmLabel={t('common.mainMenu')}
        onCancel={() => setQuit(false)}
        onConfirm={() => { setQuit(false); go('menu'); }}
      />
    </div>
  );
}
