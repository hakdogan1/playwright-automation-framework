// https://qapractice.hakdogan.com/ui-testing/toasts/

import { test, expect, tc } from '../../../fixtures';
import { TOASTS } from '../../../data/01_ui-testing/05-alerts-messages/toasts.data';
import { logVerified } from '../../../utils/log';

// Positive: every button shows its own message
test('every button shows its own message', { tag: '@smoke', annotation: tc('TC-TST-002') }, async ({ toastsPage }) => {
  // Open the page with a stopped clock, so the messages do not go away
  await toastsPage.goto({ freezeTimers: true });

  // Click the success button and check the message
  await toastsPage.trigger('success').click();
  await expect(toastsPage.toast('success')).toContainText(TOASTS.success.title);
  await expect(toastsPage.toast('success')).toContainText(TOASTS.success.text);

  // Click the error button and check the message
  await toastsPage.trigger('error').click();
  await expect(toastsPage.toast('error')).toContainText(TOASTS.error.title);
  await expect(toastsPage.toast('error')).toContainText(TOASTS.error.text);
  await logVerified('error message', toastsPage.toast('error'));
});

// Negative: an error message does not go away alone
test('error message does not go away alone', { tag: '@negative', annotation: tc('TC-TST-004') }, async ({ toastsPage }) => {
  // Open the page with a stopped clock and click the error button
  await toastsPage.goto({ freezeTimers: true });
  await toastsPage.trigger('error').click();

  // Move the clock 60 seconds forward
  await toastsPage.advance(60_000);

  // Check that the error still shows
  await expect(toastsPage.toast('error')).toBeVisible();
  await expect(toastsPage.emptyState).toBeHidden();
  await logVerified('message', toastsPage.toast('error'));
});

// Positive: a user can close an error message
test('user can close an error message', { tag: '@functional', annotation: tc('TC-TST-006') }, async ({ toastsPage }) => {
  // Open the page and show two errors
  await toastsPage.goto();
  await toastsPage.trigger('error').click();
  await toastsPage.trigger('error').click();
  await expect(toastsPage.toast('error')).toHaveCount(2);

  // Close the first error: one error is left
  await toastsPage.closeButtons().first().click();
  await expect(toastsPage.toast('error')).toHaveCount(1);

  // Close the other error: the list is empty
  await toastsPage.closeButtons().click();
  await expect(toastsPage.toast('error')).toHaveCount(0);
  await expect(toastsPage.emptyState).toBeVisible();
  await logVerified('empty list', toastsPage.emptyState);
});
