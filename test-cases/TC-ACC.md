# Accordions — test cases

Module: `/ui-testing/accordions/` · Automated in `tests/01_ui-testing/07-tabs-frames/02-accordions.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/07-tabs-frames/accordions.data.ts`).

## TC-ACC-002 — A user can open a section, and the other section closes
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/accordions/` is open; fresh browser context.

**Acceptance criteria**
- Only one section is open.

**Steps**
1. Click "Privacy".

**Expected result**
- "Privacy" is open, with its text; "Account" is closed.

## TC-ACC-003 — A click on the open section closes it
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/accordions/` is open; fresh browser context.

**Acceptance criteria**
- A second click closes the section.

**Steps**
1. Click "Account" (it is already open).

**Expected result**
- "Account" is closed and its text is gone.
