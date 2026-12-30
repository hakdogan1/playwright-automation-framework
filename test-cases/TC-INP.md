# Inputs — test cases

Module: `/ui-testing/inputs/` · Automated in `tests/01_ui-testing/01-inputs-selection/01-inputs.spec.ts`
Test data: the public demo login (`LOGIN_EMAIL` and `LOGIN_PASSWORD` in `.env.example`) and `data/01_ui-testing/01-inputs-selection/inputs.data.ts`.

## TC-INP-003 — A user cannot sign in with a wrong email
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/inputs/` is open; fresh browser context.

**Acceptance criteria**
- A wrong email stops the sign in.

**Steps**
1. Open the home page and click "UI Testing", then "Inputs".
2. Enter an email without "@" and a correct password.
3. Click "Sign in".

**Expected result**
- "Please enter a valid email address." shows under the email field.
- The message is "Please enter a valid email address before submitting."

## TC-INP-008 — A user opens Inputs from the home page and signs in
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** The home page is open.

**Acceptance criteria**
- A user can go to the page and sign in, and the message shows the right email.

**Steps**
1. Click "UI Testing", then "Inputs".
2. Enter `testaccount@mail.hakdogan.com` and `Password123!`.
3. Press "Sign in".

**Expected result**
- The message is "Login successful — welcome, testaccount@mail.hakdogan.com".

## TC-INP-009 — A user cannot sign in with a weak password
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The home page is open.

**Acceptance criteria**
- A password that breaks the rules does not sign the user in.

**Steps**
1. Click "UI Testing", then "Inputs".
2. Enter `testaccount@mail.hakdogan.com` and `123`.
3. Press "Sign in".

**Expected result**
- The message is "Password does not meet all requirements yet."
