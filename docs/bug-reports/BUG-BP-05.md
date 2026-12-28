# [BUG-BP-05] The number of products is wrong after a category change

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #5 of the QA Practice Demo Shop, Bug Hunt mode (`category-count-stale`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-05 |
| Test case | TC-BUG-005 |
| Area | Product list |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The list changes with the category, but the number above the list does not. The customer thinks that some products are missing.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Click the category “Cooking”.
3. Count the products in the list.
4. Compare them with the number above the list.

## Expected result
- The page says 4 products.

## Actual result
- The page still says 24 products.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/catalog.bugs.spec.ts` — `reproduce(tc('TC-BUG-005'), bug('BUG-BP-05'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-005'), bug('BUG-BP-05')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-05"`
