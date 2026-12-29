# Dynamic Table — test cases

Module: `/ui-testing/dynamic-table/` · Automated in `tests/01_ui-testing/04-tables-loading/03-dynamic-table.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/04-tables-loading/dynamic-table.data.ts`).

## TC-DTB-005 — A user can sort the names
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/dynamic-table/` is open; fresh browser context.

**Acceptance criteria**
- The first click sorts from A to Z, the second from Z to A.

**Steps**
1. Click the "Name" title.
2. Click it again.

**Expected result**
- After 1: Alex Reed, Hasan Akdoğan, Hugo Silva, Ivy Chen.
- After 2: Zara Koc, Yuki Tan, Noor Khan, Mira Stone.

## TC-DTB-007 — A user can edit a row
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/dynamic-table/` is open; fresh browser context.

**Acceptance criteria**
- "Save" keeps the new role.

**Steps**
1. Click "Edit" in the row of Mira Stone.
2. Enter the role "QA Manager" and click "Save".

**Expected result**
- The row shows "QA Manager"; the message is "Updated Mira Stone".

## TC-DTB-008 — Cancel does not save the new role
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/dynamic-table/` is open; fresh browser context.

**Acceptance criteria**
- "Cancel" keeps the old role.

**Steps**
1. Click "Edit" in the row of Mira Stone.
2. Enter the role "QA Manager" and click "Cancel".

**Expected result**
- The row shows "Admin"; the message is "Cancelled editing Mira Stone".

## TC-DTB-009 — A user can delete a row
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/dynamic-table/` is open; fresh browser context.

**Acceptance criteria**
- A deleted person is not in the table any more.

**Steps**
1. Click "Delete" in the row of Mira Stone.

**Expected result**
- The row is gone; "8 matches" becomes "7 matches"; the message is "Deleted Mira Stone".
