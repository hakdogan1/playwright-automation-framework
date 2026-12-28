import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../support/log';

test('user can sign in', { tag: '@smoke', annotation: tc('TC-INP-008') }, async ({ inputsPage }) => {
  await inputsPage.openFromHomePage();

  await inputsPage.email.fill('demo@hakdogan.com');
  await inputsPage.password.fill('Password123!');
  await inputsPage.signIn.click();

  await expect(inputsPage.result).toContainText('Login successful — welcome, demo@hakdogan.com');
  await logVerified('message', inputsPage.result);
});

test('user cannot sign in with a weak password', { tag: '@negative', annotation: tc('TC-INP-009') }, async ({ inputsPage }) => {
  await inputsPage.openFromHomePage();

  await inputsPage.email.fill('demo@hakdogan.com');
  await inputsPage.password.fill('123');
  await inputsPage.signIn.click();

  await expect(inputsPage.result).toHaveText('Password does not meet all requirements yet.');
  await logVerified('message', inputsPage.result);
});
