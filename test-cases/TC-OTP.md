# OTP Login — test cases

Module: `/ui-testing/otp-login/` · Automated in `tests/01_ui-testing/02-forms/03-otp-login.spec.ts`
Source of expected values: QA Practice `OtpLoginWidget` (`forms.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/otp-login.data.ts`.

> **Safety.** The OTP is a fixed demo code (`123456`) shown on the page. The widget makes no request, sends no e-mail and writes no storage. The Production Guard reports confirm it.

> **Digit boxes.** The page object uses the `OtpInput` component with the test-id prefix (`otp-login-digit-`).

> **Not asserted (see `docs/observations/OBS-10-otp-and-text-file.md`).** The code is not bound to the username; a refused resend keeps the old code; a formatted code ("123 456") is cut by `maxLength=6` when pasted.

## TC-OTP-002 — A user can sign in with the correct code
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/otp-login/` is open; fresh browser context.

**Acceptance criteria**
- The correct code signs the user in.

**Steps**
1. Enter `qa-runner` and click "Fetch OTP".
2. Type `123456` and click "Verify OTP".

**Expected result**
- After 1: "Demo OTP sent. Use 123456 for this lab."
- After 2: `data-state="success"`; "OTP verified. Login successful."

## TC-OTP-006 — A user cannot sign in with a wrong code
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/otp-login/` is open; fresh browser context.

**Acceptance criteria**
- A wrong code does not sign the user in.

**Steps**
1. Enter `qa-runner` and click "Fetch OTP".
2. Type `654321` and click "Verify OTP".

**Expected result**
- `data-state="error"`; "Invalid OTP. Try 123456 for this lab."

## TC-OTP-007 — A user can paste the code
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** `/ui-testing/otp-login/` is open; fresh browser context.

**Acceptance criteria**
- A code pasted into the first box fills all six boxes.

**Steps**
1. Enter `qa-runner` and click "Fetch OTP".
2. Paste `123456` into box 1.
3. Click "Verify OTP".

**Expected result**
- After 2: the boxes show 1 2 3 4 5 6.
- After 3: "OTP verified. Login successful."
