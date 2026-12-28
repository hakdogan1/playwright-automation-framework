# [BUG-BP-01] A double click adds the product two times

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #1 of the QA Practice Demo Shop, Bug Hunt mode (`dup-add-cart`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-01 |
| Test case | TC-BUG-001 |
| Area | Product page |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
A double click on “Add to cart” puts the product in the cart two times. A customer who double-clicks by mistake pays for two products.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open the product “Steel mug”.
3. Double-click “Add to cart”.
4. Look at the quantity in the cart.

## Expected result
- The quantity is 1.

## Actual result
- The quantity is 2.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/cart.bugs.spec.ts` — `reproduce(tc('TC-BUG-001'), bug('BUG-BP-01'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-001'), bug('BUG-BP-01')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-01"`
