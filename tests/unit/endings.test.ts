import { describe, expect, it } from 'vitest';
import * as G from '../../src/game/engine/game';
import { resolveEnding, gameOverText } from '../../src/game/engine/endings';
import { scoreBreakdown } from '../../src/game/engine/score';
import { SCORE, DIFFICULTY } from '../../src/game/balance/config';
import { simulate } from '../../src/game/sim/simulate';
import { evaluateAchievements, emptyProfile } from '../../src/game/achievements/achievements';
import type { Difficulty, EndingId, GameState, ScenarioId } from '../../src/game/models/types';

const base = () => { const s = G.newGame('survivor', 1); s.day = 30; return s; };
const withFlags = (flags: string[], mut?: (s: GameState) => void) => { const s = base(); s.flags.push(...flags); mut?.(s); return s; };

describe('ending resolution (priority rules)', () => {
  it('resolves each ending from its explicit conditions', () => {
    expect(resolveEnding(withFlags(['final_evac', 'true_route']))).toBe('evacuation');
    expect(resolveEnding(withFlags(['final_evac']))).toBe('lostSignal');
    expect(resolveEnding(withFlags(['final_community', 'camp_member'], (s) => { s.characters.marta.rel = 30; }))).toBe('community');
    expect(resolveEnding(withFlags(['final_alone']))).toBe('lone');
    expect(resolveEnding(withFlags(['final_guardian'], (s) => { s.helped = ['nadia', 'kai', 'novaks', 'wren']; }))).toBe('guardian');
    expect(resolveEnding(withFlags(['final_newBeginning', 'truth_found', 'radio_repaired'], (s) => { s.characters.iris.rel = 40; s.inventory.compass = 1; }))).toBe('newBeginning');
  });
  it('falls back deterministically when conditions are incomplete', () => {
    expect(resolveEnding(withFlags(['final_newBeginning', 'truth_found'], (s) => { s.characters.iris.rel = 40; s.inventory.compass = 1; }))).toBe('lone');
    expect(resolveEnding(withFlags(['final_community', 'camp_member', 'camp_banned'], (s) => { s.characters.marta.rel = 50; }))).toBe('lone');
    expect(resolveEnding(withFlags(['final_guardian'], (s) => { s.helped = ['nadia']; }))).toBe('lone');
    expect(resolveEnding(base())).toBe('lone');
  });
  it('contextual game-over text reflects circumstances in both languages', () => {
    const s = base(); s.day = 12; s.stats.water = 0; s.stats.health = 0;
    const t = gameOverText(s);
    expect(t.en).toMatch(/Day 12/); expect(t.en).toMatch(/Thirst/);
    expect(t.tr).toMatch(/12\. gün/); expect(t.tr).toMatch(/Susuzluk/);
  });
});

/** Fixed, reproducible gameplay paths through the real engine and content (found with scripts/find-ending-paths.ts). */
const PATHS: [EndingId, Difficulty, number, ScenarioId?][] = [
  ['evacuation', 'survivor', 1], ['community', 'survivor', 1], ['lone', 'survivor', 1],
  ['guardian', 'survivor', 1], ['lostSignal', 'survivor', 1], ['newBeginning', 'survivor', 1],
  ['newBeginning', 'nightmare', 64], ['guardian', 'nightmare', 64], ['evacuation', 'story', 1],
  ['islandRescue', 'survivor', 2, 'island'], ['islandRaft', 'survivor', 2, 'island'], ['islandCastaway', 'survivor', 1, 'island'],
  ['blizzardSafeZone', 'survivor', 1, 'blizzard'], ['blizzardAirlift', 'survivor', 5, 'blizzard'], ['blizzardThaw', 'survivor', 2, 'blizzard'],
  ['marsAscent', 'survivor', 1, 'mars'], ['marsRescue', 'survivor', 1, 'mars'], ['marsLastLog', 'survivor', 1, 'mars'],
];
describe('deterministic ending paths', () => {
  for (const [ending, diff, seed, scenario = 'city'] of PATHS) {
    it(`${ending} on ${diff} (seed ${seed})`, () => {
      const r = simulate(seed, diff, 'goal', ending, scenario);
      expect(r.died).toBe(false);
      expect(r.ending).toBe(ending);
      expect(r.choices).toHaveLength(scenario === 'city' ? 30 : 20);
      // Reproducible: identical second run.
      expect(simulate(seed, diff, 'goal', ending, scenario).choices).toEqual(r.choices);
    });
  }
});

describe('score', () => {
  it('follows the documented formula', () => {
    const s = withFlags(['final_evac', 'true_route']);
    s.ending = 'evacuation'; s.helped = ['kai', 'nadia']; s.runAchievements = ['first_night'];
    const b = scoreBreakdown(s);
    const statSum = Object.values(s.stats).reduce((a, x) => a + x, 0);
    expect(b.parts).toEqual({ days: 30 * SCORE.perDay, stats: statSum * SCORE.perStatPoint, helped: 2 * SCORE.perHelped, discoveries: s.discovered.length * SCORE.perDiscovery, achievements: SCORE.perAchievement, ending: SCORE.ending.evacuation });
    expect(b.total).toBe(Math.round(b.subtotal * DIFFICULTY.survivor.scoreMult));
  });
});

describe('achievements', () => {
  it('unlock only when their conditions hold', () => {
    const p = emptyProfile();
    const s = G.newGame('story', 2);
    expect(evaluateAchievements({ state: s, profile: p, trigger: 'choice' })).toEqual([]);
    s.helped = ['kai']; s.flags.push('camp_member');
    const got = evaluateAchievements({ state: s, profile: p, trigger: 'choice' });
    expect(got).toContain('helping_hand'); expect(got).toContain('community_member');
    expect(got).not.toContain('radio_restored');
    p.achievements.helping_hand = 1;
    expect(evaluateAchievements({ state: s, profile: p, trigger: 'choice' })).not.toContain('helping_hand');
  });
  it('ending achievements require the actual ending', () => {
    const s = withFlags([]); s.ending = 'guardian'; s.phase = 'ended';
    const got = evaluateAchievements({ state: s, profile: emptyProfile(), trigger: 'ending' });
    expect(got).toContain('guardian'); expect(got).toContain('thirty_days'); expect(got).not.toContain('evacuation_complete');
  });
});

describe('simulation sanity', () => {
  it('no blocked days, valid inventories, no repeated unique events; difficulty ordering holds', () => {
    const rate: Record<string, number> = {};
    for (const d of ['story', 'survivor', 'nightmare'] as Difficulty[]) {
      let ok = 0;
      for (let i = 0; i < 40; i++) {
        const r = simulate(500 + i, d, (['resource', 'explore', 'riskAverse', 'relationship'] as const)[i % 4]);
        expect(r.invalidInventory).toBe(false);
        const u = r.events.filter((e) => !e.startsWith('fb_'));
        expect(new Set(u).size).toBe(u.length);
        if (!r.died) ok++;
      }
      rate[d] = ok;
    }
    expect(rate.story).toBeGreaterThanOrEqual(rate.survivor);
    expect(rate.survivor).toBeGreaterThanOrEqual(rate.nightmare);
    expect(rate.nightmare).toBeGreaterThan(0);
  }, 60_000);
});
