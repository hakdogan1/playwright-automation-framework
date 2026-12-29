# Modals — test cases

Module: `/ui-testing/modals/` · Automated in `tests/01_ui-testing/05-alerts-messages/03-modals.spec.ts`

## TC-MOD-002 — A user can add a row
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/modals/` is open; fresh browser context.

**Acceptance criteria**
- A row with a title is saved.

**Steps**
1. Open the window.
2. Enter "Checkout total rounding" and click "Save".

**Expected result**
- The window closes; the list shows the new row.

## TC-MOD-003 — A user cannot save a row without a title
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/modals/` is open; fresh browser context.

**Acceptance criteria**
- A row needs a title.

**Steps**
1. Open the window and click "Save" with an empty title.
2. Enter only spaces and click "Save".

**Expected result**
- The window stays open; the list is empty.

## TC-MOD-005 — A user can close the window without saving
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/modals/` is open; fresh browser context.

**Acceptance criteria**
- A closed window saves nothing.

**Steps**
1. Enter a title and press Escape.
2. Enter a title and click "Cancel".
3. Enter a title and click outside the window.

**Expected result**
- The window closes each time; the list is empty.
