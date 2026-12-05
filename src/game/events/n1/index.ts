import type { GameEvent } from '../../models/types';
import { N1_MAIN } from './main';
import { N1_MAIN_2 } from './main2';
import { N1_EXPLORATION } from './exploration';
import { N1_EXPLORATION_2 } from './exploration2';
import { N1_SURVIVORS } from './survivors';
import { N1_SURVIVORS_2 } from './survivors2';
import { N1_MORAL } from './moral';
import { N1_WEATHER } from './weather';
import { N1_SHELTER } from './shelter';
import { N1_DELAYED } from './delayed';
import { N1_RARE } from './rare';
import { N1_FALLBACK } from './fallback';

/** Writer N1 share of the event library: chapters 1–3 (days 1–17), plus repeatable fallbacks. */
export const N1_EVENTS: GameEvent[] = [
  ...N1_MAIN,
  ...N1_MAIN_2,
  ...N1_EXPLORATION,
  ...N1_EXPLORATION_2,
  ...N1_SURVIVORS,
  ...N1_SURVIVORS_2,
  ...N1_MORAL,
  ...N1_WEATHER,
  ...N1_SHELTER,
  ...N1_DELAYED,
  ...N1_RARE,
  ...N1_FALLBACK,
];
