// https://qapractice.hakdogan.com/ui-testing/modals/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Modals page before each test
test.beforeEach(async ({ modalsPage }) => {
  await modalsPage.goto();
});

// Positive: a user can open the dialog and type at once
test('opening the modal shows the dialog with the title field focused', { tag: '@smoke', annotation: tc('TC-MOD-001') }, async ({ modalsPage }) => {
  // Check that the list is empty
  await expect(modalsPage.emptyRows).toBeVisible();

  // Press "Open modal"
  await modalsPage.open();

  // Check that the title field is active and both buttons show
  await expect(modalsPage.dialog.titleInput).toBeFocused();
  await expect(modalsPage.dialog.saveButton).toBeVisible();
  await expect(modalsPage.dialog.cancelButton).toBeVisible();
  await logVerified('button', modalsPage.dialog.saveButton);
});

// Positive: a user can add a row
test('saving a title closes the dialog and adds a row', { tag: '@functional', annotation: tc('TC-MOD-002') }, async ({ modalsPage }) => {
  // Open the dialog
  await modalsPage.open();

  // Enter "Checkout total rounding" and press Save
  await modalsPage.dialog.save('Checkout total rounding');

  // Check that the dialog is closed and the list shows the new row
  await expect(modalsPage.dialog.dialog).toBeHidden();
  await expect(modalsPage.latestRow).toHaveText('Checkout total rounding');
  await expect(modalsPage.emptyRows).toBeHidden();
  await logVerified('row', modalsPage.latestRow);
});

for (const { label, value } of [
  { label: 'empty', value: '' },
  { label: 'whitespace only', value: '    ' },
]) {
  // Negative: a user cannot save a row without a title
  test(`saving an ${label} title keeps the dialog open`, { tag: '@negative', annotation: tc('TC-MOD-003') }, async ({ modalsPage }) => {
    // Open the dialog
    await modalsPage.open();

    // Press Save without a real title
    await modalsPage.dialog.save(value);

    // Check that the dialog is still open and the list is empty
    await expect(modalsPage.dialog.dialog).toBeVisible();
    await expect(modalsPage.emptyRows).toBeVisible();
    await expect(modalsPage.latestRow).toHaveCount(0);
    await logVerified('empty list', modalsPage.emptyRows);
  });
}

// Edge case: the page removes spaces before and after the title
test('surrounding spaces are trimmed from the saved title', { tag: '@edge', annotation: tc('TC-MOD-004') }, async ({ modalsPage }) => {
  // Open the dialog
  await modalsPage.open();

  // Enter "   Login timeout   " and press Save
  await modalsPage.dialog.save('   Login timeout   ');

  // Check the title
  await expect(modalsPage.latestRow).toHaveText('Login timeout');
  await logVerified('row', modalsPage.latestRow);
});

// Positive: a user can close the dialog in three ways without saving
test('Escape, Cancel and the backdrop close the dialog without saving', { tag: '@functional', annotation: tc('TC-MOD-005') }, async ({ modalsPage, page }) => {
  const ways = [
    { name: 'Escape', close: () => page.keyboard.press('Escape') },
    { name: 'Cancel', close: () => modalsPage.dialog.cancelButton.click() },
    { name: 'backdrop', close: () => modalsPage.dialog.clickBackdrop() },
  ];
  for (const way of ways) {
    // Type a title, then close the dialog with Escape, Cancel or a click outside
    await modalsPage.open();
    await modalsPage.dialog.titleInput.fill(`Closed with ${way.name}`);
    await way.close();
    await expect(modalsPage.dialog.dialog).toBeHidden();
  }

  // Check that nothing was saved
  await expect(modalsPage.emptyRows).toBeVisible();
  await logVerified('empty list', modalsPage.emptyRows);
});

// Negative: a click inside the dialog does not close it
test('clicking inside the dialog does not close it', { tag: '@negative', annotation: tc('TC-MOD-006') }, async ({ modalsPage }) => {
  // Open the dialog
  await modalsPage.open();

  // Click the dialog body
  await modalsPage.dialog.dialog.click({ position: { x: 10, y: 10 } });

  // Check that the dialog is still open
  await expect(modalsPage.dialog.dialog).toBeVisible();
  await logVerified('button', modalsPage.dialog.saveButton);
});

// Positive: new rows go to the end of the list
test('rows are listed in the order they were added', { tag: '@functional', annotation: tc('TC-MOD-007') }, async ({ modalsPage }) => {
  for (const title of ['First defect', 'Second defect']) {
    // Add two rows
    await modalsPage.open();
    await modalsPage.dialog.save(title);
    await expect(modalsPage.dialog.dialog).toBeHidden();
  }

  // Check the order of the rows
  await expect(modalsPage.rows()).toHaveText(['First defect', 'Second defect']);
  await expect(modalsPage.latestRow).toHaveText('Second defect');
  await logVerified('last row', modalsPage.latestRow);
});
