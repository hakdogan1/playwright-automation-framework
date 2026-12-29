// https://qapractice.hakdogan.com/ui-testing/checkbox/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

const SQUADS = ['Identity', 'Wallet', 'Admin'] as const;

// Open the Checkboxes page before each test
test.beforeEach(async ({ checkboxPage }) => {
  await checkboxPage.goto();
});

// Positive: "Select all" checks and unchecks every box
test('"Select all" checks and unchecks every box', { tag: '@smoke', annotation: tc('TC-CHK-002') }, async ({ checkboxPage }) => {
  // Check "Select all": every box is checked
  await checkboxPage.selectAll.check();
  for (const squad of SQUADS) await expect(checkboxPage.child(squad)).toBeChecked();
  await expect(checkboxPage.state).toHaveText('all selected');

  // Uncheck "Select all": no box is checked
  await checkboxPage.selectAll.uncheck();
  for (const squad of SQUADS) await expect(checkboxPage.child(squad)).not.toBeChecked();
  await expect(checkboxPage.state).toHaveText('none selected');
  await logVerified('state', checkboxPage.state);
});

// Positive: "Select all" is half selected when only one box is checked
test('"Select all" is half selected when only one box is checked', { tag: '@functional', annotation: tc('TC-CHK-003') }, async ({ checkboxPage }) => {
  // Check only one box
  await checkboxPage.child('Wallet').check();

  // Check that "Select all" is half selected
  await expect(checkboxPage.selectAll).toHaveJSProperty('indeterminate', true);
  await expect(checkboxPage.selectAll).not.toBeChecked();
  await expect(checkboxPage.state).toHaveText('indeterminate');
  await logVerified('state', checkboxPage.state);
});

// Negative: "Select all" does not stay checked when one box is unchecked
test('"Select all" does not stay checked when one box is unchecked', { tag: '@negative', annotation: tc('TC-CHK-006') }, async ({ checkboxPage }) => {
  // Check all boxes, then uncheck one
  await checkboxPage.selectAll.check();
  await checkboxPage.child('Admin').uncheck();

  // Check that "Select all" is half selected
  await expect(checkboxPage.selectAll).not.toBeChecked();
  await expect(checkboxPage.selectAll).toHaveJSProperty('indeterminate', true);
  await expect(checkboxPage.state).toHaveText('indeterminate');
  await logVerified('state', checkboxPage.state);
});
