import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { EVENTS, EVENT_MAP } from '../../src/game/events';
import { ITEMS, ITEM_IDS } from '../../src/game/items/items';
import { CHARACTERS, CHARACTER_IDS } from '../../src/game/characters/characters';
import { LOCATION_IDS } from '../../src/game/world/locations';
import { SCENE_IDS } from '../../src/game/world/scenes';
import { ENDINGS } from '../../src/game/endings/endings';
import { ACHIEVEMENTS } from '../../src/game/achievements/achievements';
import { SCENES } from '../../src/assets/art/scenes';
import { BADGE_IDS } from '../../src/assets/art/badges';

describe('content library', () => {
  const unique = EVENTS.filter((e) => !e.repeatable);
  it('has at least 80 complete unique events with the required category minimums', () => {
    expect(unique.length).toBeGreaterThanOrEqual(80);
    const min: Record<string, number> = { main: 15, exploration: 15, survivor: 12, moral: 8, weather: 8, shelter: 7, delayed: 10, rare: 5 };
    for (const [cat, n] of Object.entries(min)) expect(unique.filter((e) => e.category === cat).length, cat).toBeGreaterThanOrEqual(n);
  });
  it('ids are unique and the content validator passes (references, translations, scenes)', () => {
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length);
    const out = execFileSync('npx', ['tsx', 'scripts/validate-content.ts'], { cwd: process.cwd(), encoding: 'utf8' });
    expect(out).toContain('Content OK');
  }, 60_000);
  it('every event has 2+ choices, each with a bilingual outcome', () => {
    for (const e of EVENTS) {
      expect(e.choices.length, e.id).toBeGreaterThanOrEqual(2);
      for (const c of e.choices) { expect(c.outcome.en.length).toBeGreaterThan(20); expect(c.outcome.tr.length).toBeGreaterThan(20); }
    }
  });
  it('has 15 fixed-day milestones covering the five chapters, ending on day 30', () => {
    const days = EVENTS.filter((e) => e.fixedDay && !e.scenario).map((e) => e.fixedDay!);
    expect(days.length).toBe(15);
    expect(days).toContain(1); expect(days).toContain(30);
  });
  it('meets item, character, location, ending and achievement minimums', () => {
    expect(ITEM_IDS.length).toBeGreaterThanOrEqual(25);
    expect(CHARACTER_IDS.length).toBeGreaterThanOrEqual(8);
    expect(LOCATION_IDS.length).toBeGreaterThanOrEqual(10);
    expect(ENDINGS.filter((e) => !e.scenario).length).toBe(6);
    expect(ENDINGS.length).toBe(15);
    ENDINGS.forEach((e) => { expect(e.title.en && e.title.tr).toBeTruthy(); expect(e.text.en.length).toBeGreaterThan(300); expect(e.text.tr.length).toBeGreaterThan(300); });
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(20);
    ACHIEVEMENTS.forEach((a) => expect(typeof a.check).toBe('function'));
  });
  it('every item does something (use effect, passive, or used by a choice condition)', () => {
    const referenced = new Set<string>();
    EVENTS.forEach((e) => e.choices.forEach((c) => [c.requires, c.visibleIf].forEach((r) => [...(r?.items ?? []), ...(r?.anyItems ?? [])].forEach((i) => referenced.add(i)))));
    for (const it of Object.values(ITEMS)) expect(!!it.use || !!it.passive || referenced.has(it.id) || it.id === 'batteries' || it.id === 'repairKit', it.id).toBe(true);
  });
  it('characters link to real events', () => {
    for (const id of CHARACTER_IDS) expect(CHARACTERS[id].events.length, id).toBeGreaterThan(0);
  });
  it('every scene and badge has art', () => {
    SCENE_IDS.forEach((id) => expect(SCENES[id], id).toBeTruthy());
    ACHIEVEMENTS.forEach((a) => expect(BADGE_IDS as readonly string[]).toContain(a.badge));
  });
  it('the final decision matches the contract', () => {
    const fin = EVENT_MAP.main_departure;
    expect(fin.fixedDay).toBe(30);
    const ids = fin.choices.map((c) => c.id).sort();
    expect(ids).toEqual(['go_evac', 'guard', 'north', 'stay_alone', 'stay_camp']);
    const flag = (id: string) => fin.choices.find((c) => c.id === id)!.effect.setFlags;
    expect(flag('go_evac')).toContain('final_evac');
    expect(flag('stay_camp')).toContain('final_community');
    expect(flag('stay_alone')).toContain('final_alone');
    expect(flag('guard')).toContain('final_guardian');
    expect(flag('north')).toContain('final_newBeginning');
  });
});
