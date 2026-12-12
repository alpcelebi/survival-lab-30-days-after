import { test, seed } from './fixtures';
import { day30StateFor, playTo, G, EVENT_MAP } from './helpers/engine';

/** Captures documentation screenshots into docs/screenshots (chromium desktop project only). */
const widths = [320, 390, 768, 1440, 1920];
for (const w of widths) {
  for (const lang of w === 390 || w === 1440 ? ['en', 'tr'] : ['en']) {
    test(`screenshots ${w} ${lang}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'chromium-desktop');
      const h = w < 768 ? 844 : w < 1440 ? 1024 : w === 1440 ? 900 : 1080;
      await page.setViewportSize({ width: w, height: h });
      const shot = (name: string) => page.screenshot({ path: `docs/screenshots/${w}-${lang}-${name}.png` });
      const s = G.beginDay(playTo({ seed: 77, difficulty: 'survivor', untilDay: 12, keepAlive: true }));
      s.inventory = { ...s.inventory, cannedFood: 2, waterBottle: 2, bandage: 1, rope: 1, compass: 1 };
      await seed(page, s, { lang });
      await page.goto('/');
      await page.waitForTimeout(400);
      await shot('menu');
      await page.getByRole('button', { name: /^(Continue|Devam)/i }).click();
      await page.waitForTimeout(300);
      await shot('gameplay');
      await page.locator('.choices button:not([disabled])').first().click();
      await page.waitForTimeout(300);
      await shot('outcome');
      if (lang === 'tr') return;
      for (const name of ['Inventory', 'Map', 'Journal']) {
        await page.getByRole('button', { name, exact: true }).first().click();
        await page.waitForTimeout(300);
        await shot(name.toLowerCase());
        await page.keyboard.press('Escape');
      }
      await page.goto('/');
      await page.getByRole('button', { name: 'Statistics', exact: true }).click();
      await shot('statistics');
      await page.evaluate(() => localStorage.removeItem('survivallab.save'));
      await page.goto('/');
      await page.getByRole('button', { name: 'New Game' }).click();
      await page.waitForTimeout(300);
      await shot('scenarios');
      await page.locator('[data-scenario="city"]').click();
      await page.waitForTimeout(300);
      await shot('intro');
      await page.evaluate((st) => localStorage.setItem('survivallab.save', JSON.stringify(st)), day30StateFor('evacuation'));
      await page.goto('/');
      await page.getByRole('button', { name: /^(Continue|Devam)/i }).click();
      await page.getByRole('button', { name: 'Begin the day' }).click();
      await page.locator('.choices button', { hasText: EVENT_MAP.main_departure.choices[0].text.en }).click();
      await page.getByRole('button', { name: 'Continue', exact: true }).click();
      await page.waitForTimeout(500);
      await shot('ending');
    });
  }
}
