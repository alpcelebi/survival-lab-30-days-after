/**
 * ART CONTRACT (implemented by Agent 02). All art is original procedural SVG drawn in code:
 * no image files, no external fonts, no generated bitmaps.
 * Every component renders a responsive <svg> with a viewBox; scenes use preserveAspectRatio="xMidYMid slice",
 * icons/badges "xMidYMid meet". Decorative art is aria-hidden; the Logo carries role="img" + aria-label.
 *
 * Exported names and prop signatures are a shared contract with the UI — keep them stable.
 */
export { SceneArt, SCENES } from './scenes';
export type { SceneProps } from './scenes';
export { Portrait } from './portraits';
export { ItemIcon } from './icons';
export { Badge, BADGE_IDS } from './badges';
export type { BadgeId } from './badges';
export { EndingArt } from './endings';
export { GameOverArt, IntroArt, ChapterArt, MenuBackground } from './cinematic';
export { Logo, Emblem } from './logo';
/** City map base art; markers are placed by the UI using LOCATIONS[x,y] percentages on a 100x100 viewBox. */
export { CityMapArt } from './map';
/** Overlay weather effects (rain, fog, snow/cold, storm glow). Respects reducedMotion. */
export { WeatherFx } from './weatherfx';
export { ScenarioMapArt } from './scenarioMap';
