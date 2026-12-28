// https://qapractice.hakdogan.com/ui-testing/otp-login/

import type { Request } from '@playwright/test';
import { test, expect, tc } from '../../../fixtures';
import { OTP } from '../../../data/01_ui-testing/02-forms/otp-login.data';
import { logVerified } from '../../../utils/log';

// Open the OTP Login page before each test
test.beforeEach(async ({ otpLoginPage }) => {
  await otpLoginPage.goto();
});

// Positive: a new page has six empty boxes for the code
test('starts idle with six empty digit boxes', { tag: '@smoke', annotation: tc('TC-OTP-001') }, async ({ otpLoginPage }) => {
  // Check the message, the button and the boxes
  await expect(otpLoginPage.result).toHaveText(OTP.idle);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'idle');
  await expect(otpLoginPage.result).toHaveAttribute('role', 'status');
  await expect(otpLoginPage.fetch).toHaveText(OTP.fetch);
  await expect(otpLoginPage.otp.boxes).toHaveCount(6);
  for (const i of [0, 1, 2, 3, 4, 5]) await expect(otpLoginPage.otp.box(i)).toHaveAccessibleName(`OTP digit ${i + 1}`);
  expect(await otpLoginPage.otp.values()).toEqual(['', '', '', '', '', '']);
  await logVerified('message', otpLoginPage.result);
});

// Positive: a user can sign in with the code, and nothing is sent to a server
test('request, type the demo code and verify — without any write request', { tag: '@smoke', annotation: tc('TC-OTP-002') }, async ({ otpLoginPage, page }) => {
  // Collect every request of the page
  const requests: Request[] = [];
  page.on('request', (r) => requests.push(r));

  // Enter a username and press "Fetch OTP"
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();

  // Check that the code was sent
  await expect(otpLoginPage.result).toHaveText(OTP.sent);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'success');
  await expect(otpLoginPage.fetch).toHaveText(OTP.resend);

  // Type the demo code and press "Verify OTP"
  await otpLoginPage.typeCode(OTP.demoCode);
  await otpLoginPage.verify.click();

  // Check that the code is correct
  expect(await otpLoginPage.otp.values()).toEqual(OTP.demoCode.split(''));
  await expect(otpLoginPage.result).toHaveText(OTP.verified);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'success');

  // Check that the page only read files and sent no data
  expect(requests.filter((r) => r.method() !== 'GET').map((r) => `${r.method()} ${r.url()}`), 'requests other than GET').toEqual([]);
  expect(requests.filter((r) => r.postData() !== null).map((r) => r.url()), 'requests with a body').toEqual([]);
  await logVerified('message', otpLoginPage.result);
});

for (const [label, username] of [
  ['an empty', ''],
  ['a whitespace-only', '   '],
] as const) {
  // Negative: a user cannot get a code without a username
  test(`fetching with ${label} username is refused`, { tag: '@negative', annotation: tc('TC-OTP-003') }, async ({ otpLoginPage }) => {
    // Ask for a code without a username
    await otpLoginPage.username.fill(username);
    await otpLoginPage.fetch.click();

    // Check the error
    await expect(otpLoginPage.result).toHaveText(OTP.noUsername);
    await expect(otpLoginPage.result).toHaveAttribute('data-state', 'error');
    await expect(otpLoginPage.fetch).toHaveText(OTP.fetch);
    await logVerified('message', otpLoginPage.result);
  });
}

// Negative: a user cannot use a code before asking for it
test('verifying before requesting an OTP is refused', { tag: '@negative', annotation: tc('TC-OTP-004') }, async ({ otpLoginPage }) => {
  // Type the code without asking for it
  await otpLoginPage.typeCode(OTP.demoCode);
  await otpLoginPage.verify.click();

  // Check the error
  await expect(otpLoginPage.result).toHaveText(OTP.notRequested);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'error');
  await logVerified('message', otpLoginPage.result);
});

// Negative: a code with only five digits is not enough
test('an incomplete code is refused', { tag: '@negative', annotation: tc('TC-OTP-005') }, async ({ otpLoginPage }) => {
  // Ask for a code, but type only five digits
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await otpLoginPage.typeCode('12345');
  await otpLoginPage.verify.click();

  // Check the error
  await expect(otpLoginPage.result).toHaveText(OTP.incomplete);
  await logVerified('message', otpLoginPage.result);
});

// Negative: a user cannot sign in with a wrong code
test('a wrong code is refused', { tag: '@negative', annotation: tc('TC-OTP-006') }, async ({ otpLoginPage }) => {
  // Ask for a code, but type a wrong one
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await otpLoginPage.typeCode('654321');
  await otpLoginPage.verify.click();

  // Check the error
  await expect(otpLoginPage.result).toHaveText(OTP.invalid);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'error');
  await logVerified('message', otpLoginPage.result);
});

// Edge case: a user can paste the code, and letters are ignored
test('a pasted code is spread over the boxes and non-digits are dropped', { tag: '@edge', annotation: tc('TC-OTP-007') }, async ({ otpLoginPage }) => {
  // Ask for a code
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();

  // Paste the demo code into the first box
  await otpLoginPage.otp.box(0).fill(OTP.demoCode);

  // Check that every box has one digit and the code is correct
  expect(await otpLoginPage.otp.values()).toEqual(OTP.demoCode.split(''));
  await otpLoginPage.verify.click();
  await expect(otpLoginPage.result).toHaveText(OTP.verified);

  // Resend, then paste "12a456" into the first box
  await otpLoginPage.fetch.click();
  await otpLoginPage.otp.box(0).fill('12a456');

  // Check that the letter is gone
  expect(await otpLoginPage.otp.values()).toEqual(['1', '2', '4', '5', '6', '']);
  await logVerified('message', otpLoginPage.result);
});

// Edge case: a code pasted into box 4 fills only the last three boxes
test('a code pasted into the fourth box fills only the remaining boxes', { tag: '@edge', annotation: tc('TC-OTP-008') }, async ({ otpLoginPage }) => {
  // Ask for a code
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();

  // Paste "987654" into box 4
  await otpLoginPage.otp.box(3).fill('987654');

  // Check the boxes
  expect(await otpLoginPage.otp.values()).toEqual(['', '', '', '9', '8', '7']);
  await logVerified('last box', otpLoginPage.otp.box(5));
});

// Positive: a new code clears the old digits
test('"Resend OTP" clears the entered digits', { tag: '@functional', annotation: tc('TC-OTP-009') }, async ({ otpLoginPage }) => {
  // Type a wrong code
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await otpLoginPage.typeCode('654321');
  await otpLoginPage.verify.click();
  await expect(otpLoginPage.result).toHaveText(OTP.invalid);

  // Press "Resend OTP"
  await otpLoginPage.fetch.click();

  // Check that the boxes are empty and a new code was sent
  expect(await otpLoginPage.otp.values()).toEqual(['', '', '', '', '', '']);
  await expect(otpLoginPage.result).toHaveText(OTP.sent);
  await logVerified('message', otpLoginPage.result);
});

// Positive: the old error goes away when the user changes something
test('editing the username or a digit clears the previous result', { tag: '@functional', annotation: tc('TC-OTP-010') }, async ({ otpLoginPage }) => {
  // Type a wrong code
  await otpLoginPage.username.fill(OTP.username);
  await otpLoginPage.fetch.click();
  await otpLoginPage.typeCode('654321');
  await otpLoginPage.verify.click();
  await expect(otpLoginPage.result).toHaveText(OTP.invalid);

  // Change the last digit
  await otpLoginPage.otp.box(5).fill('9');

  // Check that the error is gone
  await expect(otpLoginPage.result).toHaveText(OTP.idle);

  // Check the code again: the error is back
  await otpLoginPage.verify.click();
  await expect(otpLoginPage.result).toHaveText(OTP.invalid);

  // Change the username
  await otpLoginPage.username.fill(`${OTP.username}-2`);

  // Check that the error is gone again
  await expect(otpLoginPage.result).toHaveText(OTP.idle);
  await expect(otpLoginPage.result).toHaveAttribute('data-state', 'idle');
  await logVerified('message', otpLoginPage.result);
});
