# [BUG-BP-06] The quantity in the cart can go below 1

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #6 of the QA Practice Demo Shop, Bug Hunt mode (`cart-negative-quantity`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-06 |
| Test case | TC-BUG-006 |
| Area | Cart |
| Severity | **High** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The minus button has no lower limit. The quantity goes to 0 and then to -1, and the total becomes negative.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Steel mug to the cart.
3. Open the cart.
4. Click the minus button two times.

## Expected result
- The quantity never goes below 1, or the product leaves the cart.

## Actual result
- The quantity is -1 and the total is −$6.55.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/cart.bugs.spec.ts` — `reproduce(tc('TC-BUG-006'), bug('BUG-BP-06'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-006'), bug('BUG-BP-06')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-06"`
