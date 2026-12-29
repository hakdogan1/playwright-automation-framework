# Tabs — test cases

Module: `/ui-testing/tabs/` · Automated in `tests/01_ui-testing/07-tabs-frames/01-tabs.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/07-tabs-frames/tabs.data.ts`).

## TC-TAB-002 — A user can open another tab
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/tabs/` is open; fresh browser context.

**Acceptance criteria**
- A click opens the tab and changes the address.

**Steps**
1. Click the "Logs" tab.

**Expected result**
- Only "Logs" is open, with its text; the address ends with `#logs`.

## TC-TAB-003 — A link can open a tab directly
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/tabs/` is open; fresh browser context.

**Acceptance criteria**
- The address can open a tab.

**Steps**
1. Open the page with `#settings`.

**Expected result**
- "Settings" is open, with its text.

## TC-TAB-004 — A wrong link opens the first tab
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/tabs/` is open; fresh browser context.

**Acceptance criteria**
- An unknown name opens the first tab.

**Steps**
1. Open the page with `#does-not-exist`.

**Expected result**
- "Overview" is open, with its text.
