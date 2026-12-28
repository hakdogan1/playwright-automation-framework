// https://qapractice.hakdogan.com/ui-testing/checkbox/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

const SQUADS = ['Identity', 'Wallet', 'Admin'] as const;

// Open the Checkboxes page before each test
test.beforeEach(async ({ checkboxPage }) => {
  await checkboxPage.goto();
});

// Positive: a new page has no checked box
test('all checkboxes start unchecked', { tag: '@smoke', annotation: tc('TC-CHK-001') }, async ({ checkboxPage }) => {
  // Check that no box is checked
  await expect(checkboxPage.selectAll).not.toBeChecked();
  for (const squad of SQUADS) await expect(checkboxPage.child(squad)).not.toBeChecked();
  await expect(checkboxPage.state).toHaveText('none selected');
  await logVerified('state', checkboxPage.state);
});

// Positive: "Select all" checks and unchecks every box
test('"Select all" checks and unchecks every child', { tag: '@functional', annotation: tc('TC-CHK-002') }, async ({ checkboxPage }) => {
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
test('a partial selection makes the parent indeterminate', { tag: '@functional', annotation: tc('TC-CHK-003') }, async ({ checkboxPage }) => {
  // Check only one box
  await checkboxPage.child('Wallet').check();

  // Check that "Select all" is half selected
  await expect(checkboxPage.selectAll).toHaveJSProperty('indeterminate', true);
  await expect(checkboxPage.selectAll).not.toBeChecked();
  await expect(checkboxPage.state).toHaveText('indeterminate');
  await logVerified('state', checkboxPage.state);
});

// Edge case: "Select all" is checked when the user checks every box
test('checking every child one by one checks the parent', { tag: '@edge', annotation: tc('TC-CHK-004') }, async ({ checkboxPage }) => {
  // Check the boxes one by one
  for (const squad of SQUADS) await checkboxPage.child(squad).check();

  // Check that "Select all" is checked too
  await expect(checkboxPage.selectAll).toBeChecked();
  await expect(checkboxPage.selectAll).toHaveJSProperty('indeterminate', false);
  await expect(checkboxPage.state).toHaveText('all selected');
  await logVerified('state', checkboxPage.state);
});

// Edge case: a click on a half selected "Select all" checks every box
test('clicking an indeterminate parent selects all children', { tag: '@edge', annotation: tc('TC-CHK-005') }, async ({ checkboxPage }) => {
  // Check one box, then click "Select all"
  await checkboxPage.child('Identity').check();
  await checkboxPage.selectAll.click();

  // Check that every box is checked
  for (const squad of SQUADS) await expect(checkboxPage.child(squad)).toBeChecked();
  await expect(checkboxPage.state).toHaveText('all selected');
  await logVerified('state', checkboxPage.state);
});

// Negative: "Select all" does not stay checked when one box is unchecked
test('unchecking one child of a full selection returns to indeterminate', { tag: '@negative', annotation: tc('TC-CHK-006') }, async ({ checkboxPage }) => {
  // Check all boxes, then uncheck one
  await checkboxPage.selectAll.check();
  await checkboxPage.child('Admin').uncheck();

  // Check that "Select all" is half selected
  await expect(checkboxPage.selectAll).not.toBeChecked();
  await expect(checkboxPage.selectAll).toHaveJSProperty('indeterminate', true);
  await expect(checkboxPage.state).toHaveText('indeterminate');
  await logVerified('state', checkboxPage.state);
});
