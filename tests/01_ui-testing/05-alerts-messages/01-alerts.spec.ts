// https://qapractice.hakdogan.com/ui-testing/alerts/

import { test, expect, tc } from '../../../fixtures';
import { ALERTS } from '../../../data/01_ui-testing/05-alerts-messages/alerts.data';
import { logVerified } from '../../../utils/log';

// Open the Alerts page before each test
test.beforeEach(async ({ alertsPage }) => {
  await alertsPage.goto();
});

// Positive: a user can accept the message
test('accepting the confirm marks the chip "accepted"', { tag: '@smoke', annotation: tc('TC-ALR-001') }, async ({ alertsPage }) => {
  // Check that there is no answer yet
  await expect(alertsPage.result).toHaveText(ALERTS.result.initial);

  // Press "Fire confirm" and accept
  const dialog = await alertsPage.answerConfirm(true);

  // Check the text of the message and the answer
  expect(dialog).toEqual({ type: 'confirm', message: ALERTS.message });
  await expect(alertsPage.result).toHaveText(ALERTS.result.accepted);
  await logVerified('answer', alertsPage.result);
});

// Negative: a user can cancel the message
test('dismissing the confirm marks the chip "dismissed"', { tag: '@negative', annotation: tc('TC-ALR-002') }, async ({ alertsPage }) => {
  // Press "Fire confirm" and dismiss
  const dialog = await alertsPage.answerConfirm(false);

  // Check the text of the message and the answer
  expect(dialog).toEqual({ type: 'confirm', message: ALERTS.message });
  await expect(alertsPage.result).toHaveText(ALERTS.result.dismissed);
  await logVerified('answer', alertsPage.result);
});

// Edge case: the page always shows the last answer
test('each confirm is a new dialog and the chip follows the last answer', { tag: '@edge', annotation: tc('TC-ALR-003') }, async ({ alertsPage }) => {
  for (const [accept, expected] of [
    [true, ALERTS.result.accepted],
    [false, ALERTS.result.dismissed],
    [true, ALERTS.result.accepted],
  ] as const) {
    // Answer three times: accept, cancel, accept
    const dialog = await alertsPage.answerConfirm(accept);

    expect(dialog.message).toBe(ALERTS.message);
    await expect(alertsPage.result).toHaveText(expected);
  }
  await logVerified('answer', alertsPage.result);
});
