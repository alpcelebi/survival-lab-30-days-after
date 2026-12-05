/* Generates docs/EVENT_CATALOG.md from the real event data: `npx tsx scripts/generate-event-catalog.ts`. */
import { writeFileSync } from 'node:fs';
import { EVENTS } from '../src/game/events';

const rows = EVENTS.map((e) => {
  const gated = e.choices.filter((c) => c.requires || c.visibleIf).length;
  const risky = e.choices.filter((c) => c.risk).length;
  const sched = [...new Set(e.choices.flatMap((c) => [...(c.effect.schedule ?? []), ...(c.risk?.effect.schedule ?? [])].map((s) => s.eventId)))];
  const days = e.fixedDay ? `**${e.fixedDay}**` : `${e.minDay}–${e.maxDay}`;
  return `| \`${e.id}\` | ${e.category}${e.repeatable ? ' (fallback)' : ''}${e.scheduledOnly ? ' (scheduled)' : ''} | ${e.title.en} / ${e.title.tr} | ${e.chapters.join(',')} | ${days} | ${e.weight} | ${(e.characters ?? []).join(', ')} | ${e.location ?? ''} | ${e.choices.length} | ${gated} | ${risky} | ${sched.map((s) => `\`${s}\``).join(', ')} |`;
});
const counts: Record<string, number> = {};
EVENTS.filter((e) => !e.repeatable).forEach((e) => { counts[e.category] = (counts[e.category] ?? 0) + 1; });
const md = `# Event Catalog

Generated from \`src/game/events\` by \`scripts/generate-event-catalog.ts\` — do not edit by hand.

- Total events: **${EVENTS.length}** (${EVENTS.filter((e) => !e.repeatable).length} unique + ${EVENTS.filter((e) => e.repeatable).length} repeatable fallbacks)
- Total choices: **${EVENTS.reduce((a, e) => a + e.choices.length, 0)}**
- By category (unique): ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(' · ')}

Columns: gated = choices with requirements/visibility conditions; risky = choices with an uncertain outcome; schedules = delayed events this event can schedule.

| id | category | title (EN / TR) | chapters | days | weight | characters | location | choices | gated | risky | schedules |
|---|---|---|---|---|---|---|---|---|---|---|---|
${rows.join('\n')}
`;
writeFileSync('docs/EVENT_CATALOG.md', md);
console.log(`Wrote ${EVENTS.length} events`);
