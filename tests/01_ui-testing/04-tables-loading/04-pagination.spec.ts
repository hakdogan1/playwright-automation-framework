// https://qapractice.hakdogan.com/ui-testing/pagination/

import { test, expect, tc } from '../../../fixtures';
import { PAGE_1, PAGE_2 } from '../../../data/01_ui-testing/04-tables-loading/pagination.data';
import { logVerified } from '../../../utils/log';

// Open the Pagination page before each test
test.beforeEach(async ({ paginationPage }) => {
  await paginationPage.goto();
});

// Positive: a user can go to the next page and back
test('user can go to the next page and back', { tag: '@smoke', annotation: tc('TC-PAG-002') }, async ({ paginationPage }) => {
  // Click "Next" and check records 6 to 10
  await paginationPage.paginator.next.click();
  await expect(paginationPage.currentPage).toHaveText('Page 2 of 3');
  await expect(paginationPage.records).toContainText([...PAGE_2]);

  // Click "Previous" and check records 1 to 5
  await paginationPage.paginator.previous.click();
  await expect(paginationPage.currentPage).toHaveText('Page 1 of 3');
  await expect(paginationPage.records).toContainText([...PAGE_1]);
  await logVerified('page', paginationPage.currentPage);
});

// Negative: a user cannot go before the first page or after the last page
test('user cannot go before the first page or after the last page', { tag: '@negative', annotation: tc('TC-PAG-006') }, async ({ paginationPage }) => {
  // Check that "Previous" is off on page 1
  await expect(paginationPage.paginator.previous).toBeDisabled();
  await expect(paginationPage.paginator.next).toBeEnabled();

  // Go to page 3 and check that "Next" is off
  await paginationPage.paginator.buttonFor(3).click();
  await expect(paginationPage.currentPage).toHaveText('Page 3 of 3');
  await expect(paginationPage.paginator.next).toBeDisabled();
  await expect(paginationPage.paginator.previous).toBeEnabled();
  await logVerified('page', paginationPage.currentPage);
});
