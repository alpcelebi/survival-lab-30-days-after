/* Offline search for deterministic simulate() paths that reach each ending.
 * Usage: npx tsx scripts/find-ending-paths.ts [maxSeeds]
 * Output is used to hard-code tests/unit/endings-paths.test.ts and docs/ENDING_CONDITIONS.md. */
import { simulate, type Strategy } from '../src/game/sim/simulate';
import type { Difficulty, EndingId } from '../src/game/models/types';

const max = Number(process.argv[2] ?? 400);
const targets: EndingId[] = ['evacuation', 'community', 'lone', 'guardian', 'lostSignal', 'newBeginning'];
const diffs: Difficulty[] = ['story', 'survivor', 'nightmare'];
for (const target of targets) {
  for (const d of diffs) {
    let found = false;
    for (let seed = 1; seed <= max && !found; seed++) {
      const strat: Strategy = 'goal';
      const r = simulate(seed, d, strat, target);
      if (r.ending === target) {
        console.log(JSON.stringify({ target, difficulty: d, seed, strategy: strat, decisions: r.choices.length, score: r.score, finalChoice: r.choices[r.choices.length - 1] }));
        found = true;
      }
    }
    if (!found) console.log(JSON.stringify({ target, difficulty: d, found: false }));
  }
}
