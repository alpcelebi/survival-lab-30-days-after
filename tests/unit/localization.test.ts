import { describe, expect, it } from 'vitest';
import en from '../../src/locales/en';
import tr from '../../src/locales/tr';
import { translate } from '../../src/locales/i18n';
import { EVENTS } from '../../src/game/events';
import { ITEMS } from '../../src/game/items/items';
import { CHARACTERS } from '../../src/game/characters/characters';
import { LOCATIONS } from '../../src/game/world/locations';
import { ENDINGS } from '../../src/game/endings/endings';
import { ACHIEVEMENTS } from '../../src/game/achievements/achievements';
import { CHAPTER_TITLES } from '../../src/game/engine/game';
import type { Loc } from '../../src/game/models/types';

const locs: [string, Loc][] = [];
EVENTS.forEach((e) => {
  locs.push([`${e.id}.title`, e.title], [`${e.id}.text`, e.text]);
  e.choices.forEach((c) => { locs.push([`${e.id}.${c.id}`, c.text], [`${e.id}.${c.id}.out`, c.outcome]); if (c.risk) locs.push([`${e.id}.${c.id}.risk`, c.risk.outcome]); });
});
Object.values(ITEMS).forEach((i) => locs.push([`item.${i.id}`, i.name], [`item.${i.id}.d`, i.desc]));
Object.values(CHARACTERS).forEach((c) => locs.push([`char.${c.id}.bio`, c.bio], [`char.${c.id}.role`, c.role]));
Object.values(LOCATIONS).forEach((l) => locs.push([`loc.${l.id}`, l.name], [`loc.${l.id}.d`, l.desc]));
ENDINGS.forEach((e) => locs.push([`end.${e.id}`, e.title], [`end.${e.id}.t`, e.text]));
ACHIEVEMENTS.forEach((a) => locs.push([`ach.${a.id}`, a.name], [`ach.${a.id}.d`, a.desc]));
CHAPTER_TITLES.forEach((c, i) => locs.push([`chapter${i}`, c]));

describe('localization', () => {
  it('UI dictionaries have identical, non-empty key sets', () => {
    expect(Object.keys(tr).sort()).toEqual(Object.keys(en).sort());
    for (const [k, v] of Object.entries(tr)) expect(String(v).trim(), k).not.toBe('');
    for (const [k, v] of Object.entries(en)) expect(String(v).trim(), k).not.toBe('');
  });
  it('all game content is complete in both languages', () => {
    expect(locs.length).toBeGreaterThan(900);
    for (const [k, l] of locs) { expect(l.en.trim(), k).not.toBe(''); expect(l.tr.trim(), k).not.toBe(''); }
  });
  it('detects untranslated content (long identical EN/TR strings)', () => {
    const same = locs.filter(([, l]) => l.en.length > 25 && l.en === l.tr).map(([k]) => k);
    expect(same).toEqual([]);
  });
  it('Turkish narrative actually uses Turkish characters', () => {
    const turkish = locs.filter(([, l]) => /[çğıöşüÇĞİÖŞÜ]/.test(l.tr)).length;
    expect(turkish / locs.length).toBeGreaterThan(0.7);
  });
  it('builds bilingual share summaries with variables', () => {
    const vars = { days: 30, ending: 'X', difficulty: 'Y', score: 1234 };
    const e = translate('en', 'share.summarySurvived' as never, vars);
    const t = translate('tr', 'share.summarySurvived' as never, vars);
    expect(e).toContain('30'); expect(e).toContain('1234');
    expect(t).toContain('30'); expect(t).toContain('1234');
    expect(e).not.toBe(t);
    expect(e).not.toMatch(/\{\w+\}/); expect(t).not.toMatch(/\{\w+\}/);
  });
});
