# [BUG-BP-12] The wishlist does not save the product

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #12 of the QA Practice Demo Shop, Bug Hunt mode (`wishlist-button-noop`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-12 |
| Test case | TC-BUG-012 |
| Area | Product list |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The shop says that the product was saved, but the heart stays empty. The customer cannot find the product again.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Click the heart on the Hammock.
3. Look at the heart again.

## Expected result
- The heart is filled and the product is saved.

## Actual result
- The message is “Saved to wishlist”, but the heart stays empty.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/feedback.bugs.spec.ts` — `reproduce(tc('TC-BUG-012'), bug('BUG-BP-12'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-012'), bug('BUG-BP-12')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-12"`
