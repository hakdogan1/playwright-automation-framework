// https://qapractice.hakdogan.com/ui-testing/modals/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Modals page before each test
test.beforeEach(async ({ modalsPage }) => {
  await modalsPage.goto();
});

// Positive: a user can add a row
test('user can add a row', { tag: '@smoke', annotation: tc('TC-MOD-002') }, async ({ modalsPage }) => {
  // Open the window, enter a title and click "Save"
  await modalsPage.open();
  await modalsPage.dialog.save('Checkout total rounding');

  // Check that the window is closed and the list shows the new row
  await expect(modalsPage.dialog.dialog).toBeHidden();
  await expect(modalsPage.latestRow).toHaveText('Checkout total rounding');
  await logVerified('new row', modalsPage.latestRow);
});

// Negative: a user cannot save a row without a title
test('user cannot save a row without a title', { tag: '@negative', annotation: tc('TC-MOD-003') }, async ({ modalsPage }) => {
  // Open the window and click "Save" with an empty title
  await modalsPage.open();
  await modalsPage.dialog.save('');
  await expect(modalsPage.dialog.dialog).toBeVisible();

  // Enter only spaces and click "Save"
  await modalsPage.dialog.save('    ');

  // Check that the window is still open and the list is empty
  await expect(modalsPage.dialog.dialog).toBeVisible();
  await expect(modalsPage.emptyRows).toBeVisible();
  await logVerified('message', modalsPage.emptyRows);
});

// Positive: a user can close the window without saving
test('user can close the window without saving', { tag: '@functional', annotation: tc('TC-MOD-005') }, async ({ modalsPage, page }) => {
  // Enter a title and press Escape
  await modalsPage.open();
  await modalsPage.dialog.titleInput.fill('Login timeout');
  await page.keyboard.press('Escape');
  await expect(modalsPage.dialog.dialog).toBeHidden();

  // Enter a title and click "Cancel"
  await modalsPage.open();
  await modalsPage.dialog.titleInput.fill('Login timeout');
  await modalsPage.dialog.cancelButton.click();
  await expect(modalsPage.dialog.dialog).toBeHidden();

  // Enter a title and click outside the window
  await modalsPage.open();
  await modalsPage.dialog.titleInput.fill('Login timeout');
  await modalsPage.dialog.clickBackdrop();
  await expect(modalsPage.dialog.dialog).toBeHidden();

  // Check that the list is empty
  await expect(modalsPage.emptyRows).toBeVisible();
  await logVerified('message', modalsPage.emptyRows);
});
