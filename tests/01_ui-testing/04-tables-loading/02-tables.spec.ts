// https://qapractice.hakdogan.com/ui-testing/tables/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Tables page before each test
test.beforeEach(async ({ tablesPage }) => {
  await tablesPage.goto();
});

// Positive: a user can find a person with the filter and the search
test('user can find a person with the filter and the search', { tag: '@smoke', annotation: tc('TC-TBS-002') }, async ({ tablesPage }) => {
  // Choose the status "Suspended" and search "engineer"
  await tablesPage.statusFilter.selectOption('Suspended');
  await tablesPage.search.fill('engineer');

  // Check that only one person is in the table
  await expect(tablesPage.names()).toHaveText(['Ivy Chen']);
  await expect(tablesPage.matchCount).toHaveText('1 match');
  await logVerified('person', tablesPage.names());
});

// Negative: a search with no match shows a message
test('search with no match shows a message', { tag: '@negative', annotation: tc('TC-TBS-003') }, async ({ tablesPage }) => {
  // Search "zzz"
  await tablesPage.search.fill('zzz');

  // Check that nobody is in the table and the message shows
  await expect(tablesPage.matchCount).toHaveText('0 matches');
  await expect(tablesPage.emptyState).toBeVisible();
  await logVerified('message', tablesPage.emptyState);
});
