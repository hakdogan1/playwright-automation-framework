// https://qapractice.hakdogan.com/ui-testing/toasts/

import { test, expect, tc } from '../../../fixtures';
import { TOASTS } from '../../../data/01_ui-testing/05-alerts-messages/toasts.data';
import { logVerified } from '../../../utils/log';

const CLOSE_BUTTONS = { success: 0, error: 1 } as const;
const TIME = /^\d{1,2}:\d{2}:\d{2}(\s?[AP]M)?$/i;

// Positive: a new page has two buttons and no message
test('two scenario buttons and an empty viewport on load', { tag: '@smoke', annotation: tc('TC-TST-001') }, async ({ toastsPage }) => {
  // Open the page
  await toastsPage.goto();

  // Check the buttons and the empty list
  await expect(toastsPage.trigger('success')).toBeEnabled();
  await expect(toastsPage.trigger('error')).toBeEnabled();
  await expect(toastsPage.emptyState).toBeVisible();
  await expect(toastsPage.toasts).toHaveCount(0);
  await logVerified('empty list', toastsPage.emptyState);
});

for (const kind of ['success', 'error'] as const) {
  // Positive: every button shows its own message
  test(`the ${kind} scenario shows its title, text, time and live-region role`, { tag: '@functional', annotation: tc('TC-TST-002') }, async ({ toastsPage }) => {
    // Open the page with a stopped clock
    await toastsPage.goto({ freezeTimers: true });

    // Press the button
    await toastsPage.trigger(kind).click();

    // Check the title, the text and the time. Only an error has a Close button
    const toast = toastsPage.toast(kind);
    await expect(toast).toHaveCount(1);
    await expect(toast.locator('span > span')).toHaveText([TOASTS[kind].title, TOASTS[kind].text, TIME]);
    await expect(toastsPage.closeButtons(), 'only error toasts have Close').toHaveCount(CLOSE_BUTTONS[kind]);
    await expect(toastsPage.emptyState).toBeHidden();
    await logVerified('message', toast);
  });
}

// Edge case: a success message goes away after 5 seconds
test('a success toast stays until 5000 ms and then disappears', { tag: '@edge', annotation: tc('TC-TST-003') }, async ({ toastsPage }) => {
  // Open the page with a stopped clock and show the message
  await toastsPage.goto({ freezeTimers: true });
  await toastsPage.trigger('success').click();

  // Move the clock to just before the end
  await toastsPage.advance(TOASTS.successDismissMs - 1);

  // Check that the message still shows
  await expect(toastsPage.toast('success')).toBeVisible();
  await expect(toastsPage.emptyState).toBeHidden();

  // Move the clock a little more
  await toastsPage.advance(1);

  // Check that the message is gone
  await expect(toastsPage.emptyState).toBeVisible();

  // Start the clock again, so the closing animation can finish
  await toastsPage.resumeRealTime();

  await expect(toastsPage.toasts).toHaveCount(0);
  await logVerified('empty list', toastsPage.emptyState);
});

// Negative: an error message does not go away alone
test('an error toast does not auto-dismiss, even after 60 seconds', { tag: '@negative', annotation: tc('TC-TST-004') }, async ({ toastsPage }) => {
  // Open the page with a stopped clock and show the error
  await toastsPage.goto({ freezeTimers: true });
  await toastsPage.trigger('error').click();

  // Move the clock 60 seconds forward
  await toastsPage.advance(60_000);

  // Check that the error still shows
  await expect(toastsPage.toast('error')).toBeVisible();
  await expect(toastsPage.toasts).toHaveCount(1);
  await logVerified('message', toastsPage.toast('error'));
});

// Positive: messages show in the order of the clicks, and only the success message goes away
test('toasts stack in firing order and only the success toast expires', { tag: '@functional', annotation: tc('TC-TST-005') }, async ({ toastsPage }) => {
  // Open the page with a stopped clock
  await toastsPage.goto({ freezeTimers: true });

  // Show an error, a success and one more error
  for (const kind of ['error', 'success', 'error'] as const) {
    await toastsPage.trigger(kind).click();
  }

  // Check the order of the messages
  await expect(toastsPage.toasts).toHaveCount(3);
  await expect(toastsPage.toasts.locator('span > span:first-child')).toHaveText([TOASTS.error.title, TOASTS.success.title, TOASTS.error.title]);

  // Move the clock 5 seconds forward and let the animation finish
  await toastsPage.advance(TOASTS.successDismissMs);
  await toastsPage.resumeRealTime();

  // Check that only the two errors are left
  await expect(toastsPage.toast('success')).toHaveCount(0);
  await expect(toastsPage.toast('error')).toHaveCount(2);
  await expect(toastsPage.emptyState).toBeHidden();
  await logVerified('first message', toastsPage.toasts.first());
});

// Positive: Close removes only its own message
test('Close removes only its own error toast', { tag: '@functional', annotation: tc('TC-TST-006') }, async ({ toastsPage }) => {
  // Open the page and show two errors
  await toastsPage.goto();
  await toastsPage.trigger('error').click();
  await toastsPage.trigger('error').click();
  await expect(toastsPage.toast('error')).toHaveCount(2);

  // Close the first error toast
  await toastsPage.closeButtons().first().click();

  // Check that one error is left
  await expect(toastsPage.toast('error')).toHaveCount(1);
  await expect(toastsPage.emptyState).toBeHidden();

  // Close the remaining error toast
  await toastsPage.closeButtons().click();

  // Check that no message is left
  await expect(toastsPage.emptyState).toBeVisible();
  await expect(toastsPage.toasts).toHaveCount(0);
  await logVerified('empty list', toastsPage.emptyState);
});
