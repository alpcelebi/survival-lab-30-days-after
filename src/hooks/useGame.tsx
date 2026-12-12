import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as G from '../game/engine/game';
import { evaluateAchievements } from '../game/achievements/achievements';
import type { AchievementContext, Difficulty, GameState, ItemId, Profile, ScenarioId } from '../game/models/types';
import * as S from '../services/storage/storage';
import type { Settings } from '../services/storage/storage';

/**
 * Application store. Wraps the pure engine (src/game/engine) with persistence,
 * achievements and profile statistics. Every engine transition is phase-guarded,
 * so rapid double clicks can never apply an action twice.
 */
export type Screen = 'menu' | 'scenario' | 'intro' | 'game' | 'achievements' | 'statistics' | 'settings' | 'howto' | 'credits' | 'ending';

interface Ctx {
  screen: Screen;
  go: (s: Screen) => void;
  state: GameState | null;
  profile: Profile;
  settings: Settings;
  setSettings: (p: Partial<Settings>) => void;
  hasSave: boolean;
  saveRecovered: boolean;
  lastSavedAt: number | null;
  storageOk: boolean;
  toasts: string[];           // achievement ids waiting to be shown
  dismissToast: () => void;
  newGame: (d: Difficulty, seed?: number, scenario?: ScenarioId) => void;
  /** Scenario chosen on the selection screen (used by the intro). */
  pendingScenario: ScenarioId;
  setPendingScenario: (s: ScenarioId) => void;
  continueGame: () => void;
  beginDay: () => void;
  choose: (choiceId: string) => void;
  continueOutcome: () => void;
  campAction: (a: G.CampAction) => void;
  useItem: (id: ItemId) => void;
  dropItem: (id: ItemId, qty?: number) => void;
  endDay: () => void;
  nextDay: () => void;
  resetCurrent: () => void;
  resetAll: () => void;
  importSave: (text: string) => boolean;
  exportSave: () => string | null;
}

const GameCtx = createContext<Ctx | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => S.loadGame(), []);
  const [state, setState] = useState<GameState | null>(initial.state);
  const [profile, setProfile] = useState<Profile>(() => S.loadProfile());
  const [settings, setSettingsState] = useState<Settings>(() => S.loadSettings());
  const [screen, setScreen] = useState<Screen>('menu');
  const [pendingScenario, setPendingScenario] = useState<ScenarioId>('city');
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [toasts, setToasts] = useState<string[]>([]);
  const stateRef = useRef(state);
  const profileRef = useRef(profile);
  stateRef.current = state;
  profileRef.current = profile;

  const setSettings = useCallback((p: Partial<Settings>) => {
    setSettingsState((prev) => { const n = { ...prev, ...p }; S.saveSettings(n); return n; });
  }, []);

  /** Commits a transition: achievements, profile stats, persistence. */
  const commit = useCallback((next: GameState, prev: GameState | null, trigger: AchievementContext['trigger']) => {
    if (next === prev) return; // guarded no-op (invalid or duplicate action)
    let p = profileRef.current;
    const s = next;
    // Ending / game-over bookkeeping happens exactly once (when phase first becomes 'ended').
    if (s.phase === 'ended' && prev?.phase !== 'ended') {
      const st = { ...p.stats };
      const daysSurvived = s.gameOver ? s.day - 1 : s.day;
      st.longestSurvival = Math.max(st.longestSurvival, daysSurvived);
      st.totalDays += daysSurvived;
      st.charactersHelped += s.helped.length;
      if (s.ending) {
        st.gamesCompleted += 1;
        st.completedByDifficulty = { ...st.completedByDifficulty, [s.difficulty]: st.completedByDifficulty[s.difficulty] + 1 };
        if (!p.endings.includes(s.ending)) p = { ...p, endings: [...p.endings, s.ending] };
      } else st.deaths += 1;
      p = { ...p, stats: st };
      trigger = s.ending ? 'ending' : trigger;
    }
    const seen = new Set(p.stats.eventsSeen);
    if (s.currentEventId && !seen.has(s.currentEventId)) p = { ...p, stats: { ...p.stats, eventsSeen: [...seen, s.currentEventId] } };
    const unlocked = evaluateAchievements({ state: s, profile: p, trigger });
    if (unlocked.length) {
      const now = Date.now();
      const ach = { ...p.achievements };
      unlocked.forEach((id) => { ach[id] = now; });
      p = { ...p, achievements: ach };
      s.runAchievements = [...s.runAchievements, ...unlocked.filter((id) => !s.runAchievements.includes(id))];
      if (s.phase === 'outcome' && s.lastOutcome) s.lastOutcome = { ...s.lastOutcome, achievements: [...s.lastOutcome.achievements, ...unlocked] };
      if (s.phase === 'night' && s.lastNight) s.lastNight = { ...s.lastNight, achievements: [...s.lastNight.achievements, ...unlocked] };
      setToasts((t) => [...t, ...unlocked]);
    }
    if (s.phase === 'ended') {
      // Recompute score after achievements of the final transition are known.
      s.score = G.computeFinalScore(s);
      if (s.score > p.stats.bestScore) p = { ...p, stats: { ...p.stats, bestScore: s.score } };
    }
    if (p !== profileRef.current) { profileRef.current = p; setProfile(p); S.saveProfile(p); }
    stateRef.current = s;
    setState(s);
    if (S.saveGame(s)) setLastSavedAt(Date.now());
    if (s.phase === 'ended') setScreen('ending');
  }, []);

  const run = useCallback((fn: (s: GameState) => GameState, trigger: AchievementContext['trigger']) => {
    const prev = stateRef.current;
    if (!prev) return;
    commit(fn(prev), prev, trigger);
  }, [commit]);

  const api: Ctx = {
    screen, go: setScreen, state, profile, settings, setSettings,
    hasSave: !!state && state.phase !== 'ended',
    saveRecovered: initial.recovered, lastSavedAt, storageOk: S.storageAvailable(), toasts,
    dismissToast: () => setToasts((t) => t.slice(1)),
    pendingScenario, setPendingScenario,
    newGame: (d, seed, scenario) => {
      const s = G.newGame(d, seed, scenario ?? pendingScenario);
      const p = { ...profileRef.current, stats: { ...profileRef.current.stats, gamesStarted: profileRef.current.stats.gamesStarted + 1 } };
      profileRef.current = p; setProfile(p); S.saveProfile(p);
      commit(s, null, 'choice');
      setScreen('game');
    },
    continueGame: () => { if (stateRef.current) setScreen(stateRef.current.phase === 'ended' ? 'ending' : 'game'); },
    beginDay: () => run(G.beginDay, 'choice'),
    choose: (id) => run((s) => G.choose(s, id), 'choice'),
    continueOutcome: () => run(G.continueFromOutcome, 'choice'),
    campAction: (a) => run((s) => G.campAction(s, a), 'camp'),
    useItem: (id) => run((s) => G.useItem(s, id), 'item'),
    dropItem: (id, q) => run((s) => G.dropItem(s, id, q), 'item'),
    endDay: () => run(G.endDay, 'night'),
    nextDay: () => run(G.nextDay, 'night'),
    resetCurrent: () => { S.clearGame(); stateRef.current = null; setState(null); setScreen('menu'); },
    resetAll: () => {
      S.resetAll(); stateRef.current = null; setState(null);
      const p = S.loadProfile(); profileRef.current = p; setProfile(p);
      setSettingsState(S.loadSettings()); setScreen('menu');
    },
    importSave: (text) => { const s = S.importSave(text); if (!s) return false; stateRef.current = s; setState(s); S.saveGame(s); return true; },
    exportSave: () => (stateRef.current ? S.exportSave(stateRef.current) : null),
  };

  // Persist language & keep <html lang> in sync.
  useEffect(() => { document.documentElement.lang = settings.lang; }, [settings.lang]);

  return <GameCtx.Provider value={api}>{children}</GameCtx.Provider>;
}

export function useGame(): Ctx {
  const c = useContext(GameCtx);
  if (!c) throw new Error('useGame outside GameProvider');
  return c;
}
