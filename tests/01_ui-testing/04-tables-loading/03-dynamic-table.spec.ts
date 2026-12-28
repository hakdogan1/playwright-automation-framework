// https://qapractice.hakdogan.com/ui-testing/dynamic-table/

import { test, expect, tc } from '../../../fixtures';
import { DYNAMIC_PAGE_SIZE, DYNAMIC_USERS } from '../../../data/01_ui-testing/04-tables-loading/dynamic-table.data';
import { logVerified } from '../../../utils/log';

const names = (list: readonly { name: string }[]) => list.map((u) => u.name);
const byName = [...DYNAMIC_USERS].sort((a, b) => a.name.localeCompare(b.name));
const MIRA = DYNAMIC_USERS[1];

// Open the Dynamic Table page before each test
test.beforeEach(async ({ dynamicTablePage }) => {
  await dynamicTablePage.goto();
});

// Positive: the table shows 8 users on two pages
test('shows 8 users on two pages of 4', { tag: '@smoke', annotation: tc('TC-DTB-001') }, async ({ dynamicTablePage }) => {
  // Check the number of users and the first page
  await expect(dynamicTablePage.matchCount).toHaveText(`${DYNAMIC_USERS.length} matches`);
  await expect(dynamicTablePage.names()).toHaveText(names(DYNAMIC_USERS.slice(0, DYNAMIC_PAGE_SIZE)));
  await expect(dynamicTablePage.pageIndicator).toContainText('Page 1 / 2');
  await expect(dynamicTablePage.previous).toBeDisabled();
  await expect(dynamicTablePage.next).toBeEnabled();
  await logVerified('page', dynamicTablePage.pageIndicator);
});

// Positive: a user can search in every column, with small or big letters
test('search matches any column, ignoring case', { tag: '@functional', annotation: tc('TC-DTB-002') }, async ({ dynamicTablePage }) => {
  // Search "qa"
  await dynamicTablePage.search.fill('qa');

  // Check that only the QA users are left
  const qa = DYNAMIC_USERS.filter((u) => u.role.toLowerCase().includes('qa'));
  await expect(dynamicTablePage.matchCount).toHaveText(`${qa.length} matches`);
  await expect(dynamicTablePage.names()).toHaveText(names(qa));

  // Search "NOOR"
  await dynamicTablePage.search.fill('NOOR');

  // Check that only one user is left
  await expect(dynamicTablePage.matchCount).toHaveText('1 match');
  await expect(dynamicTablePage.names()).toHaveText(['Noor Khan']);
  await logVerified('users', dynamicTablePage.matchCount);
});

// Positive: a user can filter and search together
test('status filter and search combine', { tag: '@functional', annotation: tc('TC-DTB-003') }, async ({ dynamicTablePage }) => {
  // Filter by "Suspended"
  await dynamicTablePage.statusFilter.selectOption('Suspended');

  // Check that only suspended users are left
  await expect(dynamicTablePage.names()).toHaveText(names(DYNAMIC_USERS.filter((u) => u.status === 'Suspended')));

  // Also search "engineer"
  await dynamicTablePage.search.fill('engineer');

  // Check that only one user is left
  await expect(dynamicTablePage.names()).toHaveText(['Ivy Chen']);
  await expect(dynamicTablePage.matchCount).toHaveText('1 match');
  await logVerified('users', dynamicTablePage.matchCount);
});

// Negative: a search with no match shows a message
test('a search without matches shows the empty state and disables paging', { tag: '@negative', annotation: tc('TC-DTB-004') }, async ({ dynamicTablePage }) => {
  // Search "zzz"
  await dynamicTablePage.search.fill('zzz');

  // Check that the table is empty and there is no other page
  await expect(dynamicTablePage.matchCount).toHaveText('0 matches');
  await expect(dynamicTablePage.emptyState).toBeVisible();
  await expect(dynamicTablePage.pageIndicator).toContainText('Page 1 / 1');
  await expect(dynamicTablePage.previous).toBeDisabled();
  await expect(dynamicTablePage.next).toBeDisabled();
  await logVerified('users', dynamicTablePage.matchCount);
});

// Positive: a user can sort the names from A to Z and from Z to A
test('sorting by name toggles ascending and descending', { tag: '@functional', annotation: tc('TC-DTB-005') }, async ({ dynamicTablePage }) => {
  // Click the "Name" header
  await dynamicTablePage.sortByName.click();

  // Check the order from A to Z
  await expect(dynamicTablePage.sortByName).toHaveText('Name ↑');
  await expect(dynamicTablePage.names()).toHaveText(names(byName.slice(0, DYNAMIC_PAGE_SIZE)));

  // Click the "Name" header again
  await dynamicTablePage.sortByName.click();

  // Check the order from Z to A
  await expect(dynamicTablePage.sortByName).toHaveText('Name ↓');
  await expect(dynamicTablePage.names()).toHaveText(names([...byName].reverse().slice(0, DYNAMIC_PAGE_SIZE)));
  await logVerified('header', dynamicTablePage.sortByName);
});

// Edge case: there is no page after the last page
test('Next shows the second page and is disabled on the last page', { tag: '@edge', annotation: tc('TC-DTB-006') }, async ({ dynamicTablePage }) => {
  // Press "Next"
  await dynamicTablePage.next.click();

  // Check the users on page 2, and that "Next" is off
  await expect(dynamicTablePage.pageIndicator).toContainText('Page 2 / 2');
  await expect(dynamicTablePage.names()).toHaveText(names(DYNAMIC_USERS.slice(DYNAMIC_PAGE_SIZE)));
  await expect(dynamicTablePage.next).toBeDisabled();
  await expect(dynamicTablePage.previous).toBeEnabled();
  await logVerified('page', dynamicTablePage.pageIndicator);
});

// Positive: a user can change a row
test('editing a row and saving updates it', { tag: '@functional', annotation: tc('TC-DTB-007') }, async ({ dynamicTablePage }) => {
  const row = dynamicTablePage.row(MIRA.name);

  // Change the role to "QA Manager" and the status to "Invited", then save
  await dynamicTablePage.button(row, 'Edit').click();
  await dynamicTablePage.editor('Role', MIRA.id).fill('QA Manager');
  await dynamicTablePage.editor('Status', MIRA.id).selectOption('Invited');
  await dynamicTablePage.button(dynamicTablePage.table.rows.filter({ has: dynamicTablePage.editor('Name', MIRA.id) }), 'Save').click();

  // Check that the row shows the new values
  await expect(await dynamicTablePage.table.cell(row, 'Role')).toHaveText('QA Manager');
  await expect(await dynamicTablePage.table.cell(row, 'Status')).toHaveText('Invited');
  await expect(dynamicTablePage.lastAction).toHaveText(`Updated ${MIRA.name}`);
  await logVerified('message', dynamicTablePage.lastAction);
});

// Negative: Cancel keeps the old values
test('cancelling an edit keeps the original values', { tag: '@negative', annotation: tc('TC-DTB-008') }, async ({ dynamicTablePage }) => {
  const row = dynamicTablePage.row(MIRA.name);

  // Change the role, then press Cancel
  await dynamicTablePage.button(row, 'Edit').click();
  await dynamicTablePage.editor('Role', MIRA.id).fill('Changed role');
  await dynamicTablePage.button(dynamicTablePage.table.rows.filter({ has: dynamicTablePage.editor('Name', MIRA.id) }), 'Cancel').click();

  // Check that the row shows the old role
  await expect(await dynamicTablePage.table.cell(row, 'Role')).toHaveText(MIRA.role);
  await expect(dynamicTablePage.lastAction).toHaveText(`Cancelled editing ${MIRA.name}`);
  await logVerified('message', dynamicTablePage.lastAction);
});

// Edge case: page 2 goes away when all its rows are deleted
test('deleting rows updates the count and collapses empty pages', { tag: '@edge', annotation: tc('TC-DTB-009') }, async ({ dynamicTablePage }) => {
  // Go to page 2 and delete all four rows there
  await dynamicTablePage.next.click();
  for (const user of DYNAMIC_USERS.slice(DYNAMIC_PAGE_SIZE)) {
    await dynamicTablePage.button(dynamicTablePage.row(user.name), 'Delete').click();
    await expect(dynamicTablePage.lastAction).toHaveText(`Deleted ${user.name}`);
  }

  // Check that only the four users of page 1 are left
  await expect(dynamicTablePage.matchCount).toHaveText(`${DYNAMIC_PAGE_SIZE} matches`);
  await expect(dynamicTablePage.pageIndicator).toContainText('Page 1 / 1');
  await expect(dynamicTablePage.names()).toHaveText(names(DYNAMIC_USERS.slice(0, DYNAMIC_PAGE_SIZE)));
  await logVerified('page', dynamicTablePage.pageIndicator);
});
