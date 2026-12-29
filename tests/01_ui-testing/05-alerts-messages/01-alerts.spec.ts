// https://qapractice.hakdogan.com/ui-testing/alerts/

import { test, expect, tc } from '../../../fixtures';
import { ALERTS } from '../../../data/01_ui-testing/05-alerts-messages/alerts.data';
import { logVerified } from '../../../utils/log';

// Open the Alerts page before each test
test.beforeEach(async ({ alertsPage }) => {
  await alertsPage.goto();
});

// Positive: a user can accept the message
test('user can accept the message', { tag: '@smoke', annotation: tc('TC-ALR-001') }, async ({ alertsPage }) => {
  // Click "Fire confirm" and accept the message
  const dialog = await alertsPage.answerConfirm(true);

  // Check the text of the message and the answer on the page
  expect(dialog.message).toBe(ALERTS.message);
  await expect(alertsPage.result).toHaveText('accepted');
  await logVerified('answer', alertsPage.result);
});

// Negative: a user can cancel the message
test('user can cancel the message', { tag: '@negative', annotation: tc('TC-ALR-002') }, async ({ alertsPage }) => {
  // Click "Fire confirm" and cancel the message
  const dialog = await alertsPage.answerConfirm(false);

  // Check the text of the message and the answer on the page
  expect(dialog.message).toBe(ALERTS.message);
  await expect(alertsPage.result).toHaveText('dismissed');
  await logVerified('answer', alertsPage.result);
});
