// https://qapractice.hakdogan.com/ui-testing/form-register/

import { test, expect, tc } from '../../../fixtures';
import {
  EMPTY_FORM_ERRORS,
  INVALID_EMAILS,
  REGISTER_ERRORS,
  REGISTER_LABELS,
  REGISTER_SUBMIT_DELAY_MS,
  VALID_REGISTRATION,
  issuesMessage,
  successMessage,
} from '../../../data/01_ui-testing/02-forms/form-register.data';
import { logVerified } from '../../../utils/log';

// Open the Register Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ formRegisterPage }) => {
  await formRegisterPage.goto();
});

// Positive: a user can register with correct data
test('a complete, valid registration succeeds', { tag: '@smoke', annotation: tc('TC-FRM-001') }, async ({ formRegisterPage }) => {
  // Check that nothing is sent yet
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'idle');
  await expect(formRegisterPage.form.message).toHaveText(REGISTER_LABELS.idleMessage);

  // Fill every field with valid synthetic data and submit
  await formRegisterPage.fillForm(VALID_REGISTRATION);
  await formRegisterPage.submit();

  // Check the success message
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(formRegisterPage.form.result).toHaveAttribute('role', 'status');
  await expect(formRegisterPage.form.message).toHaveText(successMessage(VALID_REGISTRATION.username));
  await expect(formRegisterPage.form.errors).toHaveCount(0);
  await logVerified('message', formRegisterPage.form.message);
});

// Positive: the button is off while the page checks the data
test('while validating, the submit button is disabled and says "Validating..."', { tag: '@functional', annotation: tc('TC-FRM-002') }, async ({ formRegisterPage }) => {
  // Fill the form with correct data
  await formRegisterPage.fillForm(VALID_REGISTRATION);

  // Click "Create account" without advancing the clock
  await formRegisterPage.form.submit.click();

  // Check that the button is off and there is no result yet
  await expect(formRegisterPage.form.submit).toBeDisabled();
  await expect(formRegisterPage.form.submit).toHaveText(REGISTER_LABELS.loading);
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'idle');

  // Move the clock to just before the result
  await formRegisterPage.advance(REGISTER_SUBMIT_DELAY_MS - 1);

  // Check that the page is still working
  await expect(formRegisterPage.form.submit).toBeDisabled();
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'idle');

  // Move the clock a little more
  await formRegisterPage.advance(1);

  // Check that the button is on again and the form was sent
  await expect(formRegisterPage.form.submit).toBeEnabled();
  await expect(formRegisterPage.form.submit).toHaveText(REGISTER_LABELS.submit);
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');
  await logVerified('message', formRegisterPage.form.message);
});

// Negative: an empty form shows every error
test('an empty form reports all ten issues in order', { tag: '@negative', annotation: tc('TC-FRM-003') }, async ({ formRegisterPage }) => {
  // Submit the untouched form
  await formRegisterPage.submit();

  // Check the ten errors and their order
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.message).toHaveText(issuesMessage(EMPTY_FORM_ERRORS.length));
  await expect(formRegisterPage.form.errors).toHaveText([...EMPTY_FORM_ERRORS]);
  await logVerified('message', formRegisterPage.form.message);
});

// The row number keeps every title different
for (const [row, email] of INVALID_EMAILS.entries()) {
  // Negative: a user cannot register with a wrong email
  test(`invalid email #${row + 1} "${email}" is the only issue`, { tag: '@negative', annotation: tc('TC-FRM-004') }, async ({ formRegisterPage }) => {
    // Fill the form with a wrong email and submit
    await formRegisterPage.fillForm({ ...VALID_REGISTRATION, email });
    await formRegisterPage.submit();

    // Check that the email is the only error
    await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
    await expect(formRegisterPage.form.message).toHaveText(issuesMessage(1));
    await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.emailFormat]);
    await logVerified('message', formRegisterPage.form.message);
  });
}

// Negative: a user cannot register with two different passwords
test('different passwords are rejected with "Passwords must match."', { tag: '@negative', annotation: tc('TC-FRM-005') }, async ({ formRegisterPage }) => {
  // Valid data, confirmation differs by one character
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, confirmPassword: 'Passw0rd?' });
  await formRegisterPage.submit();

  // Check the error
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.passwordMatch]);
  await logVerified('error', formRegisterPage.form.errors);
});

// Negative: a user cannot register without accepting the terms
test('registration without accepting the terms is rejected', { tag: '@negative', annotation: tc('TC-FRM-006') }, async ({ formRegisterPage }) => {
  // Valid data, terms not accepted
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, terms: false });
  await formRegisterPage.submit();

  // Check the error
  await expect(formRegisterPage.field('terms')).not.toBeChecked();
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.terms]);
  await logVerified('error', formRegisterPage.form.errors);
});

// Negative: a user cannot register without a country
test('registration without a country is rejected', { tag: '@negative', annotation: tc('TC-FRM-007') }, async ({ formRegisterPage }) => {
  // Valid data, country left at "Select country"
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, country: '' });
  await formRegisterPage.submit();

  // Check the error
  await expect(formRegisterPage.field('country')).toHaveValue('');
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.country]);
  await logVerified('error', formRegisterPage.form.errors);
});

// Edge case: a password needs at least 8 characters
test('a 7-character password is rejected and 8 characters are accepted', { tag: '@edge', annotation: tc('TC-FRM-008') }, async ({ formRegisterPage }) => {
  // Password and confirmation of 7 characters
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, password: 'Passw0r', confirmPassword: 'Passw0r' });
  await formRegisterPage.submit();

  // Check the error
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.passwordLength]);

  // Password and confirmation of exactly 8 characters
  await formRegisterPage.fillForm({ password: 'Passw0rd', confirmPassword: 'Passw0rd' });
  await formRegisterPage.submit();

  // Check that the form was sent
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(formRegisterPage.form.errors).toHaveCount(0);
  await logVerified('message', formRegisterPage.form.message);
});

// Edge case: spaces do not count as text
test('whitespace-only required fields count as empty', { tag: '@edge', annotation: tc('TC-FRM-009') }, async ({ formRegisterPage }) => {
  // Names and username contain only spaces
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, firstName: '   ', lastName: ' ', username: '\t ' });
  await formRegisterPage.submit();

  // Check the three errors
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.firstName, REGISTER_ERRORS.lastName, REGISTER_ERRORS.username]);

  // Restore the names; the email contains only spaces
  await formRegisterPage.fillForm({ firstName: VALID_REGISTRATION.firstName, lastName: VALID_REGISTRATION.lastName, username: VALID_REGISTRATION.username, email: '   ' });
  await formRegisterPage.submit();

  // Check the two email errors
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.email, REGISTER_ERRORS.emailFormat]);
  await logVerified('first error', formRegisterPage.form.errors.first());
});

// Edge case: spaces in the password
test('password rules: length uses the trimmed value, matching uses the raw value', { tag: '@edge', annotation: tc('TC-FRM-010') }, async ({ formRegisterPage }) => {
  // Confirmation has one extra trailing space
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, confirmPassword: `${VALID_REGISTRATION.password} ` });
  await formRegisterPage.submit();

  // Check that the two passwords are different
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.passwordMatch]);

  // 8 raw characters but only 1 without spaces, typed identically twice
  await formRegisterPage.fillForm({ password: '       x', confirmPassword: '       x' });
  await formRegisterPage.submit();

  // Check that the password is too short, because spaces do not count
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.passwordLength]);
  await logVerified('error', formRegisterPage.form.errors);
});

// Positive: a user can fix the errors and send the form again
test('fixing the errors clears them and the next submit succeeds', { tag: '@functional', annotation: tc('TC-FRM-011') }, async ({ formRegisterPage }) => {
  // Submit the empty form
  await formRegisterPage.submit();

  // Check that there are ten errors
  await expect(formRegisterPage.form.errors).toHaveCount(EMPTY_FORM_ERRORS.length);

  // Fix everything except the email format
  await formRegisterPage.fillForm({ ...VALID_REGISTRATION, email: 'qa.runner@example' });
  await formRegisterPage.submit();

  // Check that only the email error is left
  await expect(formRegisterPage.form.message).toHaveText(issuesMessage(1));
  await expect(formRegisterPage.form.errors).toHaveText([REGISTER_ERRORS.emailFormat]);

  // Fix the email
  await formRegisterPage.fillForm({ email: VALID_REGISTRATION.email });
  await formRegisterPage.submit();

  // Check the success message
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(formRegisterPage.form.message).toHaveText(successMessage(VALID_REGISTRATION.username));
  await expect(formRegisterPage.form.errors).toHaveCount(0);
  await logVerified('message', formRegisterPage.form.message);
});

// Positive: Reset and a page reload clear the form
test('Reset and reload return the form to a clean, reusable state', { tag: '@functional', annotation: tc('TC-FRM-012') }, async ({ formRegisterPage }) => {
  const second = { ...VALID_REGISTRATION, username: 'qa_runner_02' };

  // Register once
  await formRegisterPage.fillForm(VALID_REGISTRATION);
  await formRegisterPage.submit();

  // Check that the form was sent
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'success');

  // Press "Reset"
  await formRegisterPage.form.reset.click();

  // Check that every field is empty and the result is gone
  for (const name of ['firstName', 'lastName', 'username', 'email', 'password', 'confirmPassword', 'country'] as const) {
    await expect(formRegisterPage.field(name), `${name} is empty after Reset`).toHaveValue('');
  }

  await expect(formRegisterPage.field('terms')).not.toBeChecked();
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'idle');
  await expect(formRegisterPage.form.message).toHaveText(REGISTER_LABELS.idleMessage);
  await expect(formRegisterPage.form.errors).toHaveCount(0);

  // Register again with another username
  await formRegisterPage.fillForm(second);
  await formRegisterPage.submit();

  // Check the success message with the new username
  await expect(formRegisterPage.form.message).toHaveText(successMessage(second.username));

  // Reload the page
  await formRegisterPage.reload();

  // Check that the form is empty again
  await expect(formRegisterPage.field('username')).toHaveValue('');
  await expect(formRegisterPage.form.result).toHaveAttribute('data-state', 'idle');
  await logVerified('message', formRegisterPage.form.message);
});
