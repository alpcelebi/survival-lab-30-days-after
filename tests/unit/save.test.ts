import { SAVE_VERSION } from '../../src/game/balance/config';
import { beforeEach, describe, expect, it } from 'vitest';
import * as G from '../../src/game/engine/game';
import * as S from '../../src/services/storage/storage';
import { emptyProfile } from '../../src/game/achievements/achievements';
import { clone, availableChoices, playDay, heal } from './helpers';
import { EVENT_MAP } from '../../src/game/events';

describe('save system', () => {
  beforeEach(() => S.useMemoryStorage());

  it('creates and loads a save identically (refresh restoration)', () => {
    const s = G.beginDay(G.newGame('survivor', 7));
    expect(S.saveGame(s)).toBe(true);
    const { state } = S.loadGame();
    expect(state).toEqual(s);
    expect(state!.currentEventId).toBe(s.currentEventId);
  });

  it('restores seed, rng and pending consequences so play continues identically', () => {
    let a = G.newGame('story', 99);
    for (let i = 0; i < 6; i++) a = playDay(heal(a));
    S.saveGame(a);
    const b = S.loadGame().state!;
    expect(b.pending).toEqual(a.pending);
    expect(b.rngState).toBe(a.rngState);
    expect(G.beginDay(b).currentEventId).toBe(G.beginDay(a).currentEventId);
  });

  it('migrates a v1 save to the current schema', () => {
    const s = clone(G.newGame('story', 3)) as unknown as Record<string, unknown>;
    s.version = 1; delete s.lastCamp; delete s.runAchievements; delete s.eventDayLog;
    const m = S.validateSave(s);
    expect(m).not.toBeNull();
    expect(m!.version).toBe(SAVE_VERSION);
    expect(m!.runAchievements).toEqual([]);
  });

  it('recovers from corrupted saves and keeps a backup', () => {
    const kv = { m: new Map<string, string>(), getItem(k: string) { return this.m.get(k) ?? null; }, setItem(k: string, v: string) { this.m.set(k, v); }, removeItem(k: string) { this.m.delete(k); } };
    S.useMemoryStorage(kv);
    kv.setItem(S.KEYS.save, '{not json');
    expect(S.loadGame()).toEqual({ state: null, recovered: true });
    expect(kv.getItem(S.KEYS.backup)).toBe('{not json');
    const bad = { ...G.newGame('story', 1), currentEventId: 'nope', phase: 'event' };
    kv.setItem(S.KEYS.save, JSON.stringify(bad));
    expect(S.loadGame().state).toBeNull();
  });

  it('rejects invalid days and sanitizes tampered inventories on import', () => {
    const s = G.newGame('story', 5);
    const tampered = JSON.parse(S.exportSave(s));
    tampered.save.inventory = { cannedFood: -3, waterBottle: 999, unicorn: 4, bandage: 2 };
    const imported = S.importSave(JSON.stringify(tampered))!;
    expect(imported.inventory).toEqual({ waterBottle: 8, bandage: 2 });
    tampered.save.day = 99;
    expect(S.importSave(JSON.stringify(tampered))).toBeNull();
    expect(S.importSave('garbage')).toBeNull();
  });

  it('persists profile (achievements, statistics) and settings with validation', () => {
    const p = emptyProfile(); p.achievements.first_night = 123; p.stats.gamesStarted = 4;
    S.saveProfile(p);
    expect(S.loadProfile().achievements.first_night).toBe(123);
    expect(S.loadProfile().stats.gamesStarted).toBe(4);
    S.saveSettings({ ...S.DEFAULT_SETTINGS('tr'), master: 7 as never, textSize: 'huge' as never });
    const st = S.loadSettings();
    expect(st.lang).toBe('tr'); expect(st.master).toBe(0.8); expect(st.textSize).toBe('md');
  });

  it('cannot duplicate rewards or consumption after a reload (phase guards)', () => {
    let s = G.beginDay(G.newGame('story', 11));
    const choice = availableChoices(s)[0];
    expect(EVENT_MAP[s.currentEventId!]).toBeTruthy();
    s = G.choose(s, choice.id);
    S.saveGame(s);
    const r = S.loadGame().state!;
    expect(G.choose(r, choice.id)).toBe(r); // already in outcome phase
    let n = G.campAction(G.continueFromOutcome(r), { type: 'rest' });
    n = G.endDay(n);
    S.saveGame(n);
    const r2 = S.loadGame().state!;
    expect(G.endDay(r2)).toBe(r2);
    expect(G.campAction(r2, { type: 'rest' })).toBe(r2);
  });
});
