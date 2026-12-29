// https://qapractice.hakdogan.com/ui-testing/static-table/

import { test, expect, tc } from '../../../fixtures';
import { TABLE_COLUMNS, TABLE_NAMES } from '../../../data/01_ui-testing/04-tables-loading/static-table.data';
import { logVerified } from '../../../utils/log';

// Open the Static Table page before each test
test.beforeEach(async ({ staticTablePage }) => {
  await staticTablePage.goto();
});

// Positive: a user sees the right columns and rows
test('user sees the right columns and rows', { tag: '@smoke', annotation: tc('TC-TBL-001') }, async ({ staticTablePage }) => {
  // Check the columns and the name in every row
  await expect(staticTablePage.table.headers).toHaveText([...TABLE_COLUMNS]);
  await expect(staticTablePage.table.rows).toContainText([...TABLE_NAMES]);
  await logVerified('first name', await staticTablePage.table.cell(staticTablePage.table.row('Hasan Akdoğan'), 'Name'));
});

// Positive: a user can open a row with "View"
test('user can open a row with View', { tag: '@functional', annotation: tc('TC-TBL-003') }, async ({ staticTablePage }) => {
  // Find the row of Alex Reed and check the role and the status
  const row = staticTablePage.table.row('Alex Reed');
  await expect(await staticTablePage.table.cell(row, 'Role')).toHaveText('Engineer');
  await expect(await staticTablePage.table.cell(row, 'Status')).toHaveText('Invited');

  // Click "View" in this row
  await staticTablePage.viewButton(row).click();

  // Check that the page opens the right row
  await expect(staticTablePage.lastAction).toHaveText('Opened Alex Reed');
  await logVerified('message', staticTablePage.lastAction);
});
