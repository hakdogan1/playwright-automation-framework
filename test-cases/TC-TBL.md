# Static Table — test cases

Module: `/ui-testing/static-table/` · Automated in `tests/01_ui-testing/04-tables-loading/01-static-table.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/04-tables-loading/static-table.data.ts`).

## TC-TBL-001 — A user sees the right columns and rows
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/static-table/` is open; fresh browser context.

**Acceptance criteria**
- The table shows every column and person.

**Steps**
1. Look at the table.

**Expected result**
- Columns: Name, Email, Role, Status, Action.
- Rows: Hasan Akdoğan, Mira Stone, Alex Reed, Yuki Tan.

## TC-TBL-003 — A user can open a row with "View"
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/static-table/` is open; fresh browser context.

**Acceptance criteria**
- "View" opens the row it belongs to.

**Steps**
1. Find the row of Alex Reed.
2. Click "View" in this row.

**Expected result**
- Role "Engineer", status "Invited".
- The message is "Opened Alex Reed".
