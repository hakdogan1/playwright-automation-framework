# Multi-Step Form — test cases

Module: `/ui-testing/form-multi-step/` · Automated in `tests/01_ui-testing/02-forms/09-form-multi-step.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`MultiStepFormLab`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/form-multi-step.data.ts` (synthetic, `.test` mail domain).

> **Scope.** Client-only wizard without timers: Personal Info → Address → Preferences → Review → Submit. Only steps 1 and 2 validate.

> **Not asserted (OBS-09).** The error count reads "2 validation issue found." (singular), and the error state stays after the fields are fixed until Next is pressed again; the cases assert the error list instead.

## TC-MSF-001 — A user can complete all five steps
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-multi-step/` is open; fresh browser context.

**Acceptance criteria**
- A user can go through every step and send the form.

**Steps**
1. Enter the name and email, click "Next".
2. Enter the address, click "Next".
3. Choose Turkish, click "Next".
4. Check the review, click "Next".
5. Click "Submit".

**Expected result**
- Review: "Test · qa.wizard@example.test · Teststrasse 1, Berlin".
- Last step: "Step 5 of 5: Submit".
- `data-state="success"`; "Multi-step form submitted successfully."

## TC-MSF-002 — A user cannot leave step 1 when it is empty
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-multi-step/` is open; fresh browser context.

**Acceptance criteria**
- Step 1 needs a name and an email.

**Steps**
1. Click "Next" on the empty step 1.

**Expected result**
- `data-state="error"`; "First Name is required.", "Email must be valid."; still "Step 1 of 5: Personal Info".

## TC-MSF-004 — Back keeps what the user typed
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/form-multi-step/` is open; fresh browser context.

**Acceptance criteria**
- A user does not lose data with "Back".

**Steps**
1. Enter the name and email, click "Next".
2. Click "Back".

**Expected result**
- "Step 1 of 5: Personal Info"; the name and email are still there.
