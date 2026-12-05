import type { WeatherId } from '../../game/models/types';

export type MusicTheme = 'menu' | 'explore' | 'finale';
export type SfxName =
  | 'click' | 'select' | 'pickup' | 'gain' | 'loss' | 'warning' | 'achievement'
  | 'dayTransition' | 'endingGood' | 'gameOver' | 'radio';

export interface AudioVolumes { master: number; music: number; sfx: number; musicOn: boolean; sfxOn: boolean }

/** Audio engine contract (implemented in ./audio.ts with the Web Audio API, no files). */
export interface AudioEngine {
  /** Must be called from a user gesture (click/key). Safe to call repeatedly. */
  unlock(): void;
  setVolumes(v: AudioVolumes): void;
  /** Crossfades to a theme; null fades music out. */
  playMusic(theme: MusicTheme | null): void;
  /** Environmental layers: wind, rain, thunder, city ambience, night. */
  setAmbience(a: { weather: WeatherId | null; night: boolean }): void;
  sfx(name: SfxName): void;
  /** Suspend processing when the tab is hidden; resume when visible. */
  suspend(): void;
  resume(): void;
}
