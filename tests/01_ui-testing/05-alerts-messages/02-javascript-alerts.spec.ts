// https://qapractice.hakdogan.com/ui-testing/javascript-alerts/

import { test, expect, tc } from '../../../fixtures';
import { JS_DIALOGS } from '../../../data/01_ui-testing/05-alerts-messages/javascript-alerts.data';
import { logVerified } from '../../../utils/log';

// Open the JavaScript Alerts page before each test
test.beforeEach(async ({ javaScriptAlertsPage }) => {
  await javaScriptAlertsPage.goto();
});

// Positive: a user can close a simple alert
test('user can close a simple alert', { tag: '@smoke', annotation: tc('TC-JSA-002') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Alert" and close the alert
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.alertButton, [{ accept: true }]);

  // Check the text of the alert and the result on the page
  expect(dialogs).toEqual([{ type: 'alert', message: JS_DIALOGS.alert }]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'accepted');
  await logVerified('result', javaScriptAlertsPage.result);
});

// Positive: a user can accept or cancel a question
test('user can accept or cancel a question', { tag: '@functional', annotation: tc('TC-JSA-003') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Confirm" and accept
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.confirmButton, [{ accept: true }]);
  expect(dialogs).toEqual([{ type: 'confirm', message: JS_DIALOGS.confirm }]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'accepted');

  // Click "JS Confirm" again and cancel
  await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.confirmButton, [{ accept: false }]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'dismissed');
  await logVerified('result', javaScriptAlertsPage.result);
});

// Negative: a user cannot send an empty text, so the page asks again
test('user cannot send an empty text', { tag: '@negative', annotation: tc('TC-JSA-004') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Prompt (Required)", send an empty text, close the warning, then enter "v1.2.0"
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.requiredPromptButton, [{ accept: true, text: '' }, { accept: true }, { accept: true, text: 'v1.2.0' }]);

  // Check that the page shows a warning and asks again
  expect(dialogs).toEqual([
    { type: 'prompt', message: JS_DIALOGS.requiredPrompt },
    { type: 'alert', message: JS_DIALOGS.requiredValidation },
    { type: 'prompt', message: JS_DIALOGS.requiredPrompt },
  ]);

  // Check that the page shows the second text
  await expect(javaScriptAlertsPage.promptValue).toContainText('v1.2.0');
  await logVerified('text', javaScriptAlertsPage.promptValue);
});
