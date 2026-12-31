# playwright-quality-framework

A reusable Playwright + TypeScript framework for professional test automation:
a **production guard** that keeps tests from writing real data, **TC-ID traceability**
between manual test cases and automated tests, and **deterministic failure triage with
bug drafts** that a human reviews before anything is filed.

Reference application: [QA Practice](https://qapractice.hakdogan.com) (read-only, production).

> Status (2026-12-31): the 46 UI Testing pages, the home page, API Testing, DB Testing, Full Stack Testing, Users and the Demo Shop have automated tests. In total: 225 TC-IDs and 15 Bug-IDs. The 15 bugs are the known defects of the Demo Shop in Bug Hunt mode.

## Latest results (2026-12-29, on a computer, local site)

| Run | Result |
|---|---|
| All tests on Chromium and the mobile tests | 571 / 571 passed |
| Real order through UI, API and database (local only) | 5 / 5 passed |
| Framework self-tests | 288 / 288 passed |

Firefox and WebKit were not part of these runs.

## v1.0 final regression (local, 2026-11-24)

Run against production (QA Practice build `3d14d23`, read-only guard). Evidence stays local in `evidence/runs/<run ID>/` (git-ignored).

| Run | Scope | Result |
|---|---|---|
| `20261123T230822Z-e009b8` | Framework self-tests | 280 / 280 passed |
| `20261123T230900Z-155c28` | All UI modules on Chromium, Firefox, WebKit (391 each) + mobile smoke (53), including the Bug Playground | **1,225 passed / 1 failed** · 0 flaky · 0 retries · 0 skipped. 45 known Bug Playground defects failed as expected (`test.fail`, 15 per desktop browser) |
| `20261124T070041Z-768718` | Targeted rerun after the fix: Date Range on all four projects, each test 3 times | **132 / 132 passed** |

- **The failure:** WebKit, TC-DTR-005 ("a third pick starts a new range", since removed). The test clicked days 10, 20 and 25 in quick succession. The click on 25 reached the app before React had re-rendered the pick of 20, and the app's `pick()` reads the selection from the render closure, so the range became 10 → 25.
- **The fix (test side, no assertion changed):** `DateRangePage.pick()` waits until each pick has changed the chip before the next click, as a user who sees each result. The race in the app's code is recorded in [OBS-06](docs/observations/OBS-06-date-range-time-handling.md).
- Production Guard: 1,226 reports in production/enforce mode, no request other than GET, no unknown host. Analytics was stubbed; the Bug Playground's backend reads were blocked as expected (OBS-01).
- **Deferred:** payment test-card flows (local-only), the locked-account and used-email triggers (need reserved domains), API and DB tests (v1.1). Open product findings: OBS-01…OBS-10 (drafts, not filed).

## Quick start
```bash
npm ci
npx playwright install chromium
cp .env.example .env          # .env.example ==> .env: your local settings and logins
npm run check                 # typecheck, lint, TC validator, privacy gate, framework self-tests
npm run privacy:check         # fail-closed check of what Git would publish (docs/evidence-privacy.md)
npm run evidence:export -- <runId>  # sanitized, metadata-only copy of one run (never uploads)
npm run test:qa-practice      # QA Practice on Chromium + mobile (production, read-only)
npm run report                # open the HTML report of the latest run
npm run report:allure         # build and open the Allure report of the latest run
```
The same checks run in CI: [GitHub Actions](.github/workflows/ci.yml) or Jenkins ([Jenkinsfile](Jenkinsfile), Linux agent with Docker). AI Guard runs only on GitHub.
On GitHub, pull requests run two groups of tests: the `@smoke` tests against the live site, one at a time, and all API and database tests against a new practice API in Docker. `main` runs them only when no green pull request tested the same files in the last day. To run all tests there, start the workflow by hand: Actions → CI → Run workflow. The Full Stack tests with a real order run only on a computer, because they need the source of the site.
Jenkins runs the same API and database tests in every build.
Jenkins also keeps the Playwright and Allure reports of each build (`REPORTS`, on by default). They hold raw evidence, so use it only on a private Jenkins. The Allure trend compares builds of the same suite and keeps the last 20.
Without `TEST_ENV`, tests run with the strictest (production) policy.
Every run writes its evidence to `evidence/runs/<runId>/` (git-ignored). Tests never delete evidence; `npm run evidence:prune` removes old runs, see the retention policy.

### Run each kind of test

| Tests | What you need | Command |
|---|---|---|
| UI, on the live site (read-only) | only this repository | `npm run test:qa-practice` |
| UI, only the most important ones | only this repository | `npm run test:smoke` |
| Full Stack pages, with prepared API answers | only this repository | `npm run test:fullstack` |
| API | the practice API in Docker | `npm run test:api` |
| Database | the practice API in Docker | `npm run test:db` |
| Full Stack: page, API and database together | the practice API in Docker and QA Practice on `http://localhost:3200` | `npm run test:fullstack:local` |

**The practice API in Docker.** You need Docker Desktop. Both folders must be next to each other:
```bash
cd ..
git clone https://github.com/hakdogan1/qapractice-api.git
cd qapractice-api
docker compose up -d --wait   # database, tables, demo data and the API on port 4000
cd ../playwright-automation-framework
npm run test:api
npm run test:db
```
The connections are ready in `.env.example`, so your `.env` already has them.
These tests change data, so they use only the database on your computer, never the online one. Stop it with `docker compose down` in `qapractice-api`.
The source of the QA Practice site is not public, so the last kind of test runs only for its owner. `npm run test:fullstack` tests the same pages for everybody.
On Windows, run the commands in WSL.

| Variable | Values | Default |
|---|---|---|
| `TEST_ENV` | `local`, `ci`, `staging`, `production` | `production` (safe default) |
| `BASE_URL` | absolute URL | from `app.config.ts` |
| `GUARD_MODE` | `enforce`, `observe` (not allowed in production) | `enforce` |
| `HEADLESS` | `1` hides the browser | not set: you see the browser |
| `LOGIN_EMAIL`, `LOGIN_PASSWORD` | login of the sign-in forms | public demo login |
| `API_USER_EMAIL`, `API_USER_PASSWORD` | a customer of the practice API | public demo login |
| `API_QA_TOKEN`, `API_ADMIN_TOKEN` | tokens of the practice API | public demo tokens |
| `READER_URL`, `WRITER_URL` | connections to the local practice database | the database of `docker compose up`, with public practice passwords |

## Settings and logins

**On your computer: `.env.example` ==> `.env`**

1. Copy `.env.example` and name the copy `.env`: `cp .env.example .env`
2. Change your values only in `.env`. It starts with the public demo logins, so the tests work at once.

Keep `.env.example` in the project. The framework loads `.env` for you, also in VS Code.
The first value it finds wins: 1. your terminal, 2. `.env`, 3. the demo login in `.env.example`.

**What belongs where**

| Place | Content |
|---|---|
| `.env` | your own settings, logins and tokens. Only on your computer |
| `.env.example` | the names of all variables, the public demo logins of QA Practice and the connections to the local practice database |
| `utils/credentials.ts` | reads and checks the logins. An error shows the name of the variable, never its value |
| `core/config/env.ts` | checks `TEST_ENV`, `BASE_URL` and `GUARD_MODE` |
| `data/` | wrong passwords, other test data and expected results |

**Git.** Git ignores `.env` and `.env.*`. Only `.env.example` is published, so never write a real password in it. If a real password was pushed, change the password first: deleting the file does not remove it from the Git history.

**CI.** CI does not read `.env`. The tests of QA Practice need no secrets there. For a private app, keep the logins in the CI tool and give them only to the step that runs the tests.

GitHub: Settings → Secrets and variables → Actions → New repository secret.
```yaml
- run: npm run test:smoke
  env:
    LOGIN_EMAIL: ${{ secrets.LOGIN_EMAIL }}
    LOGIN_PASSWORD: ${{ secrets.LOGIN_PASSWORD }}
```
Jenkins: Manage Jenkins → Credentials → Add, kind "Username with password", ID `app-login`.
```groovy
withCredentials([usernamePassword(credentialsId: 'app-login', usernameVariable: 'LOGIN_EMAIL', passwordVariable: 'LOGIN_PASSWORD')]) {
  sh 'npm run test:smoke'
}
```
Both tools hide the values in the log, but not in screenshots, videos and traces. Use test accounts only, and keep these files private.
An empty or missing secret falls back to the demo login. GitHub gives no secrets to pull requests from forks.

## What is inside
| Layer | Path | Purpose |
|---|---|---|
| Config | `core/config` | Fail-safe environment resolution |
| Guard | `core/guard` | Domain/method policy for browser, WebSocket and API requests; Supabase blocked; analytics stubbed |
| Fixtures | `core/fixtures` | Guard, evidence capture, TC-ID and `@destructive` gates, `tc()` / `bug()` |
| Reporting | `core/reporting` | Classifier, `BugDraft` (JSON + Markdown), reporter, TC validator |
| AI | `core/ai`, `AGENTS.md` | ai-guard diff check, prompts, agent rules |
| Tests | `tests` | UI, API, DB, Full Stack and Demo Shop specs, in the order of the site |
| Site code | `pages`, `data`, `fixtures`, `utils`, `test-cases` | Page objects, test data, fixtures, helpers and manual test cases |
| Self-tests | `framework-tests` | Unit, browser and reporter sub-process tests for `core/` |

Docs: [architecture](docs/architecture.md) · [production guard](docs/production-guard.md) ·
[bug workflow](docs/bug-workflow.md) · [AI workflow](docs/ai-workflow.md) ·
[evidence & retention](docs/evidence-retention.md) ·
[QA Practice module inventory](docs/qa-practice-module-inventory.md) · [Demo Shop matrix](docs/demo-shop-matrix.md) · [P1-7 timeout](docs/navigation-timeout.md) ·
[example bug draft](docs/examples/bug-draft.example.md)

## Scripts
| Script | Does |
|---|---|
| `npm run check` | typecheck + lint + `tc:validate` + `privacy:check` + framework self-tests |
| `npm run test:smoke` | `@smoke` on Chromium |
| `npx playwright test --project=qa-practice-chromium tests/05_demo-shop` | Only the tests of one folder or file. Use this while you change a page |
| `HEADLESS=1 npm run test:smoke` | The site tests show the browser on your computer and wait half a second after each step. `HEADLESS=1` hides it and runs at full speed |
| `npm run test:ui:all` | Opens all 46 UI pages and checks that each one is healthy |
| `npm run test:api` | The API tests. Needs the practice API in Docker, see [Run each kind of test](#run-each-kind-of-test) |
| `npm run test:db` | The database tests. Needs the same |
| `npm run test:api-db` | Both together, as in CI |
| `npm run test:fullstack` | The Full Stack pages on the live site, with prepared API answers |
| `npm run test:fullstack:local` | Real orders through page, API and database. Also needs the site on port 3200 |
| `npm run test:cross-browser` | Firefox + WebKit (needs `npx playwright install firefox webkit`) |
| `npm run tc:validate` | Test cases ⇄ tests consistency |
| `npm run ai:guard` | Fails if a change touches test oracles without approval (exit 2 = could not inspect) |
| `npm run evidence:plan` / `evidence:prune` / `evidence:verify` | Evidence cleanup dry-run / explicit deletion / manifest check (tests never delete evidence) |
| `npx playwright test --project=diagnostics` | Navigation timing matrix against production (manual, read-only) |

## Rules
No fixed sleeps, no `force`, no hidden retries. Role/label locators first.
Test data uses `@example.test`. AI never changes assertions or files issues (see `AGENTS.md`).

## License
[MIT](LICENSE)
