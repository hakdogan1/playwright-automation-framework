# Contact Form — test cases

Module: `/ui-testing/form-contact/` · Automated in `tests/01_ui-testing/02-forms/04-form-contact.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-contact` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-contact.data.ts` (synthetic, `.test` mail domain).

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **Not asserted (OBS-09).** Reset keeps the chosen file in the file input while the UI forgets it.

## TC-CNT-001 — A user can send a message
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-contact/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A complete form is sent.

**Steps**
1. Fill name, email, subject and message.
2. Click "Send message".

**Expected result**
- `data-state="success"`; "Contact request sent."; no errors.

## TC-CNT-005 — A user cannot send a message with a wrong email
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-contact/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- The email format is checked.

**Steps**
1. Fill the form with the email `qa contact@example.test`.
2. Click "Send message".

**Expected result**
- `data-state="error"`; the only error is "Email must be valid."
