import { defineConfig, devices } from '@playwright/test';

/** E2E against the PRODUCTION build (vite preview). Mobile projects are device EMULATION, not physical devices. */
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 3,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4173', screenshot: 'only-on-failure', trace: 'off' },
  webServer: {
    command: 'npx vite build && npx vite preview --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173', reuseExistingServer: true, timeout: 120_000,
  },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile-pixel7-emulated', use: { ...devices['Pixel 7'] }, grep: /@mobile/ },
  ],
});
