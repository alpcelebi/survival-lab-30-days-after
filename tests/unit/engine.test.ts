import { describe, expect, it } from 'vitest';
import * as G from '../../src/game/engine/game';
import { CHAPTERS, DIFFICULTY, LOW_ENERGY_RISK, SAVE_VERSION, TOTAL_DAYS, chapterOf } from '../../src/game/balance/config';
import { EVENTS, EVENT_MAP } from '../../src/game/events';
import { isEligible, selectEvent } from '../../src/game/engine/selector';
import { Rng } from '../../src/game/utils/rng';
import type { Difficulty, GameEvent, GameState } from '../../src/game/models/types';
import { availableChoices, clone, heal, morningOf, playDay } from './helpers';

const DIFFS: Difficulty[] = ['story', 'survivor', 'nightmare'];

/** Puts a state into the 'event' phase on a given event (bypassing selection). */
function atEvent(s: GameState, eventId: string): GameState {
  const n = clone(s);
  n.currentEventId = eventId;
  n.phase = 'event';
  return n;
}

describe('new game initialisation', () => {
  it.each(DIFFS)('%s: starts on day 1 morning with the configured stats and items', (d) => {
    const s = G.newGame(d, 1234);
    expect(s.version).toBe(SAVE_VERSION);
    expect(s.day).toBe(1);
    expect(s.phase).toBe('morning');
    expect(s.difficulty).toBe(d);
    expect(s.stats).toEqual(DIFFICULTY[d].start);
    expect(s.inventory).toEqual(DIFFICULTY[d].startItems);
    expect(s.seed).toBe(1234);
    expect(s.rngState).toBe(1234);
    expect(s.currentEventId).toBeNull();
    expect(s.ending).toBeNull();
    expect(s.gameOver).toBeNull();
    expect(s.pending).toEqual([]);
    expect(s.completedEvents).toEqual([]);
    expect(s.shelter.id).toBe('apartment');
    expect(s.flags).toContain('shelter_unlocked_apartment');
    expect(Object.values(s.characters).every((c) => c.state === 'unknown' && c.rel === 0)).toBe(true);
  });

  it('is deterministic for a seed (except the wall-clock timestamp)', () => {
    const a = G.newGame('survivor', 99); const b = G.newGame('survivor', 99);
    expect({ ...a, startedAt: 0 }).toEqual({ ...b, startedAt: 0 });
  });
});

describe('difficulty configuration ordering', () => {
  const [st, sv, nm] = DIFFS.map((d) => DIFFICULTY[d]);
  it('story is more forgiving than survivor, which is more forgiving than nightmare', () => {
    for (const k of Object.keys(st.start) as (keyof typeof st.start)[]) {
      expect(st.start[k]).toBeGreaterThanOrEqual(sv.start[k]);
      expect(sv.start[k]).toBeGreaterThanOrEqual(nm.start[k]);
    }
    expect(st.dailyFood).toBeLessThan(sv.dailyFood); expect(sv.dailyFood).toBeLessThan(nm.dailyFood);
    expect(st.dailyWater).toBeLessThan(sv.dailyWater); expect(sv.dailyWater).toBeLessThan(nm.dailyWater);
    expect(st.nightEnergy).toBeGreaterThan(sv.nightEnergy); expect(sv.nightEnergy).toBeGreaterThan(nm.nightEnergy);
    expect(st.harmMult).toBeLessThan(sv.harmMult); expect(sv.harmMult).toBeLessThan(nm.harmMult);
    expect(st.gainMult).toBeGreaterThan(sv.gainMult); expect(sv.gainMult).toBeGreaterThan(nm.gainMult);
    expect(st.riskBonus).toBeLessThan(sv.riskBonus); expect(sv.riskBonus).toBeLessThan(nm.riskBonus);
    expect(st.weatherMult).toBeLessThan(sv.weatherMult); expect(sv.weatherMult).toBeLessThan(nm.weatherMult);
    expect(st.boonWeight).toBeGreaterThan(sv.boonWeight); expect(sv.boonWeight).toBeGreaterThan(nm.boonWeight);
    const count = (inv: Partial<Record<string, number>>) => Object.values(inv).reduce((a: number, b) => a + (b ?? 0), 0);
    expect(count(st.startItems)).toBeGreaterThanOrEqual(count(sv.startItems));
    expect(count(sv.startItems)).toBeGreaterThanOrEqual(count(nm.startItems));
  });
  it('harder difficulties reward a higher score multiplier', () => {
    expect(st.scoreMult).toBeLessThan(sv.scoreMult); expect(sv.scoreMult).toBeLessThan(nm.scoreMult);
  });
});

describe('phase machine and guards', () => {
  it('walks morning -> event -> outcome -> camp -> night -> morning', () => {
    let s = G.newGame('story', 7);
    s = G.beginDay(s); expect(s.phase).toBe('event'); expect(s.currentEventId).toBe('main_wake');
    s = G.choose(s, availableChoices(s)[0].id); expect(s.phase).toBe('outcome'); expect(s.lastOutcome).not.toBeNull();
    s = G.continueFromOutcome(s); expect(s.phase).toBe('camp');
    s = G.campAction(s, { type: 'rest' }); expect(s.phase).toBe('camp'); expect(s.campActionDone).toBe(true);
    s = G.endDay(s); expect(s.phase).toBe('night'); expect(s.lastNight?.day).toBe(1);
    s = G.nextDay(s); expect(s.phase).toBe('morning'); expect(s.day).toBe(2); expect(s.currentEventId).toBeNull();
  });

  it('every transition returns the same object when called in the wrong phase', () => {
    const m = G.newGame('story', 1);
    expect(G.choose(m, 'anything')).toBe(m);
    expect(G.continueFromOutcome(m)).toBe(m);
    expect(G.campAction(m, { type: 'rest' })).toBe(m);
    expect(G.endDay(m)).toBe(m);
    expect(G.nextDay(m)).toBe(m);
    const e = G.beginDay(m);
    expect(G.beginDay(e)).toBe(e);
    expect(G.choose(e, 'no_such_choice')).toBe(e);
    expect(G.endDay(e)).toBe(e);
  });

  it('transitions never mutate their input', () => {
    const s0 = G.newGame('survivor', 5);
    const snap = JSON.stringify(s0);
    const s1 = G.beginDay(s0);
    G.choose(s1, availableChoices(s1)[0].id);
    expect(JSON.stringify(s0)).toBe(snap);
  });
});

describe('game over', () => {
  function campState(d: Difficulty = 'survivor'): GameState {
    let s = G.newGame(d, 11);
    s = G.beginDay(s); s = G.choose(s, availableChoices(s)[0].id); s = G.continueFromOutcome(s);
    expect(s.phase).toBe('camp');
    return s;
  }

  it('health reaching zero during the night ends the game with a bilingual contextual text', () => {
    const s = clone(campState());
    s.stats = { health: 3, food: 0, water: 0, energy: 50, morale: 50 };
    const e = G.endDay(s);
    expect(e.phase).toBe('ended');
    expect(e.stats.health).toBe(0);
    expect(e.gameOver).not.toBeNull();
    expect(e.gameOver!.cause).toBe('health');
    expect(e.gameOver!.day).toBe(1);
    expect(e.gameOver!.text.en).toMatch(/^Day 1, /);
    expect(e.gameOver!.text.tr).toMatch(/^1\. gün, /);
    expect(e.gameOver!.text.en).toContain('Thirst');
    expect(e.gameOver!.text.tr).toContain('Susuzluk');
    expect(e.gameOver!.text.en).not.toBe(e.gameOver!.text.tr);
    expect(e.ending).toBeNull();
    expect(typeof e.score).toBe('number');
    // ended is terminal
    expect(G.nextDay(e)).toBe(e);
    expect(G.beginDay(e)).toBe(e);
    expect(G.useItem(e, 'waterBottle')).toBe(e);
  });

  it('game over text names hunger when only food is empty', () => {
    const s = clone(campState());
    s.stats = { health: 2, food: 0, water: 80, energy: 50, morale: 50 };
    const e = G.endDay(s);
    expect(e.phase).toBe('ended');
    expect(e.gameOver!.text.en).toContain('Hunger');
    expect(e.gameOver!.text.tr).toContain('Açlık');
  });

  it('food at zero does not end the game immediately but damages health', () => {
    const s = clone(campState());
    s.stats = { health: 80, food: 0, water: 80, energy: 60, morale: 60 };
    const n = G.endDay(s);
    expect(n.phase).toBe('night');
    expect(n.gameOver).toBeNull();
    expect(n.stats.health).toBeLessThan(80);
    expect(n.lastNight!.notes.some((x) => x.en.includes('Hunger'))).toBe(true);
    expect(G.nextDay(n).phase).toBe('morning');
  });

  it('health reaching zero from an event outcome ends the game on continue', () => {
    const s = G.beginDay(G.newGame('nightmare', 3));
    const o = clone(G.choose(s, availableChoices(s)[0].id));
    o.stats.health = 0;
    const e = G.continueFromOutcome(o);
    expect(e.phase).toBe('ended');
    expect(e.gameOver?.cause).toBe('health');
  });
});

describe('event eligibility', () => {
  const grocery = EVENT_MAP.ex_grocery; // chapters 1-2, days 1-9
  it('respects chapter and day range', () => {
    expect(isEligible(morningOf(1), grocery)).toBe(true);
    expect(isEligible(morningOf(9), grocery)).toBe(true);
    expect(isEligible(morningOf(10), grocery)).toBe(false);
    expect(isEligible(morningOf(12), grocery)).toBe(false);
    expect(isEligible(morningOf(12), grocery, true)).toBe(true); // day range ignored for scheduled/fixed paths
  });
  it('unique events are never eligible twice', () => {
    const s = morningOf(3); s.completedEvents.push('ex_grocery');
    expect(isEligible(s, grocery)).toBe(false);
    expect(isEligible(s, grocery, true)).toBe(false);
  });
  it('respects conditions (weather-gated event)', () => {
    const s = morningOf(3); s.weather = 'clear';
    expect(isEligible(s, EVENT_MAP.wx_fog)).toBe(false);
    s.weather = 'fog';
    expect(isEligible(s, EVENT_MAP.wx_fog)).toBe(true);
  });
  it('respects flag conditions', () => {
    const s = morningOf(13);
    expect(isEligible(s, EVENT_MAP.dl_marta_promise, true)).toBe(false);
    s.flags.push('promise_marta');
    expect(isEligible(s, EVENT_MAP.dl_marta_promise, true)).toBe(true);
    s.flags.push('promise_kept_marta');
    expect(isEligible(s, EVENT_MAP.dl_marta_promise, true)).toBe(false);
  });
  it('respects excludes in both directions', () => {
    const probe: GameEvent = { ...grocery, id: 'probe_excl', excludes: ['ex_pharmacy'] };
    const s = morningOf(3);
    expect(isEligible(s, probe)).toBe(true);
    s.completedEvents.push('ex_pharmacy');
    expect(isEligible(s, probe)).toBe(false);
  });
  it('repeatable fallback events have a 5-day cooldown', () => {
    const fb = EVENTS.find((e) => e.repeatable)!;
    const s = morningOf(Math.max(fb.minDay, 6)); s.day = Math.max(fb.minDay + 5, 10);
    s.completedEvents.push(fb.id); s.eventDayLog[fb.id] = s.day - 2;
    expect(isEligible(s, fb, true)).toBe(false);
    s.eventDayLog[fb.id] = s.day - 5;
    expect(isEligible(s, fb, true)).toBe(true);
  });
});

describe('event selection', () => {
  it('is deterministic for a given state and seed', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const s = morningOf(4, 'survivor', seed);
      expect(selectEvent(s, new Rng(s.rngState))).toEqual(selectEvent(s, new Rng(s.rngState)));
      expect(G.beginDay(s).currentEventId).toBe(G.beginDay(s).currentEventId);
    }
  });
  it('varies across seeds', () => {
    const ids = new Set(Array.from({ length: 30 }, (_, i) => G.beginDay(morningOf(4, 'story', i + 1)).currentEventId));
    expect(ids.size).toBeGreaterThan(2);
  });
  it.each(EVENTS.filter((e) => e.fixedDay).map((e) => [e.fixedDay!, e.id, e.scenario ?? 'city'] as const))('fixed milestone on day %i is %s (%s)', (day, id, sc) => {
    const s = G.beginDay(morningOf(day, 'story', 42, sc));
    expect(s.currentEventId).toBe(id);
    expect(selectEvent(morningOf(day, 'story', 42, sc), new Rng(1)).source).toBe('fixed');
  });
  it('random days never pick fixed, scheduled-only or delayed events', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const day = 3 + (seed % 20);
      if (EVENTS.some((e) => e.fixedDay === day && !e.scenario)) continue;
      const s = morningOf(day, 'survivor', seed);
      const ev = EVENT_MAP[G.beginDay(s).currentEventId!];
      expect(ev.fixedDay).toBeUndefined();
      expect(ev.scheduledOnly).toBeFalsy();
      expect(ev.category).not.toBe('delayed');
    }
  });
  it('a selected event locks its location and meets its characters', () => {
    const s = G.beginDay(morningOf(8));
    expect(s.currentEventId).toBe('main_camp_gates');
    expect(s.location).toBe('camp');
    expect(s.discovered).toContain('camp');
    expect(s.characters.marta.state).toBe('met');
    expect(s.characters.marta.lastSeenDay).toBe(8);
  });
  it('unique events never repeat during a full campaign', () => {
    for (const seed of [1, 2, 3]) {
      let s = G.newGame('story', seed);
      const seen: string[] = [];
      while (s.phase !== 'ended') {
        s = heal(s);
        s = G.beginDay(s); seen.push(s.currentEventId!);
        s = G.choose(s, availableChoices(s)[0].id); s = G.continueFromOutcome(s);
        if (s.phase === 'ended') break;
        s = G.campAction(s, { type: 'rest' }); s = G.endDay(s); s = G.nextDay(s);
      }
      expect(seen).toHaveLength(TOTAL_DAYS);
      const unique = seen.filter((id) => !EVENT_MAP[id].repeatable);
      expect(new Set(unique).size).toBe(unique.length);
      expect(s.ending).not.toBeNull();
    }
  });
});

describe('flags and delayed consequences', () => {
  /** Plays a story campaign to the morning of Day 8 (always alive thanks to heal()). */
  function toDay8(seed = 21): GameState {
    let s = G.newGame('story', seed);
    while (s.day < 8) s = playDay(heal(s));
    return s;
  }

  it('main_camp_gates promise sets a flag and schedules dl_marta_promise five days later', () => {
    let s = G.beginDay(toDay8());
    expect(s.currentEventId).toBe('main_camp_gates');
    s = G.choose(s, 'promise_medicine');
    expect(s.flags).toContain('promise_marta');
    expect(s.pending).toContainEqual({ eventId: 'dl_marta_promise', day: 13 });
    expect(s.decisions.at(-1)).toEqual({ day: 8, eventId: 'main_camp_gates', choiceId: 'promise_medicine' });
  });

  it('the delayed event does not fire before its day and fires on its day', () => {
    let s = G.beginDay(heal(toDay8()));
    s = G.choose(s, 'promise_medicine'); s = G.continueFromOutcome(s); s = G.campAction(s, { type: 'rest' }); s = G.endDay(s); s = G.nextDay(s);
    const seen: string[] = [];
    while (s.day < 13) {
      s = G.beginDay(heal(s)); seen.push(s.currentEventId!);
      s = G.choose(s, availableChoices(s)[0].id); s = G.continueFromOutcome(s); s = G.campAction(s, { type: 'rest' }); s = G.endDay(s); s = G.nextDay(s);
    }
    expect(seen).not.toContain('dl_marta_promise');
    expect(s.pending.map((p) => p.eventId)).toContain('dl_marta_promise');
    const due = G.beginDay(s);
    expect(due.currentEventId).toBe('dl_marta_promise');
    expect(due.pending.map((p) => p.eventId)).not.toContain('dl_marta_promise');
  });

  it('a fixed milestone takes precedence; an overdue consequence fires on the next free day', () => {
    const s = morningOf(14); s.flags.push('promise_marta'); s.pending.push({ eventId: 'dl_marta_promise', day: 13 });
    const d14 = G.beginDay(s);
    expect(d14.currentEventId).toBe('main_missing');
    expect(d14.pending.map((p) => p.eventId)).toContain('dl_marta_promise');
    const s15 = clone(s); s15.day = 15;
    expect(G.beginDay(s15).currentEventId).toBe('dl_marta_promise');
  });

  it('a scheduled consequence whose context no longer applies is dropped after 4 overdue days', () => {
    const s = morningOf(19); s.pending.push({ eventId: 'dl_marta_promise', day: 13 }); // promise_marta flag missing
    const n = G.beginDay(s);
    expect(n.currentEventId).not.toBe('dl_marta_promise');
    expect(n.pending).toEqual([]);
  });

  it('scheduling the same consequence twice does not duplicate it', () => {
    let s = G.beginDay(toDay8());
    s = G.choose(s, 'promise_medicine');
    const again = clone(s); again.phase = 'event';
    const twice = G.choose(again, 'promise_medicine');
    expect(twice.pending.filter((p) => p.eventId === 'dl_marta_promise')).toHaveLength(1);
  });
});

describe('choice gating', () => {
  it('item requirements disable the choice and list the missing items', () => {
    const s = atEvent(G.newGame('nightmare', 1), 'main_camp_gates'); // nightmare starts without canned food
    const give = EVENT_MAP.main_camp_gates.choices.find((c) => c.id === 'give_supplies')!;
    const st = G.choiceStatus(s, give);
    expect(st).toMatchObject({ visible: true, enabled: false, reason: 'items', missing: ['cannedFood'] });
    expect(G.choose(s, 'give_supplies')).toBe(s);
    const ok = clone(s); ok.inventory.cannedFood = 1;
    expect(G.choiceStatus(ok, give).enabled).toBe(true);
    const after = G.choose(ok, 'give_supplies');
    expect(after.inventory.cannedFood).toBeUndefined();
    expect(after.inventory.communityToken).toBe(1);
    expect(after.flags).toEqual(expect.arrayContaining(['camp_member', 'shelter_unlocked_camp']));
    expect(after.helped).toContain('marta');
  });

  it('non-item requirements report reason "condition"', () => {
    const s = atEvent(morningOf(14), 'main_missing');
    const c = EVENT_MAP.main_missing.choices.find((x) => x.id === 'camp_runners')!;
    expect(G.choiceStatus(s, c)).toMatchObject({ enabled: false, reason: 'condition', missing: [] });
  });

  it('energy gate blocks a conditional choice that costs more energy than available', () => {
    const c = EVENT_MAP.sv_novaks.choices.find((x) => x.id === 'school_gym')!;
    const cost = -(c.effect.stats!.energy!);
    const s = atEvent(morningOf(5), 'sv_novaks'); s.flags.push('shelter_unlocked_school');
    s.stats.energy = cost - 1;
    expect(G.choiceStatus(s, c)).toMatchObject({ enabled: false, reason: 'energy' });
    expect(G.choose(s, 'school_gym')).toBe(s);
    s.stats.energy = cost;
    expect(G.choiceStatus(s, c).enabled).toBe(true);
  });

  it('every event keeps at least one enabled choice even at zero energy and empty inventory', () => {
    const s = G.newGame('nightmare', 1);
    s.stats = { health: 1, food: 0, water: 0, energy: 0, morale: 0 }; s.inventory = {};
    for (const ev of EVENTS) {
      const opts = ev.choices.filter((c) => { const st = G.choiceStatus(s, c); return st.visible && st.enabled; });
      expect(opts.length, ev.id).toBeGreaterThan(0);
    }
  });

  it('secret options stay hidden until visibleIf holds (main_departure north)', () => {
    const north = EVENT_MAP.main_departure.choices.find((c) => c.id === 'north')!;
    const s = atEvent(morningOf(30), 'main_departure');
    expect(G.choiceStatus(s, north).visible).toBe(false);
    expect(G.choose(s, 'north')).toBe(s);
    s.flags.push('truth_found', 'radio_repaired');
    expect(G.choiceStatus(s, north)).toMatchObject({ visible: true, enabled: false });
    s.characters.iris.rel = 30; s.inventory.compass = 1;
    expect(G.choiceStatus(s, north).enabled).toBe(true);
  });
});

describe('risk', () => {
  const stockroom = EVENT_MAP.ex_grocery.choices.find((c) => c.id === 'stockroom')!;
  it('risk probability accounts for difficulty, low energy and tools, and is clamped', () => {
    const base = stockroom.risk!.failChance;
    const s = morningOf(3, 'survivor'); s.inventory = {}; s.stats.energy = 80;
    expect(G.riskOf(s, stockroom)).toBeCloseTo(base + DIFFICULTY.survivor.riskBonus);
    s.stats.energy = LOW_ENERGY_RISK.threshold - 1;
    expect(G.riskOf(s, stockroom)).toBeCloseTo(base + LOW_ENERGY_RISK.bonus);
    s.stats.energy = 80; s.inventory.flashlight = 1; s.inventory.cityMap = 1;
    expect(G.riskOf(s, stockroom)).toBeCloseTo(Math.max(0.05, base - 0.11));
    const n = morningOf(3, 'nightmare'); n.inventory = {}; n.stats.energy = 0;
    expect(G.riskOf(n, stockroom)).toBeLessThanOrEqual(0.9);
    expect(G.riskOf(n, { ...stockroom, risk: { ...stockroom.risk!, failChance: 0 } })).toBeGreaterThanOrEqual(0.05);
    expect(G.riskOf(s, EVENT_MAP.ex_grocery.choices.find((c) => !c.risk)!)).toBe(0);
  });

  it('uses the seeded RNG: same state gives the same result; different seeds give both branches', () => {
    const outcomes = new Set<boolean>();
    for (let seed = 1; seed <= 40; seed++) {
      const s = atEvent(morningOf(3, 'survivor', seed), 'ex_grocery');
      const a = G.choose(s, 'stockroom'); const b = G.choose(s, 'stockroom');
      expect(a.lastOutcome!.failed).toBe(b.lastOutcome!.failed);
      expect(a.rngState).toBe(b.rngState);
      expect(a.stats).toEqual(b.stats);
      expect(a.runStats.risksTaken).toBe(1);
      expect(a.runStats.risksFailed).toBe(a.lastOutcome!.failed ? 1 : 0);
      expect(a.lastOutcome!.text).toEqual(a.lastOutcome!.failed ? stockroom.risk!.outcome : stockroom.outcome);
      outcomes.add(a.lastOutcome!.failed);
    }
    expect(outcomes).toEqual(new Set([true, false]));
  });
});

describe('day and chapter progression', () => {
  it('chapterOf boundaries', () => {
    expect([1, 5, 6, 10, 11, 17, 18, 24, 25, 30].map((d) => chapterOf(d))).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
    expect(CHAPTERS.map((c) => [c.start, c.end])).toEqual([[1, 5], [6, 10], [11, 17], [18, 24], [25, 30]]);
  });
  it('nextDay advances one day, applies tomorrow weather and logs a chapter entry when crossing a boundary', () => {
    const s = morningOf(5); s.phase = 'night'; s.nextWeather = 'fog';
    const n = G.nextDay(s);
    expect(n.day).toBe(6); expect(n.weather).toBe('fog'); expect(n.nextWeather).toBeNull();
    expect(n.journal.at(-1)).toMatchObject({ kind: 'chapter', text: G.CHAPTER_TITLES[1] });
    const s2 = morningOf(6); s2.phase = 'night';
    expect(G.nextDay(s2).journal.filter((j) => j.kind === 'chapter')).toHaveLength(1); // only the initial chapter 1 entry
  });
  it('day 30 outcome resolves the ending instead of a camp phase', () => {
    let s = G.beginDay(morningOf(30));
    s = G.choose(s, 'stay_alone');
    s = G.continueFromOutcome(s);
    expect(s.phase).toBe('ended');
    expect(s.ending).toBe('lone');
    expect(s.score).toBe(G.computeFinalScore(s));
  });
});
