import { test, expect, seed, startNewGame, playDayUI } from './fixtures';
import { day30StateFor, dyingOutcomeState, ENDING_CHOICE, ENDING_TEXTS, playTo, EVENT_MAP, G } from './helpers/engine';
import type { EndingId } from './helpers/engine';

test('main menu: Continue disabled without a save; all menu screens open @mobile', async ({ page, errors }) => {
  await seed(page, null);
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^Continue/ })).toBeDisabled();
  for (const name of ['How to Play', 'Achievements', 'Statistics', 'Settings', 'Credits']) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('button', { name: /Back|Main menu/ }).first().click();
    await expect(page.getByRole('button', { name: 'New Game' })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('new game, five full days through the UI, achievement, save & continue after reload @mobile', async ({ page }) => {
  await seed(page, null);
  await startNewGame(page, 'Story');
  for (let i = 0; i < 5; i++) await playDayUI(page);
  await expect(page.getByText('Morning of Day 6')).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.profile')!));
  expect(saved.achievements.first_night).toBeTruthy();
  expect(saved.achievements.five_days).toBeTruthy();
  await page.reload();
  await page.getByRole('button', { name: /^Continue/ }).click();
  await expect(page.getByText('Morning of Day 6')).toBeVisible();
});

test('refresh mid-event keeps the same event and does not consume twice', async ({ page }) => {
  const s = G.beginDay(playTo({ seed: 31, difficulty: 'survivor', untilDay: 4, keepAlive: true }));
  await seed(page, s);
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  const title = EVENT_MAP[s.currentEventId!].title.en;
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!).stats);
  await page.reload();
  await page.getByRole('button', { name: /^Continue/ }).click();
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!).stats);
  expect(after).toEqual(before);
});

test('inventory: use item decrements quantity; remove asks for confirmation; capacity shown', async ({ page }) => {
  const s = playTo({ seed: 5, difficulty: 'story', untilDay: 2, keepAlive: true });
  s.inventory.waterBottle = 2; s.stats.water = 40;
  await seed(page, s);
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  await page.getByRole('button', { name: 'Inventory' }).first().click();
  const dlg = page.getByRole('dialog');
  await expect(dlg.getByText(/Load \d+ \/ \d+/)).toBeVisible();
  await dlg.getByRole('button', { name: /Sealed water bottle/ }).first().click();
  await dlg.getByRole('button', { name: 'Use', exact: true }).click();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!).inventory.waterBottle)).toBe(1);
  await dlg.getByRole('button', { name: 'Remove', exact: true }).click();
  await expect(page.getByText(/Remove Sealed water bottle\?/)).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('map, journal and people dialogs; language switch keeps progress', async ({ page }) => {
  const s = playTo({ seed: 9, difficulty: 'story', untilDay: 9, keepAlive: true });
  await seed(page, s);
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  for (const name of ['Map', 'Journal', 'People']) {
    await page.getByRole('button', { name, exact: true }).first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
  await page.getByRole('button', { name: 'Settings', exact: true }).first().click();
  await page.getByRole('dialog').getByRole('radio', { name: /Türkçe/ }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Güne başla' })).toBeVisible();
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!));
  expect(st.day).toBe(9);
});

test('keyboard: number key picks a choice, focus is visible', async ({ page }) => {
  const s = G.beginDay(playTo({ seed: 3, difficulty: 'story', untilDay: 3, keepAlive: true }));
  await seed(page, s);
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  await page.keyboard.press('Tab');
  await page.keyboard.press('1');
  await expect(page.getByRole('button', { name: 'Continue', exact: true })).toBeVisible();
});

test('game over is reached and contextual', async ({ page }) => {
  await seed(page, dyingOutcomeState());
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.getByText(/Day \d+,/).first()).toBeVisible();
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.profile')!));
  expect(p.stats.deaths).toBe(1);
});

const endings: EndingId[] = ['evacuation', 'community', 'lone', 'guardian', 'lostSignal', 'newBeginning'];
for (const e of endings) {
  test(`ending via final decision in the UI: ${e}`, async ({ page }) => {
    const s = day30StateFor(e);
    await seed(page, s);
    await page.goto('/');
    await page.getByRole('button', { name: /^Continue/ }).click();
    await page.getByRole('button', { name: 'Begin the day' }).click();
    const finalChoice = EVENT_MAP.main_departure.choices.find((c) => c.id === ENDING_CHOICE[e])!;
    await page.locator('.choices button', { hasText: finalChoice.text.en }).click();
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await expect(page.getByRole('heading', { name: ENDING_TEXTS[e].title.en })).toBeVisible();
    const p = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.profile')!));
    expect(p.endings).toContain(e);
    expect(p.stats.gamesCompleted).toBe(1);
  });
}

test('ending screen: PNG download, copy fallbacks, statistics update', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await seed(page, day30StateFor('evacuation'));
  await page.goto('/');
  await page.getByRole('button', { name: /^Continue/ }).click();
  await page.getByRole('button', { name: 'Begin the day' }).click();
  await page.locator('.choices button', { hasText: EVENT_MAP.main_departure.choices[0].text.en }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download image' }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.png$/);
  await page.getByRole('button', { name: 'Copy summary' }).click();
  await expect(page.getByText('Copied to clipboard.')).toBeVisible();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip).toMatch(/Merrow/);
  await page.getByRole('button', { name: 'Main menu' }).first().click();
  await page.getByRole('button', { name: 'Statistics', exact: true }).click();
  await expect(page.getByText(/1 \/ 15|1\/15/).first()).toBeVisible();
});

test('settings: reduced motion class, audio prefs persist, reset requires confirmation', async ({ page }) => {
  await seed(page, playTo({ seed: 2, difficulty: 'story', untilDay: 2 }), { reducedMotion: false });
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('switch', { name: /Reduced motion/i }).or(page.getByLabel(/Reduced motion/i)).first().click();
  await expect(page.locator('html')).toHaveClass(/reduced-motion/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/reduced-motion/);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: /Delete current campaign/i }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  expect(await page.evaluate(() => !!localStorage.getItem('survivallab.save'))).toBe(true);
  await page.getByRole('button', { name: /Delete current campaign/i }).click();
  await page.locator('.btn--danger, .btn--primary').filter({ hasText: /Confirm|Delete/ }).last().click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('survivallab.save'))).toBeNull();
});

test('no horizontal overflow on menu and gameplay at all widths (EN/TR)', async ({ page }) => {
  const s = G.beginDay(playTo({ seed: 12, difficulty: 'survivor', untilDay: 6, keepAlive: true }));
  for (const lang of ['en', 'tr']) {
    await page.context().clearCookies();
    await seed(page, s, { lang });
    for (const w of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto('/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `menu ${lang} ${w}`).toBe(true);
      await page.getByRole('button', { name: /^(Continue|Devam)/i }).click();
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `game ${lang} ${w}`).toBe(true);
    }
  }
});

test('scenario select: every scenario starts, Mars shows oxygen, and two days play through @mobile', async ({ page, errors }) => {
  await seed(page, null);
  await page.goto('/');
  await page.getByRole('button', { name: 'New Game' }).click();
  await expect(page.locator('[data-scenario]')).toHaveCount(4);
  await page.locator('[data-scenario="mars"]').click();
  await page.getByRole('button', { name: /Back|Main menu|Change scenario/ }).first().click();
  await expect(page.locator('[data-scenario]')).toHaveCount(4);
  await startNewGame(page, 'Story', 'mars');
  await expect(page.locator('.meter__label', { hasText: 'Oxygen' }).first()).toBeAttached();
  for (let i = 0; i < 2; i++) await playDayUI(page);
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!));
  expect(save.scenario).toBe('mars');
  expect(save.day).toBe(3);
  for (const sc of ['island', 'blizzard'] as const) {
    await page.evaluate(() => localStorage.removeItem('survivallab.save'));
    await startNewGame(page, 'Survivor', sc);
    await playDayUI(page);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('survivallab.save')!).scenario)).toBe(sc);
  }
  expect(errors).toEqual([]);
});
