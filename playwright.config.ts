import { defineConfig, devices } from '@playwright/test';

const base = process.env.PAGES_BASE || '/';
export default defineConfig({
  testDir: './src',
  testMatch: '**/test/*.spec.ts',
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:4181${base}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm build && pnpm preview --port 4181',
    url: `http://127.0.0.1:4181${base}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
