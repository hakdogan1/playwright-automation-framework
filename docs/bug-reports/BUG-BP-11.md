# [BUG-BP-11] Compare does not compare products

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #11 of the QA Practice Demo Shop, Bug Hunt mode (`compare-button-noop`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-11 |
| Test case | TC-BUG-011 |
| Area | Product page |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The button shows a message about an empty list. No product is added and no comparison can be opened.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open the product “Hiking backpack”.
3. Click “Compare”.

## Expected result
- The product is added to a comparison.

## Actual result
- The message is “Compare list cleared” and no comparison is shown.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/feedback.bugs.spec.ts` — `reproduce(tc('TC-BUG-011'), bug('BUG-BP-11'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-011'), bug('BUG-BP-11')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-11"`
