// https://qapractice.hakdogan.com/ui-testing/javascript-alerts/

import { test, expect, tc } from '../../../fixtures';
import { JS_DIALOGS } from '../../../data/01_ui-testing/05-alerts-messages/javascript-alerts.data';
import { logVerified } from '../../../utils/log';

// Open the JavaScript Alerts page before each test
test.beforeEach(async ({ javaScriptAlertsPage }) => {
  await javaScriptAlertsPage.goto();
});

// Positive: a new page has no message yet
test('no dialog has been handled on load', { tag: '@smoke', annotation: tc('TC-JSA-001') }, async ({ javaScriptAlertsPage }) => {
  // Check that no message was answered
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-type', 'none');
  await expect(javaScriptAlertsPage.result).toContainText('No dialog handled yet.');
  await logVerified('result', javaScriptAlertsPage.result);
});

// Positive: a user can close a simple alert
test('an alert is shown and accepted', { tag: '@functional', annotation: tc('TC-JSA-002') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Alert" and accept the dialog
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.alertButton, [{ accept: true }]);

  // Check the text of the alert and the result
  expect(dialogs).toEqual([{ type: 'alert', message: JS_DIALOGS.alert }]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-type', 'alert');
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'accepted');
  await logVerified('result', javaScriptAlertsPage.result);
});

for (const accept of [true, false]) {
  // Positive and negative: a user can accept or cancel a question
  test(`a confirm that is ${accept ? 'accepted' : 'dismissed'} is reported`, { tag: [accept ? '@functional' : '@negative'], annotation: tc('TC-JSA-003') }, async ({ javaScriptAlertsPage }) => {
    // Click "JS Confirm" and answer
    const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.confirmButton, [{ accept }]);

    // Check the text of the question and the answer
    expect(dialogs).toEqual([{ type: 'confirm', message: JS_DIALOGS.confirm }]);
    await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-type', 'confirm');
    await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', accept ? 'accepted' : 'dismissed');
    await logVerified('result', javaScriptAlertsPage.result);
  });
}

// Negative: a required text cannot be empty, so the page asks again
test('a required prompt rejects an empty value and re-asks', { tag: '@negative', annotation: tc('TC-JSA-004') }, async ({ javaScriptAlertsPage }) => {
  // Submit an empty tag, accept the warning, then enter "v1.2.0"
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.requiredPromptButton, [{ accept: true, text: '   ' }, { accept: true }, { accept: true, text: 'v1.2.0' }]);

  // Check the three messages and the text from the user
  expect(dialogs).toEqual([
    { type: 'prompt', message: JS_DIALOGS.requiredPrompt },
    { type: 'alert', message: JS_DIALOGS.requiredValidation },
    { type: 'prompt', message: JS_DIALOGS.requiredPrompt },
  ]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'accepted');
  await expect(javaScriptAlertsPage.promptValue).toContainText('v1.2.0');
  await logVerified('text', javaScriptAlertsPage.promptValue);
});

// Negative: a user can cancel the required question
test('dismissing the required prompt is reported as dismissed', { tag: '@negative', annotation: tc('TC-JSA-005') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Prompt (Required)" and dismiss
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.requiredPromptButton, [{ accept: false }]);

  // Check that the question came once and there is no text
  expect(dialogs).toHaveLength(1);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'dismissed');
  await expect(javaScriptAlertsPage.promptValue).toContainText('(empty)');
  await logVerified('text', javaScriptAlertsPage.promptValue);
});

// Edge case: an optional text can be empty
test('the optional prompt accepts an empty value', { tag: '@edge', annotation: tc('TC-JSA-006') }, async ({ javaScriptAlertsPage }) => {
  // Click "JS Prompt (Optional)" and accept it empty
  const dialogs = await javaScriptAlertsPage.answerDialogs(javaScriptAlertsPage.optionalPromptButton, [{ accept: true, text: '' }]);

  // Check that the empty text is accepted
  expect(dialogs).toEqual([{ type: 'prompt', message: JS_DIALOGS.optionalPrompt }]);
  await expect(javaScriptAlertsPage.result).toHaveAttribute('data-dialog-action', 'accepted');
  await expect(javaScriptAlertsPage.promptValue).toContainText('(empty)');
  await logVerified('text', javaScriptAlertsPage.promptValue);
});
