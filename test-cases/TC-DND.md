# Drag & Drop — test cases

Module: `/ui-testing/drag-drop/` · Automated in `tests/01_ui-testing/03-buttons-mouse/04-drag-drop.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/03-buttons-mouse/drag-drop.data.ts`).

## TC-DND-002 — A user can move a card to another column
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/drag-drop/` is open; fresh browser context.

**Acceptance criteria**
- A dropped card goes to the end of the new column.

**Steps**
1. Drag "Design test pyramid" to "done".

**Expected result**
- "todo" is empty; "done" has Lint config, Design test pyramid.

## TC-DND-005 — A user cannot drop a card outside the columns
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/drag-drop/` is open; fresh browser context.

**Acceptance criteria**
- A card dropped outside the columns does not move.

**Steps**
1. Drag "Lint config" to the page title.

**Expected result**
- Every card is still in its column.
