import { SceneArt, WeatherFx } from '../../assets/art';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../components/hooks';
import { useT } from '../../locales/i18n';
import { EVENT_MAP } from '../../game/events';
import { LOCATIONS } from '../../game/world/locations';
import { sceneFor } from './scene';
import { artWeather } from '../../game/scenarios/scenarios';

/** Large cinematic illustration of the current moment, with weather overlay and a caption. */
export function SceneView() {
  const { state } = useGame();
  const { L } = useT();
  const reduced = useReducedMotion();
  if (!state) return null;
  const night = state.phase === 'night';
  const id = sceneFor(state);
  const weather = artWeather(state.scenario, state.weather);
  const ev = state.currentEventId ? EVENT_MAP[state.currentEventId] : undefined;
  const caption = (state.phase === 'event' || state.phase === 'outcome') && ev ? L(ev.title) : L(LOCATIONS[state.location].name);
  return (
    <figure className={`scene${night ? ' scene--night' : ''} scene--${state.phase}`} aria-hidden="true">
      <div className="scene__frame" key={`${id}-${night}`}>
        <SceneArt id={id} weather={weather} night={night} className="scene__art" />
        <WeatherFx weather={weather} reducedMotion={reduced} className="scene__fx" />
      </div>
      <div className="scene__shade" />
      <figcaption className="scene__caption">{caption}</figcaption>
    </figure>
  );
}
