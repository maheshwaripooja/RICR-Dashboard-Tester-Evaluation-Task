/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './e2e',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  
  /* Shared settings for all the projects below. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:5173',
    /* Collect trace when retrying the failed test. */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
  // 1. API Testing: Targeted only at the auth.api.spec.ts file
  {
    name: 'api-tests',
    testMatch: 'e2e/auth.api.spec.ts',
    use: {
      baseURL: 'http://localhost:5000',
    },
  },
  // 2. UI Testing: Targeted only at the login.ui.spec.ts file
  {
    name: 'chromium',
    testMatch: 'e2e/login.ui.spec.ts',
    use: { 
      ...devices['Desktop Chrome'],
      baseURL: 'http://localhost:5173',
    },
  },
  {
    name: 'firefox',
    testMatch: 'e2e/login.ui.spec.ts',
    use: { 
      ...devices['Desktop Firefox'],
      baseURL: 'http://localhost:5173',
    },
  },
  {
    name: 'webkit',
    testMatch: 'e2e/login.ui.spec.ts',
    use: { 
      ...devices['Desktop Safari'],
      baseURL: 'http://localhost:5173',
    },
  },
],
//run your local dev server before starting the tests */
// playwright.config.ts

// playwright.config.ts

// ... keep your project settings ...

/* webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5000',
    reuseExistingServer: true,
    timeout: 120 * 1000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
*/
});