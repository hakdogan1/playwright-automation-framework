# Double Click — test cases

Module: `/ui-testing/double-click/` · Automated in `tests/01_ui-testing/03-buttons-mouse/02-double-click.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/03-buttons-mouse/double-click.data.ts`).

## TC-DBL-002 — A user can change the text after a double click
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/double-click/` is open; fresh browser context.

**Acceptance criteria**
- A double click opens the edit field, and "Save" keeps the new text.

**Steps**
1. Double-click the text.
2. Enter "Shift-left testing" and click "Save".

**Expected result**
- After 1: the edit field has "Quality engineering @ scale".
- After 2: the edit field is closed; the text is "Shift-left testing".

## TC-DBL-003 — A user cannot change the text after one click
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/double-click/` is open; fresh browser context.

**Acceptance criteria**
- One click does not open the edit field.

**Steps**
1. Click the text once.

**Expected result**
- There is no edit field; the text is the same.
