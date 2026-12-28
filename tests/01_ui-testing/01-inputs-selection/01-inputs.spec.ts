// https://qapractice.hakdogan.com/ui-testing/inputs/

import { test, expect, tc } from '../../../fixtures';
import { INVALID_EMAILS, PASSWORD_AT_MIN_LENGTH, PASSWORD_SINGLE_RULE_FAILURES, VALID_CREDENTIALS } from '../../../data/01_ui-testing/01-inputs-selection/inputs.data';
import { logVerified } from '../../../utils/log';

const { email, password } = VALID_CREDENTIALS;
const ALL_RULES_IDLE = { length: 'idle', number: 'idle', upper: 'idle', lower: 'idle', special: 'idle' };
const ALL_RULES_OK = { length: 'ok', number: 'ok', upper: 'ok', lower: 'ok', special: 'ok' };

// Open the Inputs page before each test
test.beforeEach(async ({ inputsPage }) => {
  await inputsPage.goto();
});

// Positive: a new form is empty and shows no error
test('the form renders empty and waits for input', { tag: '@smoke', annotation: tc('TC-INP-001') }, async ({ inputsPage }) => {
  // Check that both fields are empty and the password is hidden
  await expect(inputsPage.email).toBeEmpty();
  await expect(inputsPage.password).toBeEmpty();
  await expect(inputsPage.password).toHaveAttribute('type', 'password');

  // Check that no password rule is marked yet
  expect(await inputsPage.passwordRules.states()).toEqual(ALL_RULES_IDLE);

  // Check the message
  await expect(inputsPage.result).toHaveAttribute('data-state', 'idle');
  await expect(inputsPage.result).toHaveText('Awaiting submission…');
  await logVerified('message', inputsPage.result);
});

// Positive: a user with a correct email and password can sign in
test('valid email and password sign in', { tag: ['@smoke', '@functional'], annotation: tc('TC-INP-002') }, async ({ inputsPage }) => {
  // Enter a correct email and password, then click "Sign in"
  await inputsPage.submit({ email, password });

  // Check the success message
  await expect(inputsPage.emailError).toBeHidden();
  await expect(inputsPage.result).toHaveAttribute('data-state', 'success');
  await expect(inputsPage.result).toContainText(`Login successful — welcome, ${email}.`);
  await logVerified('message', inputsPage.result);
});

// Negative: a user cannot sign in with a wrong email
for (const { label, value } of INVALID_EMAILS) {
  test(`invalid email is rejected: ${label}`, { tag: '@negative', annotation: tc('TC-INP-003') }, async ({ inputsPage }) => {
    // Enter a wrong email and a correct password, then click "Sign in"
    await inputsPage.submit({ email: value, password });

    // Check the error under the email field
    await expect(inputsPage.email).toHaveAttribute('aria-invalid', 'true');
    await expect(inputsPage.emailError).toBeVisible();
    await expect(inputsPage.emailError).toContainText('Please enter a valid email address.');

    // Check the error message of the form
    await expect(inputsPage.result).toHaveAttribute('data-state', 'error');
    await expect(inputsPage.result).toHaveText('Please enter a valid email address before submitting.');
    await logVerified('message', inputsPage.result);
  });
}

// Negative: a user cannot sign in with empty fields
test('submitting an empty form reports both fields', { tag: '@negative', annotation: tc('TC-INP-004') }, async ({ inputsPage }) => {
  // Click "Sign in" with empty fields
  await inputsPage.signIn.click();

  // Check that the message names both fields
  await expect(inputsPage.emailError).toBeVisible();
  await expect(inputsPage.result).toHaveAttribute('data-state', 'error');
  await expect(inputsPage.result).toHaveText('Please correct the email address and password before submitting.');
  await logVerified('message', inputsPage.result);
});

// Edge case: a password needs at least 8 characters
test('password length boundary: 8 characters pass, 7 fail', { tag: '@edge', annotation: tc('TC-INP-005') }, async ({ inputsPage }) => {
  const lengthRule = inputsPage.passwordRules.rule('length');

  // Type 7 characters: too short
  await inputsPage.password.fill(PASSWORD_AT_MIN_LENGTH.slice(0, 7));
  await expect(lengthRule).toHaveAttribute('data-state', 'fail');

  // Type 8 characters: long enough
  await inputsPage.password.fill(PASSWORD_AT_MIN_LENGTH);
  await expect(lengthRule).toHaveAttribute('data-state', 'ok');
  expect(await inputsPage.passwordRules.states()).toEqual(ALL_RULES_OK);
  await logVerified('rule', lengthRule);
});

// Negative: a user cannot sign in when the password breaks one rule
for (const { rule, value } of PASSWORD_SINGLE_RULE_FAILURES) {
  test(`password missing "${rule}" blocks sign in`, { tag: '@negative', annotation: tc('TC-INP-006') }, async ({ inputsPage }) => {
    // Enter a password that breaks only one rule, then click "Sign in"
    await inputsPage.submit({ email, password: value });

    // Check that only this rule fails
    await expect(inputsPage.passwordRules.rule(rule)).toHaveAttribute('data-state', 'fail');
    expect(await inputsPage.passwordRules.states()).toEqual({ ...ALL_RULES_OK, [rule]: 'fail' });

    // Check the message
    await expect(inputsPage.emailError).toBeHidden();
    await expect(inputsPage.result).toHaveText('Password does not meet all requirements yet.');
    await logVerified('message', inputsPage.result);
  });
}

// Edge case: spaces around the email do not stop the sign in
test('surrounding spaces in the email are trimmed', { tag: '@edge', annotation: tc('TC-INP-007') }, async ({ inputsPage }) => {
  // Enter the email with spaces around it, then click "Sign in"
  await inputsPage.submit({ email: `  ${email}  `, password });

  // Check that the message shows the email without the spaces
  await expect(inputsPage.result).toHaveAttribute('data-state', 'success');
  await expect(inputsPage.result).toContainText(`Login successful — welcome, ${email}.`);
  await logVerified('message', inputsPage.result);
});
