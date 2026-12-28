// https://qapractice.hakdogan.com/ui-testing/static-table/

import { test, expect, tc } from '../../../fixtures';
import { TABLE_COLUMNS, TABLE_ROWS } from '../../../data/01_ui-testing/04-tables-loading/static-table.data';
import { logVerified } from '../../../utils/log';

// Open the Static Table page before each test
test.beforeEach(async ({ staticTablePage }) => {
  await staticTablePage.goto();
});

// Positive: the table shows its columns and rows
test('the table shows the expected columns and rows', { tag: '@smoke', annotation: tc('TC-TBL-001') }, async ({ staticTablePage }) => {
  // Check the columns, the number of rows and the message
  await expect(staticTablePage.table.headers).toHaveText([...TABLE_COLUMNS]);
  await expect(staticTablePage.table.rows).toHaveCount(TABLE_ROWS.length);
  await expect(staticTablePage.lastAction).toHaveText('No row action yet.');
  await logVerified('message', staticTablePage.lastAction);
});

for (const expected of TABLE_ROWS) {
  // Positive: every row shows the right data
  test(`row "${expected.name}" has the right role and status`, { tag: '@functional', annotation: tc('TC-TBL-002') }, async ({ staticTablePage }) => {
    // Find the row and check each cell
    const row = staticTablePage.table.row(expected.name);
    await expect(row).toHaveCount(1);
    await expect(await staticTablePage.table.cell(row, 'Name')).toHaveText(expected.name);
    await expect(await staticTablePage.table.cell(row, 'Role')).toHaveText(expected.role);
    await expect(await staticTablePage.table.cell(row, 'Status')).toHaveText(expected.status);
    await expect(await staticTablePage.table.cell(row, 'Email')).toHaveText(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
    await logVerified('row', row);
  });
}

// Positive: "View" opens the right row
test('View reports the row it belongs to', { tag: '@functional', annotation: tc('TC-TBL-003') }, async ({ staticTablePage }) => {
  const row = staticTablePage.table.row('Alex Reed');

  // Press "View" in the "Alex Reed" row
  await staticTablePage.viewButton(row).click();

  // Check that the page names this row
  await expect(staticTablePage.lastAction).toHaveText('Opened Alex Reed');
  await logVerified('message', staticTablePage.lastAction);
});

// Edge case: every email in the table is different
test('every email in the table is unique', { tag: '@edge', annotation: tc('TC-TBL-004') }, async ({ staticTablePage }) => {
  // Read the email of every row
  await expect(staticTablePage.table.rows).toHaveCount(TABLE_ROWS.length);
  const emails: string[] = [];
  for (const row of await staticTablePage.table.rows.all()) {
    emails.push(((await (await staticTablePage.table.cell(row, 'Email')).textContent()) ?? '').trim());
  }

  // Check that every email is real and different
  expect(emails.every((e) => e.includes('@')), `emails: ${emails.join(', ')}`).toBe(true);
  expect(new Set(emails).size, 'distinct emails').toBe(TABLE_ROWS.length);
  await logVerified('last row', staticTablePage.table.rows.last());
});
