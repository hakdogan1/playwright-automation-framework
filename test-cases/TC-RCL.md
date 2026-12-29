# Right Click — test cases

Module: `/ui-testing/right-click/` · Automated in `tests/01_ui-testing/03-buttons-mouse/03-right-click.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/03-buttons-mouse/right-click.data.ts`).

## TC-RCL-002 — A user can choose an action from the right-click menu
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/right-click/` is open; fresh browser context.

**Acceptance criteria**
- A right click opens the menu, and the page shows the chosen action.

**Steps**
1. Right-click the panel.
2. Choose "Rename".

**Expected result**
- After 1: the menu has Rename, Duplicate, Archive.
- After 2: "Action: Rename"; the menu is closed.

## TC-RCL-004 — A user cannot open the menu with a left click
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/right-click/` is open; fresh browser context.

**Acceptance criteria**
- Only a right click opens the menu.

**Steps**
1. Left-click the panel.

**Expected result**
- There is no menu; "Action: none".
