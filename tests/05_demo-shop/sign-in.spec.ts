// https://qapractice.hakdogan.com/demo-shop/sign-in/

import { test, expect, tc } from '../../fixtures';
import { CUSTOMER_NAME } from '../../data/05_demo-shop/demo-shop.data';
import { logVerified } from '../../utils/log';

// Positive: a customer can sign in with email and password
test('a customer can sign in with email and password', { tag: '@smoke', annotation: tc('TC-DSH-006') }, async ({ signInPage, accountPage, demoShop }) => {
  // Open the page and sign in with the first demo account
  await signInPage.goto({ mode: 'standard' });
  await signInPage.signIn('password');

  // Check that the account page opens
  await expect(accountPage.name).toBeVisible();
  await expect(demoShop.customer).toHaveText(CUSTOMER_NAME);
  await logVerified('customer', demoShop.customer);
});

// Positive: the second account also needs a code
test('a customer can sign in with a code', { tag: '@functional', annotation: tc('TC-DSH-007') }, async ({ signInPage, accountPage, demoShop }) => {
  // Open the page and sign in with the second demo account
  await signInPage.goto({ mode: 'standard' });
  await signInPage.signIn('password and code');

  // Read the code on the page and enter it
  const hint = await signInPage.codeHint.innerText();
  await signInPage.code.fill(hint.replace(/\D/g, ''));
  await signInPage.verify.click();

  // Check that the account page opens
  await expect(accountPage.name).toBeVisible();
  await logVerified('customer', demoShop.customer);
});

// Negative: a customer cannot sign in with a wrong password
test('a wrong password gives an error', { tag: '@negative', annotation: tc('TC-DSH-008') }, async ({ signInPage, demoShop }) => {
  // Open the page and enter a wrong password
  await signInPage.goto({ mode: 'standard' });
  await signInPage.email.fill('qa.user@example.test');
  await signInPage.password.fill('wrong-password');
  await signInPage.signInButton.click();

  // Check the error. The customer is not signed in
  await expect(signInPage.error).toHaveText('The email or the password is wrong.');
  await expect(demoShop.customer).toHaveText('Sign in');
  await logVerified('error', signInPage.error);
});
