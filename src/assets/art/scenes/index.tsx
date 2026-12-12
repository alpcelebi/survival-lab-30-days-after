/** SceneArt: one procedural illustration per scene id (see src/game/world/scenes.ts). */
import { useId, useMemo } from 'react';
import type { SceneName } from '../../../game/world/scenes';
import type { WeatherId } from '../../../game/models/types';
import { Frame, makeCtx } from '../layers';
import { hashStr, makeLook, mulberry } from '../primitives';
import type { SceneDef } from './types';
import { URBAN } from './urban';
import { INTERIORS } from './interiors';
import { INFRA } from './infrastructure';
import { COMMUNITY } from './community';
import { SCENARIO_SCENES } from './scenarios';

/** Typed over SceneName: a missing scene id is a compile error. */
export const SCENES: Record<SceneName, SceneDef> = { ...URBAN, ...INTERIORS, ...INFRA, ...COMMUNITY, ...SCENARIO_SCENES } as Record<SceneName, SceneDef>;
const FALLBACK = 'street_residential' as const;

export interface SceneProps { id: string; weather?: WeatherId; night?: boolean; className?: string }

export function SceneArt({ id, weather = 'cloudy', night = false, className }: SceneProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const node = useMemo(() => {
    const def: SceneDef = (SCENES as Record<string, SceneDef>)[id] ?? SCENES[FALLBACK];
    const forced = def.force ? def.force(weather, night) : { weather, night };
    const c = makeCtx(makeLook(forced.weather, forced.night), mulberry(hashStr(id)), `s${uid}`);
    return (
      <Frame c={c} fx={def.fx} sky={def.sky} horizon={def.horizon} boltX={def.boltX} className={className}>
        {def.draw(c)}
      </Frame>
    );
  }, [id, weather, night, className, uid]);
  return node;
}
