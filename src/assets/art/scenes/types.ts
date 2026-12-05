import type { ReactNode } from 'react';
import type { WeatherId } from '../../../game/models/types';
import type { Ctx, Fx } from '../layers';

/** A procedural scene definition. */
export interface SceneDef {
  draw: (c: Ctx) => ReactNode;
  /** Weather overlay: full frame, none, or clipped to openings. Default 'full'. */
  fx?: Fx;
  /** Draw the shared sky background (default true). */
  sky?: boolean;
  horizon?: number;
  boltX?: number;
  /** Override inputs where the scene itself implies time/weather (e.g. a campfire at night). */
  force?: (w: WeatherId, night: boolean) => { weather: WeatherId; night: boolean };
}
