# [BUG-BP-03] The total of the cart is not rounded to two decimals

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #3 of the QA Practice Demo Shop, Bug Hunt mode (`cart-total-float-precision`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-03 |
| Test case | TC-BUG-003 |
| Area | Cart |
| Severity | **High** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The prices of the products are right, but the subtotal and the total show many decimals. Customers cannot trust a price like this.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Water bottle ($12.34) to the cart.
3. Add the Wool socks ($7.65, size M) to the cart.
4. Open the cart and look at the subtotal.

## Expected result
- The subtotal is $19.99.

## Actual result
- The subtotal is $19.990000000000002.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/cart.bugs.spec.ts` — `reproduce(tc('TC-BUG-003'), bug('BUG-BP-03'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-003'), bug('BUG-BP-03')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-03"`
