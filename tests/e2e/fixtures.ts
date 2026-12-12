import { test as base, expect, type Page } from '@playwright/test';
import type { GameState } from './helpers/engine';

/** Fails a test on any console error or uncaught page error. */
export const test = base.extend<{ errors: string[] }>({
  errors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await use(errors);
    expect(errors, 'console errors').toEqual([]);
  },
});
export { expect };

export async function seed(page: Page, state: GameState | null, settings: Record<string, unknown> = {}) {
  await page.addInitScript(([s, st]) => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('survivallab.settings', JSON.stringify({ lang: 'en', master: 0.8, music: 0.6, sfx: 0.8, musicOn: false, sfxOn: false, reducedMotion: true, textSize: 'md', ...st }));
    if (s) localStorage.setItem('survivallab.save', JSON.stringify(s));
  }, [state, settings] as const);
}

export async function startNewGame(page: Page, difficulty: 'Story' | 'Survivor' | 'Nightmare' = 'Survivor', scenario: 'city' | 'island' | 'blizzard' | 'mars' = 'city') {
  await page.goto('/');
  await page.getByRole('button', { name: 'New Game' }).click();
  await page.locator(`[data-scenario="${scenario}"]`).click();
  await page.locator('.diff-card', { hasText: difficulty }).first().click();
  await page.getByRole('button', { name: 'Start Game' }).click();
  await expect(page.getByRole('button', { name: 'Begin the day' })).toBeVisible();
}

/** Plays one full day through the UI. */
export async function playDayUI(page: Page) {
  await page.getByRole('button', { name: 'Begin the day' }).click();
  const choice = page.locator('.choices button:not([disabled])').first();
  await choice.click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('button', { name: /^Rest/ }).click();
  await page.getByRole('button', { name: 'End the day' }).click();
  await page.getByRole('button', { name: 'Confirm: end the day' }).click();
  await page.getByRole('button', { name: /Continue to Day/ }).click();
}
