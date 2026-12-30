// https://qapractice.hakdogan.com/ui-testing/form-login/

import { test, expect, tc } from '../../../fixtures';
import { LOGIN_MESSAGES, WRONG_PASSWORD } from '../../../data/01_ui-testing/02-forms/form-login.data';
import { LOGIN_USER } from '../../../utils/credentials';
import { logVerified } from '../../../utils/log';

// Open the Login Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ loginFormPage }) => {
  await loginFormPage.goto();
});

// Positive: a user can sign in with a correct email and password
test('user can sign in', { tag: '@smoke', annotation: tc('TC-LGN-001') }, async ({ loginFormPage }) => {
  // Enter a correct email and password, then click "Sign in"
  await loginFormPage.fillForm(LOGIN_USER);
  await loginFormPage.submit();

  // Check the success message
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(loginFormPage.form.message).toHaveText(LOGIN_MESSAGES.success(LOGIN_USER.email));
  await expect(loginFormPage.form.errors).toHaveCount(0);
  await logVerified('message', loginFormPage.form.message);
});

// Negative: a user cannot sign in with a wrong password
test('user cannot sign in with a wrong password', { tag: '@negative', annotation: tc('TC-LGN-003') }, async ({ loginFormPage }) => {
  // Enter a correct email and a wrong password, then click "Sign in"
  await loginFormPage.fillForm({ ...LOGIN_USER, password: WRONG_PASSWORD });
  await loginFormPage.submit();

  // Check that this is the only error
  await expect(loginFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(loginFormPage.form.errors).toHaveText([LOGIN_MESSAGES.invalidPassword]);
  await logVerified('error', loginFormPage.form.errors);
});
