# Shadow DOM — test cases

Module: `/ui-testing/shadow-dom/` · Automated in `tests/01_ui-testing/07-tabs-frames/05-shadow-dom.spec.ts`
Source of expected values: QA Practice `ShadowDomWidget` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264.

> **Locators.** Playwright locators pierce open shadow roots, so the page object uses ordinary role and test-id locators scoped to the host.

## TC-SHD-002 — Every click adds one to the counter
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/shadow-dom/` is open; fresh browser context.

**Acceptance criteria**
- A test can use a button inside the shadow DOM.

**Steps**
1. Click the button two times.

**Expected result**
- The counter goes from 0 to 2.
