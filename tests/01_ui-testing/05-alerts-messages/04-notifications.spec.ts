// https://qapractice.hakdogan.com/ui-testing/notifications/

import { test, expect, tc } from '../../../fixtures';
import { NOTIFICATIONS } from '../../../data/01_ui-testing/05-alerts-messages/notifications.data';
import { logVerified } from '../../../utils/log';

// Open the Notifications page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ notificationsPage }) => {
  await notificationsPage.goto();
});

// Positive: every button shows its own message
test('every button shows its own message', { tag: '@smoke', annotation: tc('TC-NTF-002') }, async ({ notificationsPage }) => {
  // Click each button and check its message
  for (const kind of ['success', 'info', 'warning', 'error'] as const) {
    await notificationsPage.trigger(kind).click();
    await expect(notificationsPage.toast(kind)).toContainText(NOTIFICATIONS[kind].text);
  }

  // Check that there are four messages
  await expect(notificationsPage.toasts).toHaveCount(4);
  await logVerified('last message', notificationsPage.toast('error'));
});

// Edge case: the message goes away after its time
for (const kind of ['success', 'info', 'warning'] as const) {
  test(`${kind} message goes away after its time`, { tag: '@edge', annotation: tc('TC-NTF-003') }, async ({ notificationsPage }) => {
    // Click the button
    await notificationsPage.trigger(kind).click();

    // Move the clock to just before the end: the message still shows
    await notificationsPage.advance(NOTIFICATIONS[kind].dismissMs - 1);
    await expect(notificationsPage.toast(kind)).toBeVisible();
    await expect(notificationsPage.emptyState).toBeHidden();

    // Move the clock to the end: the list is empty
    await notificationsPage.advance(1);
    await expect(notificationsPage.emptyState).toBeVisible();
    await logVerified('empty list', notificationsPage.emptyState);
  });
}

// Negative: an error message does not go away alone
test('error message does not go away alone', { tag: '@negative', annotation: tc('TC-NTF-004') }, async ({ notificationsPage }) => {
  // Click the "Error" button
  await notificationsPage.trigger('error').click();

  // Move the clock 60 seconds forward
  await notificationsPage.advance(60_000);

  // Check that the error still shows
  await expect(notificationsPage.toast('error')).toBeVisible();
  await expect(notificationsPage.emptyState).toBeHidden();
  await logVerified('message', notificationsPage.toast('error'));
});
