// https://qapractice.hakdogan.com/ui-testing/inputs/

import { test, expect, tc } from '../../../fixtures';
import { WEAK_PASSWORD, WRONG_EMAIL } from '../../../data/01_ui-testing/01-inputs-selection/inputs.data';
import { LOGIN_USER } from '../../../utils/credentials';
import { logVerified } from '../../../utils/log';

// Positive: a user with a correct email and password can sign in
test('user can sign in', { tag: '@smoke', annotation: tc('TC-INP-008') }, async ({ inputsPage }) => {
  // Open the home page, then click "UI Testing" and "Inputs"
  await inputsPage.openFromHomePage();

  // Enter a correct email and password, then click "Sign in"
  await inputsPage.email.fill(LOGIN_USER.email);
  await inputsPage.password.fill(LOGIN_USER.password);
  await inputsPage.signIn.click();

  // Check that the success message shows the same email
  await expect(inputsPage.result).toContainText(`Login successful — welcome, ${LOGIN_USER.email}`);

  // Write the message from the page to the console
  await logVerified('message', inputsPage.result);
});

// Negative: a user cannot sign in with a weak password
test('user cannot sign in with a weak password', { tag: '@negative', annotation: tc('TC-INP-009') }, async ({ inputsPage }) => {
  // Open the home page, then click "UI Testing" and "Inputs"
  await inputsPage.openFromHomePage();

  // Enter a correct email and a password that is too weak, then click "Sign in"
  await inputsPage.email.fill(LOGIN_USER.email);
  await inputsPage.password.fill(WEAK_PASSWORD);
  await inputsPage.signIn.click();

  // Check that the page shows the password error
  await expect(inputsPage.result).toHaveText('Password does not meet all requirements yet.');

  // Write the message from the page to the console
  await logVerified('message', inputsPage.result);
});

// Negative: a user cannot sign in with a wrong email
test('user cannot sign in with a wrong email', { tag: '@negative', annotation: tc('TC-INP-003') }, async ({ inputsPage }) => {
  // Open the home page, then click "UI Testing" and "Inputs"
  await inputsPage.openFromHomePage();

  // Enter an email without "@" and a correct password, then click "Sign in"
  await inputsPage.email.fill(WRONG_EMAIL);
  await inputsPage.password.fill(LOGIN_USER.password);
  await inputsPage.signIn.click();

  // Check that the page shows the email error
  await expect(inputsPage.emailError).toContainText('Please enter a valid email address.');
  await expect(inputsPage.result).toHaveText('Please enter a valid email address before submitting.');

  // Write the message from the page to the console
  await logVerified('message', inputsPage.result);
});
