import { SAVE_VERSION } from '../../game/balance/config';
import { SCENARIOS } from '../../game/scenarios/scenarios';
import { SCENARIO_IDS } from '../../game/models/types';
import { emptyProfile } from '../../game/achievements/achievements';
import { sanitizeInventory } from '../../game/engine/inventory';
import { EVENT_MAP } from '../../game/events';
import { CHARACTER_IDS } from '../../game/characters/characters';
import { LOCATIONS } from '../../game/world/locations';
import type { GameState, Profile } from '../../game/models/types';

export const KEYS = { save: 'survivallab.save', backup: 'survivallab.save.corrupt', profile: 'survivallab.profile', settings: 'survivallab.settings' };

export interface Settings {
  lang: 'en' | 'tr';
  master: number; music: number; sfx: number;
  musicOn: boolean; sfxOn: boolean;
  reducedMotion: boolean;
  textSize: 'sm' | 'md' | 'lg' | 'xl';
}

/** Minimal storage interface so the engine can be tested with an in-memory store. */
export interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }

class MemoryKV implements KV {
  private m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}

function detectKV(): { kv: KV; persistent: boolean } {
  try {
    const ls = globalThis.localStorage;
    const t = '__sl_test';
    ls.setItem(t, '1'); ls.removeItem(t);
    return { kv: ls, persistent: true };
  } catch {
    return { kv: new MemoryKV(), persistent: false };
  }
}

let backend = detectKV();
export const storageAvailable = () => backend.persistent;
export function useMemoryStorage(kv: KV = new MemoryKV()) { backend = { kv, persistent: false }; }

function readJSON(k: string): unknown {
  const raw = backend.kv.getItem(k);
  if (raw == null) return null;
  return JSON.parse(raw);
}
function write(k: string, v: unknown): boolean {
  try { backend.kv.setItem(k, JSON.stringify(v)); return true; } catch { return false; }
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v);

/** Migrates older save schemas forward. v1 saves had no lastCamp/runAchievements/eventDayLog. */
export function migrate(raw: Record<string, unknown>): Record<string, unknown> {
  const s = { ...raw };
  if (s.version === 1) {
    s.lastCamp = s.lastCamp ?? null;
    s.runAchievements = s.runAchievements ?? [];
    s.eventDayLog = s.eventDayLog ?? {};
    s.version = 2;
  }
  if (s.version === 2) {
    s.scenario = s.scenario ?? 'city';
    s.version = 3;
  }
  return s;
}

/** Validates and repairs a parsed save. Returns null if it cannot be trusted. */
export function validateSave(input: unknown): GameState | null {
  if (!isObj(input)) return null;
  const s = migrate(input) as unknown as GameState;
  if (s.version !== SAVE_VERSION) return null;
  if (!SCENARIO_IDS.includes(s.scenario)) return null;
  if (!isNum(s.day) || s.day < 1 || s.day > SCENARIOS[s.scenario].days) return null;
  if (!['story', 'survivor', 'nightmare'].includes(s.difficulty)) return null;
  if (!['morning', 'event', 'outcome', 'camp', 'night', 'ended'].includes(s.phase)) return null;
  if (!isObj(s.stats) || !['health', 'food', 'water', 'energy', 'morale'].every((k) => isNum((s.stats as never)[k]))) return null;
  if (!isNum(s.seed) || !isNum(s.rngState)) return null;
  if (s.currentEventId !== null && !EVENT_MAP[s.currentEventId]) return null;
  if ((s.phase === 'event' || s.phase === 'outcome') && !s.currentEventId) return null;
  if (!isObj(s.characters)) return null;
  // Characters added in later versions start unknown.
  for (const c of CHARACTER_IDS) if (!(s.characters as never)[c]) (s.characters as Record<string, unknown>)[c] = { rel: 0, trust: 20, state: 'unknown', lastSeenDay: null, known: [] };
  if (!CHARACTER_IDS.every((c) => isObj((s.characters as never)[c]))) return null;
  if (!LOCATIONS[s.location]) return null;
  for (const k of ['flags', 'completedEvents', 'pending', 'journal', 'discovered', 'visited', 'helped', 'decisions', 'learned', 'runAchievements'] as const) {
    if (!Array.isArray(s[k])) return null;
  }
  for (const k of Object.keys(s.stats) as (keyof GameState['stats'])[]) s.stats[k] = Math.min(100, Math.max(0, Math.round(s.stats[k])));
  s.inventory = sanitizeInventory(isObj(s.inventory) ? s.inventory : {});
  s.pending = s.pending.filter((p) => isObj(p) && EVENT_MAP[(p as { eventId: string }).eventId] && isNum((p as { day: number }).day));
  s.discovered = s.discovered.filter((l) => LOCATIONS[l]);
  return s;
}

export function loadGame(): { state: GameState | null; recovered: boolean } {
  let parsed: unknown;
  try { parsed = readJSON(KEYS.save); } catch { parsed = undefined; }
  if (parsed === null) return { state: null, recovered: false };
  const state = validateSave(parsed);
  if (!state) {
    // Corrupted: keep a backup copy for debugging, then clear the slot.
    try { const raw = backend.kv.getItem(KEYS.save); if (raw) backend.kv.setItem(KEYS.backup, raw); backend.kv.removeItem(KEYS.save); } catch { /* ignore */ }
    return { state: null, recovered: true };
  }
  return { state, recovered: false };
}

export const saveGame = (s: GameState) => write(KEYS.save, s);
export const clearGame = () => { try { backend.kv.removeItem(KEYS.save); } catch { /* ignore */ } };

export function loadProfile(): Profile {
  try {
    const p = readJSON(KEYS.profile);
    if (isObj(p) && isObj(p.achievements) && isObj(p.stats) && Array.isArray(p.endings)) {
      const base = emptyProfile();
      return { ...base, ...(p as unknown as Profile), stats: { ...base.stats, ...(p.stats as object) } };
    }
  } catch { /* fallthrough */ }
  return emptyProfile();
}
export const saveProfile = (p: Profile) => write(KEYS.profile, p);

export const DEFAULT_SETTINGS = (lang: 'en' | 'tr'): Settings => ({
  lang, master: 0.8, music: 0.6, sfx: 0.8, musicOn: true, sfxOn: true, reducedMotion: false, textSize: 'md',
});

export function detectLang(): 'en' | 'tr' {
  const langs = (globalThis.navigator?.languages ?? [globalThis.navigator?.language ?? 'en']) as readonly string[];
  return langs.some((l) => l?.toLowerCase().startsWith('tr')) ? 'tr' : 'en';
}

export function loadSettings(): Settings {
  const def = DEFAULT_SETTINGS(detectLang());
  try {
    const s = readJSON(KEYS.settings);
    if (isObj(s)) {
      const m = { ...def, ...s } as Settings;
      if (m.lang !== 'en' && m.lang !== 'tr') m.lang = def.lang;
      for (const k of ['master', 'music', 'sfx'] as const) if (!isNum(m[k]) || m[k] < 0 || m[k] > 1) m[k] = def[k];
      if (!['sm', 'md', 'lg', 'xl'].includes(m.textSize)) m.textSize = 'md';
      return m;
    }
  } catch { /* fallthrough */ }
  return def;
}
export const saveSettings = (s: Settings) => write(KEYS.settings, s);

export function resetAll() {
  for (const k of Object.values(KEYS)) { try { backend.kv.removeItem(k); } catch { /* ignore */ } }
}

/** Export/import: a versioned JSON envelope. Imported data is fully validated. */
export function exportSave(s: GameState): string {
  return JSON.stringify({ app: 'survival-lab', exportedAt: new Date().toISOString(), save: s });
}
export function importSave(text: string): GameState | null {
  try {
    const obj = JSON.parse(text);
    if (!isObj(obj) || obj.app !== 'survival-lab') return null;
    return validateSave(obj.save);
  } catch { return null; }
}
