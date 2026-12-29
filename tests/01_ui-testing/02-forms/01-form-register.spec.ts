// https://qapractice.hakdogan.com/ui-testing/form-register/

import { test, expect, tc } from '../../../fixtures';
import { EMPTY_FORM_ERRORS, REGISTER_ERRORS, VALID_REGISTRATION, issuesMessage, successMessage } from '../../../data/01_ui-testing/02-forms/form-register.data';
import { logVerified } from '../../../utils/log';

// Open the Register Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ formRegisterPage }) => {
  await formRegisterPage.goto();
});

// Positive: a user can register with correct data
test('user can register', { tag: '@smoke', annotation: tc('TC-FRM-001') }, async ({ formRegisterPage }) => {
  // Fill every field with correct data, then click "Create account"
  await formRegisterPage.fillForm(VALID_REGISTRATION);
  await formRegisterPage.submit();

  // Check the success message
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(formRegisterPage.form.message).toHaveText(successMessage(VALID_REGISTRATION.username));
  await expect(formRegisterPage.form.errors).toHaveCount(0);
  await logVerified('message', formRegisterPage.form.message);
});

// Negative: a user cannot register with two different passwords
test('user cannot register with two different passwords', { tag: '@negative', annotation: tc('TC-FRM-005') }, async ({ formRegisterPage }) => {
  // Fill the form, but type another password in "Confirm Password"
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, confirmPassword: 'Passw0rd?' });
  await formRegisterPage.submit();

  // Check that this is the only error
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.passwordMatch]);
  await logVerified('error', formRegisterPage.form.errors);
});

// Negative: an empty form shows every error
test('empty form shows every error', { tag: '@negative', annotation: tc('TC-FRM-003') }, async ({ formRegisterPage }) => {
  // Click "Create account" without filling the form
  await formRegisterPage.submit();

  // Check the ten errors and their order
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.message).toHaveText(issuesMessage(EMPTY_FORM_ERRORS.length));
  await expect(formRegisterPage.form.errors).toHaveText([...EMPTY_FORM_ERRORS]);
  await logVerified('message', formRegisterPage.form.message);
});
