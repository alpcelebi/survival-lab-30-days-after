import { useState } from 'react';
import { CircleHelp, Flag, Map as MapIcon, MapPin, Navigation } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useT } from '../../locales/i18n';
import { Dialog } from '../../components/Dialog';
import { CityMapArt, ScenarioMapArt } from '../../assets/art';
import { LOCATIONS, locationsFor } from '../../game/world/locations';
import type { LocationId } from '../../game/models/types';
import { useReducedMotion } from '../../components/hooks';

/** Locations that matter to the main story once discovered. */
const STORY: LocationId[] = ['evacZone', 'station', 'radioTower', 'camp', 'cliffs', 'researchHut', 'rangerPost', 'highPass', 'reliefCamp', 'commsDish', 'ascentPad'];

export default function MapDialog({ onClose }: { onClose: () => void }) {
  const { state } = useGame();
  const { t, L } = useT();
  const reduced = useReducedMotion();
  const [sel, setSel] = useState<LocationId | null>(state?.location ?? null);
  if (!state) return null;
  const LOCATION_IDS = locationsFor(state.scenario);
  const known = (id: LocationId) => state.discovered.includes(id);
  const stateText = (id: LocationId) =>
    !known(id) ? t('map.unknown') : id === state.location ? t('map.current') : state.visited.includes(id) ? t('map.visited') : t('map.notVisited');
  const s = sel ? LOCATIONS[sel] : null;
  const selKnown = sel ? known(sel) : false;

  return (
    <Dialog open onClose={onClose} title={t('map.title')} icon={<MapIcon aria-hidden="true" className="dialog__icon" />} size="xl">
      <div className="map">
        <div className="map__canvas">
          {(state.scenario ?? 'city') === 'city' ? <CityMapArt className="map__art" /> : <ScenarioMapArt scenario={state.scenario} className="map__art" />}
          <ul className="map__markers">
            {LOCATION_IDS.map((id) => {
              const loc = LOCATIONS[id];
              const k = known(id);
              const cur = id === state.location;
              const story = k && STORY.includes(id);
              return (
                <li key={id} className="map__marker-li" style={{ left: `${loc.x}%`, top: `${loc.y}%` }}>
                  <button
                    type="button"
                    className={`marker${k ? ' is-known' : ' is-unknown'}${cur ? ' is-current' : ''}${story ? ' is-story' : ''}${sel === id ? ' is-selected' : ''}${cur && !reduced ? ' is-pulsing' : ''}`}
                    onClick={() => setSel(id)}
                    aria-pressed={sel === id}
                    aria-label={t('a11y.mapMarker', { name: k ? L(loc.name) : t('map.unknown'), state: stateText(id) })}
                  >
                    {cur ? <Navigation aria-hidden="true" /> : k ? (story ? <Flag aria-hidden="true" /> : <MapPin aria-hidden="true" />) : <CircleHelp aria-hidden="true" />}
                  </button>
                  {k && <span className="marker__name" aria-hidden="true">{L(loc.name)}</span>}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="map__side">
          <p className="map__count">{t('map.discovered', { n: state.discovered.filter((d) => LOCATION_IDS.includes(d)).length, total: LOCATION_IDS.length })}</p>
          <ul className="map__legend" aria-hidden="true">
            <li><Navigation className="legend--current" />{t('map.legend.current')}</li>
            <li><MapPin className="legend--known" />{t('map.legend.known')}</li>
            <li><Flag className="legend--story" />{t('map.story')}</li>
            <li><CircleHelp className="legend--unknown" />{t('map.legend.unknown')}</li>
          </ul>
          <div className="map__detail" aria-live="polite">
            {s ? (
              selKnown ? (
                <>
                  <span className="label">{L(s.district)}</span>
                  <h3 className="map__detail-name">{L(s.name)}</h3>
                  <p className="map__detail-state">
                    {stateText(s.id)}{STORY.includes(s.id) ? ` · ${t('map.story')}` : ''}
                  </p>
                  <p className="map__detail-desc">{L(s.desc)}</p>
                </>
              ) : (
                <>
                  <h3 className="map__detail-name">{t('map.unknown')}</h3>
                  <p className="map__detail-desc">{t('map.unknownDesc')}</p>
                </>
              )
            ) : <p className="muted">{t('map.select')}</p>}
          </div>
          <h3 className="label">{t('map.list')}</h3>
          <ul className="map__list">
            {LOCATION_IDS.filter(known).map((id) => (
              <li key={id}>
                <button type="button" className={`map__list-btn${sel === id ? ' is-selected' : ''}`} aria-pressed={sel === id} onClick={() => setSel(id)}>
                  {id === state.location ? <Navigation aria-hidden="true" /> : <MapPin aria-hidden="true" />}
                  <span>{L(LOCATIONS[id].name)}</span>
                  <small>{stateText(id)}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Dialog>
  );
}
