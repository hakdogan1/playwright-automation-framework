# [BUG-BP-07] The profile accepts a name made of spaces

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #7 of the QA Practice Demo Shop, Bug Hunt mode (`profile-name-whitespace-only`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-07 |
| Test case | TC-BUG-007 |
| Area | Account |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The display name is required, but the shop does not remove spaces before it checks the field. An order can have no customer name.

## Preconditions
- Signed in (demo session).

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account”.
3. Delete the display name and enter three spaces.
4. Click “Save”.

## Expected result
- The message is “Enter your name.” and nothing is saved.

## Actual result
- The message is “Profile saved”.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/account.bugs.spec.ts` — `reproduce(tc('TC-BUG-007'), bug('BUG-BP-07'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-007'), bug('BUG-BP-07')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-07"`
