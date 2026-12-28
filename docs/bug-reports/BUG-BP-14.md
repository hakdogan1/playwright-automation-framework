# [BUG-BP-14] The number on the Cart button is wrong after a quantity change

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #14 of the QA Practice Demo Shop, Bug Hunt mode (`cart-count-not-updated`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-14 |
| Test case | TC-BUG-014 |
| Area | Header |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The number is right after “Add to cart”, but it does not change with the plus and minus buttons. The top of the shop and the cart show different numbers.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Steel mug to the cart.
3. Open the cart.
4. Click the plus button.
5. Look at the Cart button at the top.

## Expected result
- The Cart button shows 2.

## Actual result
- The Cart button still shows 1.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/cart.bugs.spec.ts` — `reproduce(tc('TC-BUG-014'), bug('BUG-BP-14'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-014'), bug('BUG-BP-14')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-14"`
