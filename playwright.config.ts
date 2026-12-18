import { defineConfig, devices } from '@playwright/test';

// Keep the production test build independent of a developer's running vite preview.
const PORT = 14173;

/**
 * Browser end-to-end tests for the main learning loop. They run against the production
 * bundle (`vite build` + `vite preview`) so lazily loaded question chunks are exercised
 * exactly as on GitHub Pages.
 */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  timeout: 60_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'zh-CN',
    trace: 'retain-on-failure',
  },
  // Most parents open the site on a phone: run the same flows on Android Chrome and iPhone Safari sizes.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: `pnpm exec vite build && pnpm exec vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
