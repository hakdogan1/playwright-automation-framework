// https://qapractice.hakdogan.com/ui-testing/tables/

import { test, expect, tc } from '../../../fixtures';
import { DYNAMIC_PAGE_SIZE, DYNAMIC_USERS } from '../../../data/01_ui-testing/04-tables-loading/dynamic-table.data';
import { logVerified } from '../../../utils/log';

// This page shows the same table as the Dynamic Table page, so three short tests are enough here

const names = (list: readonly { name: string }[]) => list.map((u) => u.name);

// Open the Tables page before each test
test.beforeEach(async ({ tablesPage }) => {
  await tablesPage.goto();
});

// Positive: the page shows the table with the users
test('the Tables route renders the dynamic users table', { tag: '@smoke', annotation: tc('TC-TBS-001') }, async ({ tablesPage, page }) => {
  // Check the address, the number of users and the first page
  await expect(page).toHaveURL(/\/ui-testing\/tables\/$/);
  await expect(tablesPage.matchCount).toHaveText(`${DYNAMIC_USERS.length} matches`);
  await expect(tablesPage.names()).toHaveText(names(DYNAMIC_USERS.slice(0, DYNAMIC_PAGE_SIZE)));
  await expect(tablesPage.pageIndicator).toContainText('Page 1 / 2');
  await logVerified('users', tablesPage.matchCount);
});

// Positive: a user can filter and search
test('search and status filter work on this route', { tag: '@functional', annotation: tc('TC-TBS-002') }, async ({ tablesPage }) => {
  // Filter by "Suspended" and search "engineer"
  await tablesPage.statusFilter.selectOption('Suspended');
  await tablesPage.search.fill('engineer');

  // Check that only one user is left
  await expect(tablesPage.names()).toHaveText(['Ivy Chen']);
  await expect(tablesPage.matchCount).toHaveText('1 match');
  await logVerified('users', tablesPage.matchCount);
});

// Negative: a search with no match shows a message
test('a search without matches shows the empty state on this route', { tag: '@negative', annotation: tc('TC-TBS-003') }, async ({ tablesPage }) => {
  // Search "zzz"
  await tablesPage.search.fill('zzz');

  // Check that the table is empty
  await expect(tablesPage.matchCount).toHaveText('0 matches');
  await expect(tablesPage.emptyState).toBeVisible();
  await expect(tablesPage.next).toBeDisabled();
  await logVerified('users', tablesPage.matchCount);
});
