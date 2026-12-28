// https://qapractice.hakdogan.com/ui-testing/form-validation-errors/

import { test, expect, tc } from '../../../fixtures';
import { VALIDATION_CASES, VALIDATION_IDLE } from '../../../data/01_ui-testing/02-forms/form-validation-errors.data';
import { logVerified } from '../../../utils/log';

// Open the Validation Errors page before each test
test.beforeEach(async ({ validationErrorsPage }) => {
  await validationErrorsPage.goto();
});

// Positive: a new page has nine buttons and no error
test('nine scenario buttons and an idle result on load', { tag: '@smoke', annotation: tc('TC-VER-001') }, async ({ validationErrorsPage }) => {
  // Check the buttons and the message
  for (const c of VALIDATION_CASES) await expect(validationErrorsPage.trigger(c.id), c.id).toHaveText(c.label);
  await expect(validationErrorsPage.result).toHaveAttribute('data-state', 'idle');
  await expect(validationErrorsPage.message).toHaveText(VALIDATION_IDLE);
  await expect(validationErrorsPage.errors).toHaveCount(0);
  await logVerified('message', validationErrorsPage.message);
});

for (const c of VALIDATION_CASES) {
  // Negative: every button shows its own error
  test(`"${c.label}" shows its error`, { tag: '@negative', annotation: tc('TC-VER-002') }, async ({ validationErrorsPage }) => {
    // Press the button
    await validationErrorsPage.trigger(c.id).click();

    // Check the error and the short message below it
    await expect(validationErrorsPage.result).toHaveAttribute('data-state', 'error');
    await expect(validationErrorsPage.result).toHaveAttribute('role', 'status');
    await expect(validationErrorsPage.message).toHaveText(c.message);
    await expect(validationErrorsPage.errors).toHaveText([c.message]);
    await expect(validationErrorsPage.toast).toHaveText('Error toast: Fix validation errors before submitting.');
    await logVerified('message', validationErrorsPage.message);
  });
}

// Edge case: a new error replaces the old one
test('a second scenario replaces the first', { tag: '@edge', annotation: tc('TC-VER-003') }, async ({ validationErrorsPage }) => {
  // Press the first button
  const [first, second] = [VALIDATION_CASES[0], VALIDATION_CASES[8]];
  await validationErrorsPage.trigger(first.id).click();
  await expect(validationErrorsPage.message).toHaveText(first.message);

  // Press another button
  await validationErrorsPage.trigger(second.id).click();

  // Check that only the new error shows
  await expect(validationErrorsPage.errors).toHaveText([second.message]);
  await logVerified('error', validationErrorsPage.errors);
});
