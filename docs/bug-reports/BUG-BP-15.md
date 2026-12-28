# [BUG-BP-15] The chat looks online, but nobody is there

> Issue-ready report (matches `.github/ISSUE_TEMPLATE/bug.yml`). **Not filed automatically.**
> Seeded defect #15 of the QA Practice Demo Shop, Bug Hunt mode (`chat-widget-shows-online-offline`).

| Field | Value |
|---|---|
| Bug ID | BUG-BP-15 |
| Test case | TC-BUG-015 |
| Area | Live chat |
| Severity | **Low** (from the shop's own bug list) |
| Priority | _needs-triage (human decision)_ |
| Determinism | Deterministic |
| Production-safe test | Yes — client-side only, production guard active, no writes |

## Description
A green dot means that somebody can answer. The customer waits for help that does not come.

## Preconditions
- Bug Hunt mode; the cart is empty.

## Steps to reproduce
1. Open `/demo-shop/?mode=bug-hunt`.
2. Look at the dot on “Live chat”.
3. Click “Live chat”.

## Expected result
- The dot is grey when nobody is there.

## Actual result
- The dot is green, but the text says “All agents are offline”.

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
- Reproduction: `apps/qa-practice/tests/demo-shop/feedback.bugs.spec.ts` — `reproduce(tc('TC-BUG-015'), bug('BUG-BP-15'))`
- Expected behaviour: same file — `test.fail(… expected(tc('TC-BUG-015'), bug('BUG-BP-15')))`
- Run: `npx playwright test --project=qa-practice-chromium --grep "BUG-BP-15"`
