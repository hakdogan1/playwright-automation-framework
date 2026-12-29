# Pagination — test cases

Module: `/ui-testing/pagination/` · Automated in `tests/01_ui-testing/04-tables-loading/04-pagination.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/04-tables-loading/pagination.data.ts`).

## TC-PAG-002 — A user can go to the next page and back
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/pagination/` is open; fresh browser context.

**Acceptance criteria**
- "Next" and "Previous" show the right records.

**Steps**
1. Click "Next".
2. Click "Previous".

**Expected result**
- After 1: "Page 2 of 3", records 6 to 10.
- After 2: "Page 1 of 3", records 1 to 5.

## TC-PAG-006 — A user cannot go before the first page or after the last page
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/pagination/` is open; fresh browser context.

**Acceptance criteria**
- The buttons are off where there is no other page.

**Steps**
1. Look at the buttons on page 1.
2. Go to page 3.

**Expected result**
- Page 1: "Previous" is off, "Next" is on.
- Page 3: "Next" is off, "Previous" is on.
