import { defineConfig, devices } from '@playwright/test'

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import 'dotenv/config'

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/e2e',
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI; retry once locally too. admin.e2e seeds via a second getPayload
   * (its own miniflare D1) that can transiently race the dev server's connection
   * on the shared local sqlite (SQLITE_BUSY / D1 internal error). */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      // Use the system-installed Google Chrome. Playwright's managed chromium
      // download fails to extract reliably in this environment; system chrome is
      // present and stable. Run `pnpm exec playwright install chromium` and
      // switch this to 'chromium' if you prefer the pinned browser.
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
  webServer: {
    // PAYLOAD_DISABLE_PUSH stops the dev server reconciling the D1 schema on
    // boot. That boot-time write raced admin.e2e's seedTestUser (a second
    // miniflare D1 connection) and caused SQLITE_BUSY. Schema already exists in
    // .wrangler from migrations/int tests, so the push is unnecessary here.
    command: 'cross-env PAYLOAD_DISABLE_PUSH=true pnpm dev',
    reuseExistingServer: true,
    url: 'http://localhost:3000',
  },
})
