import { useEffect, useRef } from 'react';
import { useGame } from '../hooks/useGame';
import { CRITICAL_THRESHOLD, chapterOf } from '../game/balance/config';
import { artWeather, totalDaysOf } from '../game/scenarios/scenarios';
import { EVENT_MAP } from '../game/events';
import { audio } from '../services/audio/audio';
import type { MusicTheme, SfxName } from '../services/audio/types';

/**
 * Global side effects: <html> classes for settings, audio unlock/volumes/music/ambience,
 * global button click sounds, game-state driven sound cues and tab visibility handling.
 */
export function useAppEffects() {
  const { settings, screen, state } = useGame();

  // Settings → document.
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('reduced-motion', settings.reducedMotion);
    html.dataset.textSize = settings.textSize;
  }, [settings.reducedMotion, settings.textSize]);

  // Audio unlock on the first user gesture + global click sounds + visibility.
  useEffect(() => {
    const unlock = () => {
      audio.unlock();
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest?.('button, [role="tab"]') as HTMLElement | null;
      if (!btn || (btn as HTMLButtonElement).disabled) return;
      const name = btn.dataset.sfx;
      if (name === 'none') return;
      audio.sfx((name as SfxName) || 'click');
    };
    document.addEventListener('click', onClick, true);
    const onVis = () => (document.visibilityState === 'hidden' ? audio.suspend() : audio.resume());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Volumes.
  useEffect(() => {
    audio.setVolumes({ master: settings.master, music: settings.music, sfx: settings.sfx, musicOn: settings.musicOn, sfxOn: settings.sfxOn });
  }, [settings.master, settings.music, settings.sfx, settings.musicOn, settings.sfxOn]);

  // Music theme.
  const inGame = screen === 'game' && !!state;
  const chapter = state ? chapterOf(state.day, totalDaysOf(state)) : 1;
  const theme: MusicTheme = screen === 'ending' ? 'finale' : inGame ? (chapter >= 5 ? 'finale' : 'explore') : 'menu';
  useEffect(() => { audio.playMusic(theme); }, [theme]);

  // Ambience.
  const weather = inGame ? artWeather(state!.scenario, state!.weather) : null;
  const night = inGame && state!.phase === 'night';
  useEffect(() => { audio.setAmbience({ weather, night }); }, [weather, night]);

  // State-driven cues.
  const prev = useRef<{ health: number; day: number; eventId: string | null } | null>(null);
  useEffect(() => {
    if (!state) { prev.current = null; return; }
    const p = prev.current;
    if (p) {
      if (p.health > CRITICAL_THRESHOLD && state.stats.health <= CRITICAL_THRESHOLD && state.stats.health > 0) audio.sfx('warning');
      if (state.day > p.day) audio.sfx('dayTransition');
      if (state.currentEventId && state.currentEventId !== p.eventId) {
        const scene = EVENT_MAP[state.currentEventId]?.scene;
        if (scene === 'radio_room' || scene === 'radio_tower') audio.sfx('radio');
      }
    }
    prev.current = { health: state.stats.health, day: state.day, eventId: state.currentEventId };
  }, [state]);
}
