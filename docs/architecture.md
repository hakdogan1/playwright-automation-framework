# Architecture

```
The site (QA Practice)
tests/                specs; every test carries tc('TC-…'); the numbers keep the order
  00_home/            the home page
  01_ui-testing/      same groups and order as the cards on /ui-testing/
  02_api-testing/     requests to the practice API; files with .local change data and run only on this computer
  03_db-testing/      SQL checks of the practice database, only on this computer
  04_fullstack/       one order on the screen, in the API and in the database
  05_demo-shop/       the shop and its planted bugs
pages/                page objects (locators + actions, no assertions); one file for each page of the site
  home.page.ts        the home page
  ui-testing/         every page of /ui-testing/, named like its address
  full-stack-testing/ Full Stack Testing and Users
  demo-shop/          every page of the shop. Header, footer and messages are in components/demo-shop.component.ts
  components/         parts that more than one page uses
data/                 expected values and synthetic test data (@example.test), same folders as the tests
fixtures/             test, expect, tc() and one fixture per page object; api.ts, db.ts and full-stack.ts have the fixtures of the API, database and local Full Stack tests
utils/                small helpers: logins from the environment (credentials.ts), console log, clock, downloads, readiness of the page
test-cases/           manual test cases with TC-IDs
agents/seed.spec.ts   seed for Playwright Test Agents
app.config.ts         hosts and environments of the site

The reusable part
core/                 must not import the code of the site (enforced by ESLint)
  config/env.ts       fail-safe TEST_ENV / BASE_URL / GUARD_MODE resolution (zod); loads .env, but never in CI
  guard/              policy table + NetworkGuard (browser routes, WebSockets, APIRequestContext)
  fixtures/           test = guard + evidence + quality gates (TC-ID, @destructive); tc(), bug()
  reporting/          classifier, BugDraft, bug-draft reporter, TC validator
  ai/                 ai-guard (diff check) and prompts
framework-tests/      self-tests for core (unit + browser + reporter sub-process)
scripts/              CLIs: tc-validate, ai-guard
```

## Decisions
- **Composition over inheritance.** No BasePage. Page objects are small classes; fixtures compose.
  Exception: pages that the site builds with the same widget. Six forms extend `LabFormPage` and `TablesPage` extends `DynamicTablePage`.
- **Locators in constructors.** Required by Playwright 1.65 + `useDefineForClassFields`.
- **Assertions in specs.** Page/component objects expose locators and state. Exceptions:
  readiness waits in `goto()` and `utils/ready.ts`.
- **Locator priority:** role/label → `data-testid` when the accessible name changes
  (e.g. the loading button) or no accessible handle exists.
- **No hidden retries.** Local runs use `retries: 0`. CI uses 1 isolated retry and `failOnFlakyTests: true`, so a test that only passes on retry is reported as flaky **and fails the CI run**. The three keys (`forbidOnly`, `retries`, `failOnFlakyTests`) stay literal in `playwright.config.ts`, so AI Guard can inspect them. `framework-tests/ci-flaky-gate.spec.ts` checks them statically and proves the behaviour with an isolated sub-project that contains a deterministic flaky test (no browser, no network, temp output).
- **Fake clock = installed *and* paused.** `page.clock.install()` alone keeps following real time (+508…511 ms per 500 real ms in all three engines), so boundary assertions can race a slow machine. App page objects call `pauseClock()` (`utils/clock.ts`) once the page is ready; only `clock.runFor()` moves time afterwards. Animations that need real time (Notifications exit, manual Close) run on the real clock or after `clock.resume()`.
- **One artifact folder per test.** Playwright deletes a test's output folder before the test runs, and titles that differ only in punctuation share a folder. The global setup (`core/reporting/collision-global-setup.ts`) refuses a run in which two tests would share one (see `docs/evidence-retention.md`).
- **Raw evidence never leaves the machine.** `evidence/` is git-ignored. Only exception: the reports a private Jenkins keeps (`REPORTS` in the `Jenkinsfile`). `npm run privacy:check` fails when the publish set contains raw evidence, reports, binaries, unknown formats or sensitive content. Only `npm run evidence:export` (allow-listed metadata, masked and rescanned) produces something publishable. See `docs/evidence-privacy.md`.
- **Production politeness:** one test at a time against production, because the hosting answers 503 to many requests at once.

## Adapting to a new product
Copy the repository. Replace `app.config.ts`, `tests/`, `pages/`, `data/`, `fixtures/` and `test-cases/`,
and the project names in `playwright.config.ts`. `core/` stays unchanged.
