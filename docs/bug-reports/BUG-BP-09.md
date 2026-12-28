# [BUG-BP-09] An empty promo code is accepted

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #9 of the QA Practice Demo Shop, Bug Hunt mode (`promo-empty-still-applies`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-09 |
| Test case | TC-BUG-009 |
| Area | Cart |
| Severity | **Medium** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The shop says that the code was applied, but there was no code. The customer expects a discount that does not exist.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add a product to the cart and open the cart.
3. Leave the promo code empty.
4. Click “Apply”.

## Expected result
- The message is “Enter a promo code.”

## Actual result
- The message is “Promo code applied ✓”, but the total does not change.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/feedback.bugs.spec.ts` — `reproduce(tc('TC-BUG-009'), bug('BUG-BP-09'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-009'), bug('BUG-BP-09')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-09"`
