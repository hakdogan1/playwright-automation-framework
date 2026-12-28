# [BUG-BP-13] Sort does not change the order of the products

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #13 of the QA Practice Demo Shop, Bug Hunt mode (`sort-dropdown-ignored`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-13 |
| Test case | TC-BUG-013 |
| Area | Product list |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The list shows the chosen option, but the products stay in the same order. “Price: high to low” does not work either.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Choose “Price: high to low” in the sort list.
3. Compare the order of the products with their prices.

## Expected result
- The products go from the highest price to the lowest; the Mountain bike ($649.00) is first.

## Actual result
- The list shows “Price: high to low”, but the Two-person tent ($129.00) is still first.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/catalog.bugs.spec.ts` — `reproduce(tc('TC-BUG-013'), bug('BUG-BP-13'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-013'), bug('BUG-BP-13')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-13"`
