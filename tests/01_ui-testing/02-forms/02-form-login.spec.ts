// https://qapractice.hakdogan.com/ui-testing/form-login/

import { test, expect, tc } from '../../../fixtures';
import {
  ERROR_TOAST,
  IDLE_MESSAGE,
  VALIDATING_LABEL,
  issuesMessage,
  successToast,
} from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { LOGIN, LOGIN_MESSAGES, VALID_LOGIN } from '../../../data/01_ui-testing/02-forms/form-login.data';
import { logVerified } from '../../../utils/log';

// Open the Login Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ loginFormPage }) => {
  await loginFormPage.goto();
});

// Positive: a user can sign in with a correct email and password
test('valid credentials sign in and show the success toast', { tag: '@smoke', annotation: tc('TC-LGN-001') }, async ({ loginFormPage }) => {
  // Check that nothing is sent yet
  await expect(loginFormPage.form.message).toHaveText(IDLE_MESSAGE);
  await expect(loginFormPage.form.submit).toHaveText(LOGIN.submitLabel);

  // Enter a valid email and the demo password, then sign in
  await loginFormPage.fillForm(VALID_LOGIN);
  await loginFormPage.submit();

  // Check the success message
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(loginFormPage.form.message).toHaveText(LOGIN_MESSAGES.success(VALID_LOGIN.email));
  await expect(loginFormPage.toast).toHaveText(successToast(LOGIN_MESSAGES.success(VALID_LOGIN.email)));
  await expect(loginFormPage.form.errors).toHaveCount(0);
  await logVerified('message', loginFormPage.form.message);
});

// Positive: the message says that "Remember me" is on
test('"Remember me" is reflected in the success message', { tag: '@functional', annotation: tc('TC-LGN-002') }, async ({ loginFormPage }) => {
  // Sign in with "Remember me"
  await loginFormPage.fillForm({ ...VALID_LOGIN, rememberMe: true });
  await loginFormPage.submit();

  // Check the message
  await expect(loginFormPage.form.message).toHaveText(LOGIN_MESSAGES.success(VALID_LOGIN.email, true));
  await logVerified('message', loginFormPage.form.message);
});

// Negative: a user cannot sign in with a wrong password
test('a wrong password is the only issue', { tag: '@negative', annotation: tc('TC-LGN-003') }, async ({ loginFormPage }) => {
  // Sign in with a wrong password
  await loginFormPage.fillForm({ ...VALID_LOGIN, password: 'WrongPass1!' });
  await loginFormPage.submit();

  // Check that the password is the only error
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(loginFormPage.form.errors).toHaveText([LOGIN_MESSAGES.invalidPassword]);
  await expect(loginFormPage.form.message).toHaveText(issuesMessage(1));
  await expect(loginFormPage.toast).toHaveText(ERROR_TOAST);
  await logVerified('error', loginFormPage.form.errors);
});

// Negative: an empty form shows every error
test('an empty submit reports the required fields and the email format', { tag: '@negative', annotation: tc('TC-LGN-004') }, async ({ loginFormPage }) => {
  // Submit the empty form
  await loginFormPage.submit();

  // Check the errors
  await expect(loginFormPage.form.errors).toHaveText([...LOGIN_MESSAGES.emptyErrors]);
  await expect(loginFormPage.form.message).toHaveText(issuesMessage(LOGIN_MESSAGES.emptyErrors.length));
  await logVerified('message', loginFormPage.form.message);
});

// Negative: a user cannot sign in with a wrong email
test('an invalid email with the right password is rejected', { tag: '@negative', annotation: tc('TC-LGN-005') }, async ({ loginFormPage }) => {
  // Sign in with an email that has no @
  await loginFormPage.fillForm({ ...VALID_LOGIN, email: 'qa.login.example.test' });
  await loginFormPage.submit();

  // Check the error
  await expect(loginFormPage.form.errors).toHaveText([LOGIN_MESSAGES.invalidEmail]);
  await logVerified('error', loginFormPage.form.errors);
});

// Edge case: spaces before and after the email do not matter
test('surrounding spaces in the email are trimmed', { tag: '@edge', annotation: tc('TC-LGN-006') }, async ({ loginFormPage }) => {
  // Sign in with spaces around the email
  await loginFormPage.fillForm({ ...VALID_LOGIN, email: `  ${VALID_LOGIN.email}  ` });
  await loginFormPage.submit();

  // Check the success message
  await expect(loginFormPage.form.message).toHaveText(LOGIN_MESSAGES.success(VALID_LOGIN.email));
  await logVerified('message', loginFormPage.form.message);
});

// Positive: the button is off while the page checks the data, and Reset clears the form
test('while validating the button is disabled; Reset afterwards clears the form', { tag: '@functional', annotation: tc('TC-LGN-007') }, async ({ loginFormPage }) => {
  // Click "Sign in" with a wrong password
  await loginFormPage.fillForm({ ...VALID_LOGIN, password: 'WrongPass1!', rememberMe: true });
  await loginFormPage.form.submit.click();

  // Check that the button is off
  await expect(loginFormPage.form.submit).toBeDisabled();
  await expect(loginFormPage.form.submit).toHaveText(VALIDATING_LABEL);

  // Wait until the result shows
  await loginFormPage.advance(360);
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'error');

  // Press Reset
  await loginFormPage.form.reset.click();

  // Check that the form is empty and the result is gone
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'idle');
  await expect(loginFormPage.form.message).toHaveText(IDLE_MESSAGE);
  await expect(loginFormPage.form.errors).toHaveCount(0);
  await expect(loginFormPage.field('email')).toHaveValue('');
  await expect(loginFormPage.field('password')).toHaveValue('');
  await expect(loginFormPage.field('rememberMe')).not.toBeChecked();
  await logVerified('message', loginFormPage.form.message);
});
