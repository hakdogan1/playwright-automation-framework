# [BUG-BP-10] The newsletter is already selected

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #10 of the QA Practice Demo Shop, Bug Hunt mode (`newsletter-prechecked-dark-pattern`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-10 |
| Test case | TC-BUG-010 |
| Area | Account |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The customer did not agree to get ads, but the checkbox is already selected. In many countries a shop must ask first.

## Preconditions
- Signed in (demo session).

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account” for the first time.
3. Look at the checkbox “Send me news and offers”.

## Expected result
- The checkbox is empty until the customer selects it.

## Actual result
- The checkbox is already selected.

## Environment
| | |
|---|---|
| Application | `/demo-shop/?mode=bug-hunt` |
| Build | Local development build, 2026-12-28. **Not yet verified in production** (the Demo Shop is not released) |
| Browsers verified | Chromium, Firefox, WebKit (Playwright 1.65.1; Chromium with `--disable-quic`) |

## Evidence
- Local run, Chromium + Firefox + WebKit: `evidence/runs/20261228T002202Z-c42ba3/`
- Reproduction tests pass, so no failure screenshot/trace is produced; run the reproduction test with `--trace on` to capture one.

## Automation
- Reproduction: `apps/qa-practice/tests/demo-shop/account.bugs.spec.ts` — `reproduce(tc('TC-BUG-010'), bug('BUG-BP-10'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-010'), bug('BUG-BP-10')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-10"`
