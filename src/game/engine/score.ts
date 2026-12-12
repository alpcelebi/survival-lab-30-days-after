import { DIFFICULTY, SCORE, STAT_KEYS_SUM } from './scoreRules';
export { SCORE };
import type { GameState } from '../models/types';
import { totalDaysOf } from '../scenarios/scenarios';

/**
 * Transparent score (documented in docs/GAME_DESIGN_DOCUMENT.md):
 * (days*100 + statsSum*2 + helped*150 + discovered*40 + runAchievements*50 + endingBonus) * difficultyMultiplier
 */
export function scoreBreakdown(s: GameState) {
  const days = s.gameOver ? s.day - 1 : s.day;
  const parts = {
    days: Math.round(days * SCORE.perDay * (30 / totalDaysOf(s))),
    stats: STAT_KEYS_SUM(s) * SCORE.perStatPoint,
    helped: s.helped.length * SCORE.perHelped,
    discoveries: s.discovered.length * SCORE.perDiscovery,
    achievements: s.runAchievements.length * SCORE.perAchievement,
    ending: s.ending ? SCORE.ending[s.ending] ?? 0 : 0,
  };
  const subtotal = Object.values(parts).reduce((a, b) => a + b, 0);
  const mult = DIFFICULTY[s.difficulty].scoreMult;
  return { parts, subtotal, mult, total: Math.round(subtotal * mult), daysSurvived: days };
}

export function computeScore(s: GameState): number {
  return scoreBreakdown(s).total;
}
