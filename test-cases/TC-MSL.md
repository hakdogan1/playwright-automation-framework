# Multi Select — test cases

Module: `/ui-testing/multi-select/` · Automated in `tests/01_ui-testing/01-inputs-selection/04-multi-select.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/01-inputs-selection/multi-select.data.ts`).

## TC-MSL-002 — User can pick more than one skill
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/multi-select/` is open; fresh browser context.

**Acceptance criteria**
- Each picked skill becomes a chip, in the order picked.

**Steps**
1. Pick Playwright, then k6.

**Expected result**
- Chips: Playwright, k6; the empty state is hidden.

## TC-MSL-004 — After the only skill is removed, nothing is picked
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/ui-testing/multi-select/` is open; fresh browser context.

**Acceptance criteria**
- The × button removes its chip; with no chips the empty state is shown.

**Steps**
1. Pick Selenium.
2. Press "Remove selenium".

**Expected result**
- No chips; "No skills picked yet." is visible.
