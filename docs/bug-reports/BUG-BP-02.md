# [BUG-BP-02] The search finds nothing when the name is written in small letters

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #2 of the QA Practice Demo Shop, Bug Hunt mode (`search-case-sensitive`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-02 |
| Test case | TC-BUG-002 |
| Area | Search |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
The search compares capital and small letters. “Water bottle” finds the product, “water bottle” does not.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Enter “water bottle” in the search.
3. Press Enter.

## Expected result
- The Water bottle is shown.

## Actual result
- The shop says “No products found”.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/catalog.bugs.spec.ts` — `reproduce(tc('TC-BUG-002'), bug('BUG-BP-02'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-002'), bug('BUG-BP-02')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-02"`
