import { DIFFICULTY, SCORE } from '../balance/config';
import { STAT_KEYS, type GameState } from '../models/types';
export { DIFFICULTY, SCORE };
export const STAT_KEYS_SUM = (s: GameState) => STAT_KEYS.reduce((a, k) => a + (s.gameOver ? 0 : s.stats[k]), 0);
