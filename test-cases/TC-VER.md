# Validation Errors — test cases

Module: `/ui-testing/form-validation-errors/` · Automated in `tests/01_ui-testing/02-forms/10-form-validation-errors.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`ValidationErrorsLab`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/form-validation-errors.data.ts` (synthetic, `.test` mail domain).

> **Scope.** Nine buttons, each showing one canned negative result; no fields and no timers.

## TC-VER-002 — Every button shows its own error
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-validation-errors/` is open; fresh browser context.

**Acceptance criteria**
- Each of the nine buttons shows its own error, and a new error replaces the old one.

**Steps**
1. Click the nine buttons one by one.

**Expected result**
- After every click: `data-state="error"`; the message and the only error are the text of this button (for example "Expired card cannot be used.").
