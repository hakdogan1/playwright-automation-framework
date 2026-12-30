# Login Form — test cases

Module: `/ui-testing/form-login/` · Automated in `tests/01_ui-testing/02-forms/02-form-login.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-login` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-login.data.ts` (expected messages); the login is `LOGIN_EMAIL` and `LOGIN_PASSWORD` in `.env.example`.

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **Demo password.** Success needs the lab's published demo password `Password123!` (`LOGIN_PASSWORD` in `.env.example`); the form accepts any valid address, the tests use the public demo account of the site.

> **Not automated (see `docs/observations/OBS-09-form-lab.md`).** The "locked account" trigger address is on a non-reserved domain; copying it would fail the privacy gate (it needs a reviewed privacy exception). Reset while validating lets the pending result appear on the cleared form.

## TC-LGN-001 — A user can sign in
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-login/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A correct email and password sign the user in.

**Steps**
1. Enter `testaccount@mail.hakdogan.com` and the demo password.
2. Click "Sign in".

**Expected result**
- `data-state="success"`; "Login success for testaccount@mail.hakdogan.com."; no errors.

## TC-LGN-003 — A user cannot sign in with a wrong password
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-login/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A wrong password does not sign the user in.

**Steps**
1. Enter a correct email and the password `WrongPass1!`.
2. Click "Sign in".

**Expected result**
- `data-state="error"`; the only error is "Invalid password."
