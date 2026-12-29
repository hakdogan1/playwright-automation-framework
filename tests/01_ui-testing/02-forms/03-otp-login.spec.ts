// https://qapractice.hakdogan.com/ui-testing/otp-login/

import { test, expect, tc } from '../../../fixtures';
import { OTP } from '../../../data/01_ui-testing/02-forms/otp-login.data';
import { logVerified } from '../../../utils/log';

// Open the OTP Login page before each test
test.beforeEach(async ({ otpLoginPage }) => {
  await otpLoginPage.goto();
});

// Positive: a user can sign in with the correct code
test('user can sign in with the correct code', { tag: '@smoke', annotation: tc('TC-OTP-002') }, async ({ otpLoginPage }) => {
  // Enter a username and click "Fetch OTP"
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await expect(otpLoginPage.result).toHaveText(OTP.sent);

  // Type the code and click "Verify OTP"
  await otpLoginPage.typeCode(OTP.demoCode);
  await otpLoginPage.verify.click();

  // Check the success message
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'success');
  await expect(otpLoginPage.result).toHaveText(OTP.verified);
  await logVerified('message', otpLoginPage.result);
});

// Negative: a user cannot sign in with a wrong code
test('user cannot sign in with a wrong code', { tag: '@negative', annotation: tc('TC-OTP-006') }, async ({ otpLoginPage }) => {
  // Enter a username and click "Fetch OTP"
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await expect(otpLoginPage.result).toHaveText(OTP.sent);

  // Type a wrong code and click "Verify OTP"
  await otpLoginPage.typeCode('654321');
  await otpLoginPage.verify.click();

  // Check the error
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'error');
  await expect(otpLoginPage.result).toHaveText(OTP.invalid);
  await logVerified('message', otpLoginPage.result);
});

// Edge case: a pasted code fills all six boxes
test('user can paste the code', { tag: '@edge', annotation: tc('TC-OTP-007') }, async ({ otpLoginPage }) => {
  // Enter a username and click "Fetch OTP"
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await expect(otpLoginPage.result).toHaveText(OTP.sent);

  // Paste the whole code into the first box
  await otpLoginPage.otp.box(0).fill(OTP.demoCode);

  // Check that every box has one digit
  for (const [i, digit] of [...OTP.demoCode].entries()) await expect(otpLoginPage.otp.box(i)).toHaveValue(digit);

  // Click "Verify OTP" and check that the code is correct
  await otpLoginPage.verify.click();
  await expect(otpLoginPage.result).toHaveText(OTP.verified);
  await logVerified('message', otpLoginPage.result);
});
