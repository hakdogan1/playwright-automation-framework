// https://qapractice.hakdogan.com/ui-testing/notifications/

import { test, expect, tc } from '../../../fixtures';
import { EXIT_ANIMATION_MS, NOTIFICATIONS } from '../../../data/01_ui-testing/05-alerts-messages/notifications.data';
import type { NotificationKind } from '../../../pages/01_ui-testing/05-alerts-messages/notifications.page';
import { logVerified } from '../../../utils/log';

// The tests about time stop the clock. The tests about Close use the real clock, because the closing animation needs it (see TC-NTF.md)

const KINDS = Object.keys(NOTIFICATIONS) as NotificationKind[];

// Positive: a new page has four buttons and no message
test('four triggers and an empty viewport on load', { tag: '@smoke', annotation: tc('TC-NTF-001') }, async ({ notificationsPage }) => {
  // Open the page and check it
  await notificationsPage.goto();
  for (const kind of KINDS) await expect(notificationsPage.trigger(kind)).toBeEnabled();
  await expect(notificationsPage.emptyState).toBeVisible();
  await expect(notificationsPage.toasts).toHaveCount(0);
  await logVerified('first button', notificationsPage.trigger(KINDS[0] ?? 'success'));
});

for (const kind of KINDS) {
  // Positive: every button shows its own message
  test(`${kind} shows its message with the right live-region role`, { tag: '@functional', annotation: tc('TC-NTF-002') }, async ({ notificationsPage }) => {
    // Open the page with a stopped clock
    await notificationsPage.goto({ freezeTimers: true });

    // Press the button
    await notificationsPage.trigger(kind).click();

    // Check the text and the Close button
    await expect(notificationsPage.toast(kind)).toContainText(NOTIFICATIONS[kind].text);
    await expect(notificationsPage.toast(kind)).toHaveAttribute('role', NOTIFICATIONS[kind].role);
    await expect(notificationsPage.closeButton(kind)).toBeVisible();
    await expect(notificationsPage.emptyState).toBeHidden();
    await logVerified('message', notificationsPage.toast(kind));
  });
}

for (const kind of ['success', 'info', 'warning'] as const) {
  const ms = NOTIFICATIONS[kind].dismissMs;

  // Edge case: a message goes away after its time
  test(`${kind} stays until ${ms} ms and then disappears`, { tag: '@edge', annotation: tc('TC-NTF-003') }, async ({ notificationsPage }) => {
    // Open the page with a stopped clock and show the message
    await notificationsPage.goto({ freezeTimers: true });
    await notificationsPage.trigger(kind).click();

    // Move the clock to just before the end
    await notificationsPage.advance(ms - 1);

    // Check that the message still shows. A closing message stays on the page for a moment,
    // so the text for an empty list must be hidden too
    await expect(notificationsPage.toast(kind)).toBeVisible();
    await expect(notificationsPage.emptyState).toBeHidden();

    // Move the clock a little more
    await notificationsPage.advance(1);

    // Check that the message is gone
    await expect(notificationsPage.emptyState).toBeVisible();

    // Start the clock again, so the closing animation can finish
    await notificationsPage.resumeRealTime();

    await expect(notificationsPage.toast(kind)).toHaveCount(0);
    await logVerified('empty list', notificationsPage.emptyState);
  });
}

// Negative: an error message does not go away alone
test('error does not auto-dismiss, even after 60 seconds', { tag: '@negative', annotation: tc('TC-NTF-004') }, async ({ notificationsPage }) => {
  // Open the page with a stopped clock and show the error
  await notificationsPage.goto({ freezeTimers: true });
  await notificationsPage.trigger('error').click();

  // Move the clock 60 seconds forward
  await notificationsPage.advance(60_000);

  // Check that the error still shows
  await expect(notificationsPage.toast('error')).toBeVisible();
  await expect(notificationsPage.toasts).toHaveCount(1);
  await logVerified('message', notificationsPage.toast('error'));
});

// Positive: messages show in the order of the clicks
test('toasts stack in the order they were fired', { tag: '@functional', annotation: tc('TC-NTF-005') }, async ({ notificationsPage }) => {
  // Open the page with a stopped clock
  await notificationsPage.goto({ freezeTimers: true });

  // Press three buttons
  for (const kind of ['warning', 'success', 'error'] as const) {
    await notificationsPage.trigger(kind).click();
  }

  // Check the order of the messages
  await expect(notificationsPage.toasts).toHaveCount(3);
  await expect(notificationsPage.toasts).toContainText([NOTIFICATIONS.warning.text, NOTIFICATIONS.success.text, NOTIFICATIONS.error.text]);
  await logVerified('first message', notificationsPage.toasts.first());
});

for (const kind of KINDS) {
  // Positive: a user can close every message
  test(`Close removes the ${kind} toast before its timer`, { tag: '@functional', annotation: tc('TC-NTF-006') }, async ({ notificationsPage }) => {
    // Open the page and show the message
    await notificationsPage.goto();
    await notificationsPage.trigger(kind).click();
    await expect(notificationsPage.toast(kind)).toBeVisible();

    // Press Close
    await notificationsPage.closeButton(kind).click();

    // Check that the message is gone, long before its own time ends
    await expect(notificationsPage.toast(kind)).toHaveCount(0, { timeout: EXIT_ANIMATION_MS * 2 });
    await expect(notificationsPage.emptyState).toBeVisible();
    await logVerified('empty list', notificationsPage.emptyState);
  });
}

// Edge case: closing one message does not close the other
test('closing one toast leaves the others and their timers intact', { tag: '@edge', annotation: tc('TC-NTF-007') }, async ({ notificationsPage }) => {
  // Open the page and show two messages
  await notificationsPage.goto();
  await notificationsPage.trigger('warning').click();
  await notificationsPage.trigger('error').click();

  // Close the warning toast
  await notificationsPage.closeButton('warning').click();

  // Check that only the error is left
  await expect(notificationsPage.toast('warning')).toHaveCount(0, { timeout: EXIT_ANIMATION_MS * 2 });
  await expect(notificationsPage.toast('error')).toBeVisible();
  await expect(notificationsPage.toasts).toHaveCount(1);
  await logVerified('message', notificationsPage.toast('error'));
});
