// https://qapractice.hakdogan.com/ui-testing/dynamic-table/

import { test, expect, tc } from '../../../fixtures';
import { NAMES_A_TO_Z, NAMES_Z_TO_A, USER } from '../../../data/01_ui-testing/04-tables-loading/dynamic-table.data';
import { logVerified } from '../../../utils/log';

// Open the Dynamic Table page before each test
test.beforeEach(async ({ dynamicTablePage }) => {
  await dynamicTablePage.goto();
});

// Positive: a user can edit a row
test('user can edit a row', { tag: '@smoke', annotation: tc('TC-DTB-007') }, async ({ dynamicTablePage }) => {
  // Click "Edit" in the row of Mira Stone and enter a new role
  const row = dynamicTablePage.table.row(USER.name);
  await dynamicTablePage.button(row, 'Edit').click();
  await dynamicTablePage.roleField(USER.id).fill('QA Manager');

  // Click "Save"
  await dynamicTablePage.save.click();

  // Check that the row shows the new role
  await expect(await dynamicTablePage.table.cell(row, 'Role')).toHaveText('QA Manager');
  await expect(dynamicTablePage.lastAction).toHaveText('Updated Mira Stone');
  await logVerified('message', dynamicTablePage.lastAction);
});

// Negative: Cancel does not save the new role
test('Cancel does not save the new role', { tag: '@negative', annotation: tc('TC-DTB-008') }, async ({ dynamicTablePage }) => {
  // Click "Edit" in the row of Mira Stone and enter a new role
  const row = dynamicTablePage.table.row(USER.name);
  await dynamicTablePage.button(row, 'Edit').click();
  await dynamicTablePage.roleField(USER.id).fill('QA Manager');

  // Click "Cancel"
  await dynamicTablePage.cancel.click();

  // Check that the row shows the old role
  await expect(await dynamicTablePage.table.cell(row, 'Role')).toHaveText(USER.role);
  await expect(dynamicTablePage.lastAction).toHaveText('Cancelled editing Mira Stone');
  await logVerified('message', dynamicTablePage.lastAction);
});

// Positive: a user can sort the names from A to Z and from Z to A
test('user can sort the names', { tag: '@functional', annotation: tc('TC-DTB-005') }, async ({ dynamicTablePage }) => {
  // Click the "Name" title and check the order from A to Z
  await dynamicTablePage.sortByName.click();
  await expect(dynamicTablePage.names()).toHaveText([...NAMES_A_TO_Z]);

  // Click it again and check the order from Z to A
  await dynamicTablePage.sortByName.click();
  await expect(dynamicTablePage.names()).toHaveText([...NAMES_Z_TO_A]);
  await logVerified('sort button', dynamicTablePage.sortByName);
});

// Positive: a user can delete a row
test('user can delete a row', { tag: '@functional', annotation: tc('TC-DTB-009') }, async ({ dynamicTablePage }) => {
  // Check that there are 8 people
  await expect(dynamicTablePage.matchCount).toHaveText('8 matches');

  // Click "Delete" in the row of Mira Stone
  const row = dynamicTablePage.table.row(USER.name);
  await dynamicTablePage.button(row, 'Delete').click();

  // Check that the row is gone and there are 7 people
  await expect(row).toHaveCount(0);
  await expect(dynamicTablePage.matchCount).toHaveText('7 matches');
  await expect(dynamicTablePage.lastAction).toHaveText('Deleted Mira Stone');
  await logVerified('message', dynamicTablePage.lastAction);
});
