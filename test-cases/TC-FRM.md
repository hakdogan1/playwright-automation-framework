# Form Register — test cases

Module: `/ui-testing/form-register/` · Automated in `tests/01_ui-testing/02-forms/01-form-register.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` at revision 3d14d23 (the production build per `/release-info.json`; identical in the local build d856264). Data: `data/01_ui-testing/02-forms/form-register.data.ts` (synthetic, `.test` mail domain).

> **Scope and safety.** The register form is a client-only lab: `form-lab.tsx` contains no network or storage calls, so no account is created and nothing is written. The Production Guard reports of every run confirm this (no write, no Supabase call).

> **Clock.** `FormRegisterPage.goto()` installs Playwright's fake clock and then **pauses** it; `submit()` advances exactly 360 ms. Pausing matters: after `install()` alone the fake clock kept following real time (+508…511 ms per 500 real ms in Chromium, Firefox and WebKit). The result panel has no exit animation, so the Notifications clock limitation (TC-NTF) does not apply here.

## TC-FRM-001 — A user can register
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-register/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- Correct data creates a success message.

**Steps**
1. Fill every field with correct data.
2. Click "Create account".

**Expected result**
- `data-state="success"`; "Registration success for qa_runner_01."; no errors.

## TC-FRM-003 — An empty form shows every error
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-register/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- Every rule shows its error, in the order of the form.

**Steps**
1. Click "Create account" without filling the form.

**Expected result**
- `data-state="error"`; "10 validation issues found."
- Seven "… is required." messages (First Name, Last Name, Username, Email, Password, Confirm Password, Country), then "Email must be a valid email address.", "Password must be at least 8 characters.", "Terms checkbox is required."
- There is no "Passwords must match.", because two empty passwords are equal.

## TC-FRM-005 — A user cannot register with two different passwords
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-register/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- Both passwords must be the same.

**Steps**
1. Fill the form, but type `Passw0rd?` in "Confirm Password".
2. Click "Create account".

**Expected result**
- `data-state="error"`; the only error is "Passwords must match."
