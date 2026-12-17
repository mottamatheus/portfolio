import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  globalTeardown: './tests/e2e/teardown.ts',
  // Astro 7 backgrounds `astro preview` when no terminal is attached; follow its logs so Playwright keeps it alive.
  webServer: { command: 'astro preview --port 4322 && astro preview logs --follow', url: 'http://localhost:4322', reuseExistingServer: true },
  use: {
    baseURL: 'http://localhost:4322',
    // Optional: point at an installed Chrome instead of Playwright's download.
    launchOptions: process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {},
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
