# Checkboxes — test cases

Module: `/ui-testing/checkbox/` · Automated in `tests/01_ui-testing/01-inputs-selection/06-checkbox.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23.

## TC-CHK-002 — "Select all" checks and unchecks every box
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/checkbox/` is open; fresh browser context.

**Acceptance criteria**
- The parent controls all children in both directions.

**Steps**
1. Check "Select all squads".
2. Uncheck it.

**Expected result**
- After check: all children checked, state "all selected".
- After uncheck: all unchecked, state "none selected".

## TC-CHK-003 — "Select all" is half selected when only one box is checked
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/checkbox/` is open; fresh browser context.

**Acceptance criteria**
- With some but not all children checked, the parent is indeterminate and not checked.

**Steps**
1. Check "Wallet" only.

**Expected result**
- Parent `indeterminate` is true and it is not checked.
- State reads "indeterminate".

## TC-CHK-006 — "Select all" does not stay checked when one box is unchecked
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/ui-testing/checkbox/` is open; fresh browser context.

**Acceptance criteria**
- Removing one child from a full selection unchecks the parent.

**Steps**
1. Check "Select all squads".
2. Uncheck "Admin".

**Expected result**
- Parent unchecked and indeterminate; state "indeterminate".
