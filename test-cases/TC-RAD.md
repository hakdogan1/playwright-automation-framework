# Radio Buttons — test cases

Module: `/ui-testing/radio/` · Automated in `tests/01_ui-testing/01-inputs-selection/07-radio.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/01-inputs-selection/radio.data.ts`).

## TC-RAD-002 — User can choose each plan, and only one at a time
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/radio/` is open; fresh browser context.

**Acceptance criteria**
- Exactly one plan is selected at a time.

**Steps**
1. Check each of Starter, Pro, Enterprise.

**Expected result**
- Summary reads "Plan: <plan>"; the other two radios are unchecked.

## TC-RAD-003 — A second click does not remove the selection
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/ui-testing/radio/` is open; fresh browser context.

**Acceptance criteria**
- A radio cannot be deselected by clicking it again.

**Steps**
1. Click "Starter" while it is selected.

**Expected result**
- Starter stays checked; summary "Plan: Starter".
