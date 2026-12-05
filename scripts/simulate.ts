/* Balance simulation: `npm run simulate` (optionally `-- 2000` campaigns per difficulty). Writes docs/simulation-results.json. */
import { writeFileSync } from 'node:fs';
import { simulate, type SimResult, type Strategy } from '../src/game/sim/simulate';
import { EVENTS } from '../src/game/events';
import type { Difficulty, EndingId } from '../src/game/models/types';

const N = Number(process.argv[2] ?? 600);
const strategies: Strategy[] = ['random', 'resource', 'relationship', 'riskAverse', 'explore', 'goal'];
const targets: EndingId[] = ['evacuation', 'community', 'lone', 'guardian', 'lostSignal', 'newBeginning'];
const diffs: Difficulty[] = ['story', 'survivor', 'nightmare'];
const all: SimResult[] = [];
const t0 = Date.now();
for (const d of diffs) for (let i = 0; i < N; i++) {
  const strat = strategies[i % strategies.length];
  all.push(simulate(1000 + i * 7919, d, strat, strat === 'goal' ? targets[Math.floor(i / strategies.length) % targets.length] : undefined));
}
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const summary: Record<string, unknown> = { campaigns: all.length, ms: Date.now() - t0 };
for (const d of diffs) {
  const r = all.filter((x) => x.difficulty === d);
  const endings: Record<string, number> = {};
  r.forEach((x) => { const k = x.ending ?? 'gameOver'; endings[k] = (endings[k] ?? 0) + 1; });
  const byStrat: Record<string, string> = {};
  strategies.forEach((s) => { const q = r.filter((x) => x.strategy === s); byStrat[s] = `${pct(q.filter((x) => !x.died).length, q.length)}% complete`; });
  const deathDays = r.filter((x) => x.died).map((x) => x.day);
  summary[d] = {
    runs: r.length, completionRate: pct(r.filter((x) => !x.died).length, r.length),
    avgDaysSurvived: Math.round((r.reduce((a, x) => a + (x.died ? x.day - 1 : 30), 0) / r.length) * 10) / 10,
    avgDeathDay: deathDays.length ? Math.round((deathDays.reduce((a, b) => a + b, 0) / deathDays.length) * 10) / 10 : null,
    exhaustion: Object.fromEntries(['food', 'water', 'energy'].map((k) => [k, pct(r.filter((x) => x.exhausted.includes(k as never)).length, r.length)])),
    endings, byStrategy: byStrat, avgScore: Math.round(r.reduce((a, x) => a + x.score, 0) / r.length),
  };
}
const seen = new Set(all.flatMap((x) => x.events));
const unreached = EVENTS.filter((e) => !seen.has(e.id)).map((e) => e.id);
const repeats = all.filter((x) => { const u = x.events.filter((e) => !e.startsWith('fb_')); return new Set(u).size !== u.length; }).length;
const choiceCount: Record<string, number> = {};
all.forEach((x) => x.choices.forEach((c) => { choiceCount[c] = (choiceCount[c] ?? 0) + 1; }));
summary.unreachedEvents = unreached;
summary.eventsSeen = `${seen.size}/${EVENTS.length}`;
summary.runsWithRepeatedUniqueEvents = repeats;
summary.invalidInventoryRuns = all.filter((x) => x.invalidInventory).length;
summary.avgUniqueEventsPerRun = Math.round((all.reduce((a, x) => a + new Set(x.events).size, 0) / all.length) * 10) / 10;
console.log(JSON.stringify(summary, null, 2));
writeFileSync('docs/simulation-results.json', JSON.stringify(summary, null, 2));
