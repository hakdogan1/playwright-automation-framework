# [BUG-BP-04] The new profile name is not shown at the top of the shop

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #4 of the QA Practice Demo Shop, Bug Hunt mode (`profile-name-not-updated`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-04 |
| Test case | TC-BUG-004 |
| Area | Account |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The shop says “Profile saved”, but the top of the shop still shows the old name. The customer does not know if the change worked.

## Preconditions
- Signed in (demo session).

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account”.
3. Enter “Alex Morgan” as the display name.
4. Click “Save”.
5. Look at the name at the top of the shop.

## Expected result
- The top of the shop shows Alex Morgan.

## Actual result
- The message is “Profile saved”, but the top still shows Demo Customer.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/account.bugs.spec.ts` — `reproduce(tc('TC-BUG-004'), bug('BUG-BP-04'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-004'), bug('BUG-BP-04')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-04"`

## Related observation (OBS-01, not one of the 15 seeded defects)
The earlier Bug Playground (build `3d14d23`) queried Supabase `rest/v1/bug_progress` for the synthetic demo user while a session
existed; the production guard blocked these reads, so no write was attempted.
