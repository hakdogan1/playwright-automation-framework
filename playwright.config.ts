import { resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import { version as playwrightVersion } from '@playwright/test/package.json';
import { loadDotEnv, resolveEnvironment } from './core/config/env';
import { ensureRun } from './core/reporting/run-context';
import { buildPolicy } from './core/guard/policy';
import type { CoreOptions } from './core/fixtures';
import { LOCAL_SITE, PRACTICE_API, qaPractice, QA_PRACTICE_ANALYTICS_IDS } from './app.config';

const isCI = !!process.env.CI;
// Your own settings and logins (copy .env.example to .env). CI does not read this file.
loadDotEnv(resolve(__dirname, '.env'));
// On your own computer you see the browser, and it waits half a second after each step.
// CI has no screen. HEADLESS=1 hides the browser and runs at full speed.
const showBrowser = !isCI && !process.env.HEADLESS;
const slowMo = showBrowser ? 500 : 0;
// One evidence folder per run: evidence/runs/<runId>/ (git-ignored, retention in core/reporting/retention.ts).
const run = ensureRun();

// Fails fast with a clear message on invalid TEST_ENV / BASE_URL / GUARD_MODE.
const qa = resolveEnvironment(qaPractice);
if (qa.defaulted && !process.env.PW_ENV_NOTICE_SHOWN) {
  process.env.PW_ENV_NOTICE_SHOWN = '1';
  console.log(`[env] TEST_ENV not set → using "production" (read-only guard) against ${qa.baseURL}`);
}

const qaHost = new URL(qa.baseURL).host;

// P1-7 mitigation (evidence: evidence/runs/20261122T170320Z-9dfc9c and 20261122T170808Z-a9e282, docs/navigation-timeout.md):
// with route interception active, Chromium + HTTP/3 (QUIC) occasionally left JS chunk requests
// pending until the load timeout (4/23 contexts; 0/23 with QUIC disabled). Root cause UNKNOWN.
// Chromium-based projects therefore run over HTTP/2. Residual risk: HTTP/3 is not exercised.
const chromiumLaunch = { launchOptions: { args: ['--disable-quic'] } };
const qaOptions: Partial<CoreOptions> & { baseURL: string; headless: boolean; launchOptions: { slowMo: number } } = {
  headless: !showBrowser,
  launchOptions: { slowMo },
  baseURL: qa.baseURL,
  testEnv: qa.env,
  guardMode: qa.guardMode,
  guardPolicy: buildPolicy({ env: qa.env, appHosts: [qaHost] }),
  analyticsIds: QA_PRACTICE_ANALYTICS_IDS,
  requireTcId: true,
};
// Always this computer. The local policy lets unknown hosts through, so the online API is blocked by name.
const localOptions: typeof qaOptions = {
  ...qaOptions,
  baseURL: LOCAL_SITE,
  testEnv: 'local',
  guardPolicy: buildPolicy({
    env: 'local',
    appHosts: [new URL(LOCAL_SITE).host, new URL(PRACTICE_API.local).host],
    extraRules: [{ name: 'online-api', host: new URL(PRACTICE_API.production).host, action: 'block', category: 'backend-blocked', reason: 'Local tests never use the online API.' }],
  }),
};
const siteChromium = { launchOptions: { ...chromiumLaunch.launchOptions, slowMo } };
const seedOptions: typeof qaOptions = { ...qaOptions, requireTcId: false };

export default defineConfig({
  fullyParallel: true,
  // These tests create real orders. Only the project qa-practice-fullstack-local runs them.
  testIgnore: '**/*.local.spec.ts',
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  // A test that only passes on retry is reported as flaky AND fails the CI run, so a retry can never
  // turn a red build green. Locally retries are 0, so flaky tests already fail.
  // Verified by framework-tests/ci-flaky-gate.spec.ts (keep the three CI keys literal: AI Guard reads them).
  failOnFlakyTests: isCI,
  retryStrategy: 'isolated',
  // Refuses to start a run in which two tests would share an artifact folder: Playwright deletes the
  // folder before each test, so the second would erase the first test's evidence (output-collisions.ts).
  globalSetup: './core/reporting/collision-global-setup.ts',
  // Be gentle with production (shared hosting): one test at a time, because the hosting
  // answers 503 when many files are requested at once. The earlier "host stalls under
  // parallel load" hypothesis was not supported by P1-7 diagnostics (docs/navigation-timeout.md).
  workers: qa.env === 'production' ? 1 : isCI ? 2 : 4,
  timeout: showBrowser ? 120_000 : 30_000,
  expect: { timeout: 7_000 },
  outputDir: `${run.dir}/artifacts`,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: `${run.dir}/html` }],
    ['json', { outputFile: `${run.dir}/results.json` }],
    [
      'allure-playwright',
      {
        resultsDir: `${run.dir}/allure-results`,
        environmentInfo: { Site: qa.baseURL, Environment: qa.env, Guard: qa.guardMode, Playwright: playwrightVersion, Node: process.version },
      },
    ],
    ['./core/reporting/bug-draft-reporter.ts', { outputDir: `${run.dir}/bug-drafts`, testCaseDirs: ['test-cases'] }],
    ['./core/reporting/evidence-reporter.ts'],
  ],
  use: {
    trace: 'retain-on-failure-and-retries',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    serviceWorkers: 'block',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
  ...(isCI ? { captureGitInfo: { commit: true } } : {}),
  projects: [
    {
      // Keep this project first: the VS Code extension turns on only the first one, and its tests get the run button.
      name: 'qa-practice-chromium',
      testDir: './tests',
      use: { ...devices['Desktop Chrome'], ...qaOptions, ...siteChromium },
    },
    {
      name: 'framework',
      testDir: './framework-tests',
      testIgnore: '**/fixtures/**',
      use: { ...devices['Desktop Chrome'], ...chromiumLaunch },
    },
    {
      name: 'qa-practice-mobile',
      testDir: './tests',
      grep: /@smoke|@responsive/,
      use: { ...devices['Pixel 7'], ...qaOptions, ...siteChromium },
    },
    {
      name: 'qa-practice-firefox',
      testDir: './tests',
      default: false,
      use: { ...devices['Desktop Firefox'], ...qaOptions },
    },
    {
      // P1-7 navigation diagnostics (production, read-only, gentle). Manual only.
      name: 'diagnostics',
      testDir: './diagnostics',
      testMatch: '*.diag.ts',
      default: false,
      // The matrix records its own traces (only for timeouts).
      use: { ...devices['Desktop Chrome'], trace: 'off', video: 'off' },
    },
    {
      // Seed for Playwright Test Agents. Guarded like every other project; no TC-ID required.
      name: 'qa-practice-agent-seed',
      testDir: './agents',
      default: false,
      use: { ...devices['Desktop Chrome'], ...seedOptions, ...siteChromium },
    },
    {
      // Tests that change data. They always use this computer, also without TEST_ENV, so the run button of VS Code works.
      // They need qapractice-api and PostgreSQL; the page tests also need the site (npx next dev -p 3200).
      name: 'qa-practice-fullstack-local',
      testDir: './tests',
      testMatch: '**/*.local.spec.ts',
      testIgnore: [],
      default: false,
      use: { ...devices['Desktop Chrome'], ...localOptions, ...siteChromium },
    },
    {
      name: 'qa-practice-webkit',
      testDir: './tests',
      default: false,
      use: { ...devices['Desktop Safari'], ...qaOptions },
    },
  ],
});
