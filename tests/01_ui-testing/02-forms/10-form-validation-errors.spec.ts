// https://qapractice.hakdogan.com/ui-testing/form-validation-errors/

import { test, expect, tc } from '../../../fixtures';
import { VALIDATION_CASES } from '../../../data/01_ui-testing/02-forms/form-validation-errors.data';
import { logVerified } from '../../../utils/log';

// Open the Validation Errors page before each test
test.beforeEach(async ({ validationErrorsPage }) => {
  await validationErrorsPage.goto();
});

// Negative: every button shows its own error
test('every button shows its own error', { tag: '@smoke', annotation: tc('TC-VER-002') }, async ({ validationErrorsPage }) => {
  for (const button of VALIDATION_CASES) {
    // Click the button
    await validationErrorsPage.trigger(button.id).click();

    // Check that only the error of this button shows
    await expect(validationErrorsPage.result).toHaveAttribute('data-state', 'error');
    await expect(validationErrorsPage.message).toHaveText(button.message);
    await expect(validationErrorsPage.errors).toHaveText([button.message]);
    await logVerified('error', validationErrorsPage.errors);
  }
});
