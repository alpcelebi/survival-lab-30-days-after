import { Compass, Skull, ChevronRight } from 'lucide-react';
import { ScreenShell } from '../../components/ScreenShell';
import { useGame } from '../../hooks/useGame';
import { useT, type TKey } from '../../locales/i18n';
import { SceneArt } from '../../assets/art';
import { SCENARIOS } from '../../game/scenarios/scenarios';
import { ENDINGS } from '../../game/endings/endings';
import { SCENARIO_IDS, type ScenarioId } from '../../game/models/types';

const CARD_WEATHER: Record<ScenarioId, 'cloudy' | 'clear' | 'cold'> = { city: 'cloudy', island: 'clear', blizzard: 'cold', mars: 'clear' };

/** Scenario selection screen: pick a world, then the intro and difficulty. */
export default function ScenarioSelect() {
  const { go, setPendingScenario, profile } = useGame();
  const { t, L } = useT();
  const pick = (id: ScenarioId) => { setPendingScenario(id); go('intro'); };
  return (
    <ScreenShell title={t('scenario.title')} icon={<Compass aria-hidden="true" />} wide>
      <p className="lead">{t('scenario.lead')}</p>
      <div className="scenario-grid">
        {SCENARIO_IDS.map((id) => {
          const sc = SCENARIOS[id];
          const endings = ENDINGS.filter((e) => (e.scenario ?? 'city') === id);
          const found = endings.filter((e) => profile.endings.includes(e.id)).length;
          return (
            <button key={id} type="button" className={`scenario-card scenario-card--${id}`} onClick={() => pick(id)} data-sfx="select" data-scenario={id}>
              <span className="scenario-card__art" aria-hidden="true">
                <SceneArt id={sc.scene} weather={CARD_WEATHER[id]} />
              </span>
              <span className="scenario-card__body">
                <span className="scenario-card__head">
                  <span className="scenario-card__name">{L(sc.name)}</span>
                  <span className={`tag ${id === 'city' ? '' : 'tag--accent'}`}>{t(id === 'city' ? 'scenario.original' : 'scenario.new')}</span>
                </span>
                <span className="scenario-card__desc">{L(sc.tagline)}</span>
                <span className="scenario-card__meta">
                  <span>{t(id === 'mars' ? 'scenario.sols' : 'scenario.days', { n: sc.days })}</span>
                  <span>{t('scenario.endings', { n: endings.length })}{found ? ` · ${found}/${endings.length}` : ''}</span>
                </span>
                <span className="scenario-card__threats"><Skull aria-hidden="true" />{t(`scenario.threat.${id}` as TKey)}</span>
                <span className="scenario-card__cta">{t('scenario.select')}<ChevronRight aria-hidden="true" /></span>
              </span>
            </button>
          );
        })}
      </div>
    </ScreenShell>
  );
}
