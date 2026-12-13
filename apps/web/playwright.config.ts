import { defineConfig } from '@playwright/test';

const databaseUrl =
  process.env.DATABASE_URL ??
  'postgresql://pundit:pundit@localhost:5432/coding_pundit_test?schema=public';
const sessionSecret =
  process.env.SESSION_SECRET ?? 'e2e-session-secret-at-least-32-characters-long';
const baseURL = 'http://localhost:3000';

process.env.DATABASE_URL ??= databaseUrl;
process.env.SESSION_SECRET ??= sessionSecret;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'pnpm --filter @pundit/api dev',
      url: 'http://127.0.0.1:4000/api/v1/health',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        DATABASE_URL: databaseUrl,
        HOST: '127.0.0.1',
        LOG_LEVEL: 'silent',
        PORT: '4000',
        SESSION_SECRET: sessionSecret,
      },
    },
    {
      command: 'pnpm --filter @pundit/web dev',
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        API_BASE_URL: 'http://127.0.0.1:4000',
        NEXT_PUBLIC_SITE_URL: baseURL,
      },
    },
  ],
});
