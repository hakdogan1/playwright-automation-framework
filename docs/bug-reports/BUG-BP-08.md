# [BUG-BP-08] The shipping policy link does nothing

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #8 of the QA Practice Demo Shop, Bug Hunt mode (`shipping-policy-dead-link`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-08 |
| Test case | TC-BUG-008 |
| Area | Footer |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
No page and no message opens, so the customer cannot read the policy before the order.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Go to the end of the page.
3. Click “Shipping policy”.

## Expected result
- The shipping policy opens.

## Actual result
- Nothing happens.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/feedback.bugs.spec.ts` — `reproduce(tc('TC-BUG-008'), bug('BUG-BP-08'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-008'), bug('BUG-BP-08')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-08"`
