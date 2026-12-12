import { describe, expect, it } from 'vitest';
import * as G from '../../src/game/engine/game';
import { EVENTS, eventsFor } from '../../src/game/events';
import { ENDINGS } from '../../src/game/endings/endings';
import { LOCATIONS, locationsFor } from '../../src/game/world/locations';
import { SCENARIOS, totalDaysOf } from '../../src/game/scenarios/scenarios';
import { CHARACTERS } from '../../src/game/characters/characters';
import { chapterOf } from '../../src/game/balance/config';
import { resolveNight, threatChance } from '../../src/game/engine/night';
import { migrate, validateSave } from '../../src/services/storage/storage';
import { translate } from '../../src/locales/i18n';
import { Rng } from '../../src/game/utils/rng';
import { SCENARIO_IDS, type ScenarioId } from '../../src/game/models/types';
import { morningOf, playDay, heal } from './helpers';

const NEW: ScenarioId[] = ['island', 'blizzard', 'mars'];

describe('scenarios', () => {
  it('defines four scenarios; the original city keeps 30 days, the new ones last 20', () => {
    expect(SCENARIO_IDS).toEqual(['city', 'island', 'blizzard', 'mars']);
    expect(totalDaysOf({ scenario: 'city' })).toBe(30);
    for (const sc of NEW) expect(totalDaysOf({ scenario: sc })).toBe(20);
  });

  it.each(NEW)('%s has its own start, locations, endings and six fixed milestones', (sc) => {
    const def = SCENARIOS[sc];
    const s = G.newGame('survivor', 7, sc);
    expect(s.scenario).toBe(sc);
    expect(s.location).toBe(def.startLocation);
    expect(s.shelter.id).toBe(def.startShelter);
    expect(LOCATIONS[def.startLocation].scenario).toBe(sc);
    expect(locationsFor(sc).length).toBeGreaterThanOrEqual(7);
    expect(ENDINGS.filter((e) => e.scenario === sc)).toHaveLength(3);
    const fixed = eventsFor(sc).filter((e) => e.fixedDay).map((e) => e.fixedDay).sort((a, b) => a! - b!);
    expect(fixed).toEqual([1, 4, 8, 12, 16, 20]);
    expect(eventsFor(sc).filter((e) => !e.repeatable).length).toBeGreaterThanOrEqual(28);
    expect(eventsFor(sc).filter((e) => e.category === 'threat').length).toBeGreaterThanOrEqual(7);
  });

  it('never mixes events across scenarios', () => {
    for (const sc of SCENARIO_IDS) {
      for (let seed = 1; seed <= 6; seed++) {
        let s = morningOf(1, 'story', seed, sc);
        for (let d = 0; d < 6 && s.phase !== 'ended'; d++) {
          s = heal(s);
          const b = G.beginDay(s);
          expect(EVENTS.find((e) => e.id === b.currentEventId)!.scenario ?? 'city').toBe(sc);
          s = playDay(s);
        }
      }
    }
  });

  it('maps 20 days onto five chapters', () => {
    expect([1, 4, 5, 8, 9, 12, 13, 16, 17, 20].map((d) => chapterOf(d, 20))).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  });

  it('a full new-scenario run ends on day 20 with one of its own endings', () => {
    for (const sc of NEW) {
      let s = G.newGame('story', 3, sc);
      for (let i = 0; i < 25 && s.phase !== 'ended'; i++) s = playDay(heal(s));
      expect(s.phase).toBe('ended');
      expect(s.day).toBe(20);
      expect(ENDINGS.find((e) => e.id === s.ending)!.scenario).toBe(sc);
    }
  });

  it('night threats only start after day 1 and scale with difficulty', () => {
    const s1 = morningOf(1, 'survivor', 1, 'island');
    expect(threatChance(s1)).toBe(0);
    const story = morningOf(14, 'story', 1, 'island'), night = morningOf(14, 'nightmare', 1, 'island');
    story.shelter = { ...night.shelter };
    expect(threatChance(night)).toBeGreaterThan(threatChance(story));
    expect(threatChance(night)).toBeLessThanOrEqual(0.45);
  });

  it('night threats can steal and hurt, and the report says so', () => {
    let hits = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const s = morningOf(18, 'nightmare', seed, 'blizzard');
      s.shelter = { ...s.shelter, safety: 0, condition: 10 };
      const r = resolveNight(s, new Rng(seed));
      if (r.threat) { hits++; expect(r.threat.text.en.length).toBeGreaterThan(20); expect(r.notes[0]).toEqual(r.threat.text); }
    }
    expect(hits).toBeGreaterThan(3);
  });

  it('blizzard nights burn firewood and melt snow; Mars leaks when the hull is damaged', () => {
    const b = morningOf(5, 'survivor', 1, 'blizzard'); b.inventory.firewood = 2; b.stats.water = 50;
    resolveNight(b, new Rng(1));
    expect(b.inventory.firewood).toBe(1);
    const m = morningOf(5, 'survivor', 1, 'mars'); m.shelter.condition = 20; m.stats.water = 80;
    const r = resolveNight(m, new Rng(1));
    expect(r.notes.some((n) => /leaking/.test(n.en))).toBe(true);
  });

  it('every creature nemesis has a three-step arc in its own scenario', () => {
    const arcs: Record<string, ScenarioId> = { oneEye: 'city', oldScar: 'island', ghost: 'blizzard', crawler: 'mars' };
    for (const [id, sc] of Object.entries(arcs)) {
      const evs = CHARACTERS[id as keyof typeof CHARACTERS].events.map((e) => EVENTS.find((x) => x.id === e)!);
      expect(evs.length, id).toBeGreaterThanOrEqual(3);
      evs.forEach((e) => expect(e.scenario ?? 'city').toBe(sc));
      expect(evs.every((e) => e.category === 'threat')).toBe(true);
    }
  });

  it('saves keep the scenario and old saves migrate to the city', () => {
    const s = G.newGame('survivor', 4, 'mars');
    expect(validateSave(JSON.parse(JSON.stringify(s)))!.scenario).toBe('mars');
    const old = JSON.parse(JSON.stringify(G.newGame('survivor', 4)));
    old.version = 2; delete old.scenario;
    expect(validateSave(migrate(old))!.scenario).toBe('city');
  });

  it('Mars renames water to oxygen in both languages', () => {
    expect(translate('en', 'stat.water', undefined, 'mars')).toBe('Oxygen');
    expect(translate('tr', 'stat.water', undefined, 'mars')).toBe('Oksijen');
    expect(translate('en', 'stat.water', undefined, 'city')).toBe('Water');
  });
});
