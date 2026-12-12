import { DIFFICULTY, chapterOf } from '../balance/config';
import { EVENT_MAP, eventsFor } from '../events';
import { totalDaysOf } from '../scenarios/scenarios';
import type { GameEvent, GameState } from '../models/types';
import { Rng } from '../utils/rng';
import { checkCondition } from './conditions';

/** Events that conflict with an already-completed event (both directions). */
function isExcluded(s: GameState, e: GameEvent): boolean {
  if (e.excludes?.some((id) => s.completedEvents.includes(id))) return true;
  return s.completedEvents.some((id) => EVENT_MAP[id]?.excludes?.includes(e.id));
}

/** Basic eligibility shared by every selection path. */
export function isEligible(s: GameState, e: GameEvent, ignoreDayRange = false): boolean {
  const ch = chapterOf(s.day, totalDaysOf(s));
  if ((e.scenario ?? 'city') !== (s.scenario ?? 'city')) return false;
  if (!e.repeatable && s.completedEvents.includes(e.id)) return false;
  if (e.repeatable) {
    const last = s.eventDayLog[e.id];
    if (last !== undefined && s.day - last < 5) return false;
  }
  if (!ignoreDayRange) {
    if (!e.chapters.includes(ch)) return false;
    if (s.day < e.minDay || s.day > e.maxDay) return false;
  }
  if (isExcluded(s, e)) return false;
  return checkCondition(s, e.conditions);
}

function weightOf(s: GameState, e: GameEvent): number {
  let w = e.weight;
  const cfg = DIFFICULTY[s.difficulty];
  if (e.category === 'exploration' || e.category === 'shelter') w *= cfg.boonWeight;
  if (e.conditions?.weather?.includes(s.weather)) w *= 2.5; // weather-specific events surface when it matters
  if (e.category === 'rare') w *= 0.6;
  // Encourage stories about characters the player already knows.
  if (e.characters?.some((c) => s.characters[c]?.state !== 'unknown')) w *= 1.3;
  return w;
}

export interface Selection { eventId: string; source: 'fixed' | 'scheduled' | 'random' | 'fallback' }

/**
 * Deterministic event selection for the current day (given rng state).
 * Priority: fixed story milestones > due scheduled consequences > weighted random > fallback.
 */
export function selectEvent(s: GameState, rng: Rng): Selection {
  const EVENTS = eventsFor(s.scenario);
  const fixed = EVENTS.filter((e) => e.fixedDay === s.day && isEligible(s, e, true));
  if (fixed.length) {
    const pick = rng.pickWeighted(fixed, (e) => e.weight)!;
    return { eventId: pick.id, source: 'fixed' };
  }
  const due = s.pending
    .filter((p) => p.day <= s.day)
    .sort((a, b) => a.day - b.day)
    .map((p) => EVENT_MAP[p.eventId])
    .filter((e): e is GameEvent => !!e && isEligible(s, e, true));
  if (due.length) return { eventId: due[0].id, source: 'scheduled' };

  const pool = EVENTS.filter((e) => !e.fixedDay && !e.scheduledOnly && e.category !== 'delayed' && isEligible(s, e));
  const nonRepeat = pool.filter((e) => !e.repeatable);
  const choicePool = nonRepeat.length ? nonRepeat : pool;
  if (choicePool.length) {
    const pick = rng.pickWeighted(choicePool, (e) => weightOf(s, e))!;
    return { eventId: pick.id, source: nonRepeat.length ? 'random' : 'fallback' };
  }
  // Safe fallback: any repeatable event ignoring the cooldown, never an empty day.
  const fb = EVENTS.filter((e) => e.repeatable && checkCondition(s, e.conditions));
  const pick = rng.pickWeighted(fb.length ? fb : EVENTS.filter((e) => e.repeatable), (e) => e.weight)!;
  return { eventId: pick.id, source: 'fallback' };
}

/** Removes pending consequences that can no longer happen (overdue by > 4 days and ineligible). */
export function prunePending(s: GameState) {
  s.pending = s.pending.filter((p) => {
    const e = EVENT_MAP[p.eventId];
    if (!e || s.completedEvents.includes(p.eventId)) return false;
    if (s.day - p.day > 4 && !isEligible(s, e, true)) return false;
    return true;
  });
}
