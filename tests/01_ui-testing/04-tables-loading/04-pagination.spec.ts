// https://qapractice.hakdogan.com/ui-testing/pagination/

import { test, expect, tc } from '../../../fixtures';
import { PAGE_SIZE, TOTAL_RECORDS, expectedRecord } from '../../../data/01_ui-testing/04-tables-loading/pagination.data';
import { logVerified } from '../../../utils/log';

const TOTAL_PAGES = TOTAL_RECORDS / PAGE_SIZE;
const idsOnPage = (page: number) => Array.from({ length: PAGE_SIZE }, (_, i) => (page - 1) * PAGE_SIZE + i + 1);

// Open the Pagination page before each test
test.beforeEach(async ({ paginationPage }) => {
  await paginationPage.goto();
});

// Positive: page 1 shows records 1 to 5
test('the first page shows records 1–5 and Previous is disabled', { tag: '@smoke', annotation: tc('TC-PAG-001') }, async ({ paginationPage }) => {
  // Check the records, and that "Previous" is off
  await expect(paginationPage.currentPage).toHaveText(`Page 1 of ${TOTAL_PAGES}`);
  await expect(paginationPage.records).toHaveText(idsOnPage(1).map((id) => expectedRecord(id).text));
  await expect(paginationPage.visibleRange).toHaveText(`Showing records 1–5 of ${TOTAL_RECORDS}`);
  await expect(paginationPage.paginator.previous).toBeDisabled();
  await expect(paginationPage.paginator.next).toBeEnabled();
  await expect(paginationPage.paginator.current).toHaveText('1');
  await logVerified('range', paginationPage.visibleRange);
});

// Positive: a user can go to the next page and back
test('Next moves to page 2 and Previous returns', { tag: '@functional', annotation: tc('TC-PAG-002') }, async ({ paginationPage }) => {
  // Press "Next"
  await paginationPage.paginator.next.click();

  // Check that page 2 shows records 6 to 10
  await expect(paginationPage.currentPage).toHaveText(`Page 2 of ${TOTAL_PAGES}`);
  await expect(paginationPage.records).toHaveText(idsOnPage(2).map((id) => expectedRecord(id).text));
  await expect(paginationPage.visibleRange).toHaveText(`Showing records 6–10 of ${TOTAL_RECORDS}`);

  // Press "Previous"
  await paginationPage.paginator.previous.click();

  // Check that page 1 is open again
  await expect(paginationPage.currentPage).toHaveText(`Page 1 of ${TOTAL_PAGES}`);
  await logVerified('page', paginationPage.currentPage);
});

// Edge case: there is no page after the last page
test('the last page shows the final records and disables Next', { tag: '@edge', annotation: tc('TC-PAG-003') }, async ({ paginationPage }) => {
  // Go to the last page
  await paginationPage.paginator.buttonFor(TOTAL_PAGES).click();

  // Check records 11 to 15, and that "Next" is off
  await expect(paginationPage.currentPage).toHaveText(`Page ${TOTAL_PAGES} of ${TOTAL_PAGES}`);
  await expect(paginationPage.records).toHaveText(idsOnPage(TOTAL_PAGES).map((id) => expectedRecord(id).text));
  await expect(paginationPage.visibleRange).toHaveText(`Showing records 11–15 of ${TOTAL_RECORDS}`);
  await expect(paginationPage.paginator.next).toBeDisabled();
  await expect(paginationPage.paginator.current).toHaveText(String(TOTAL_PAGES));
  await logVerified('range', paginationPage.visibleRange);
});

// Positive: a user can go directly to a page
test('page buttons jump directly and mark the current page', { tag: '@functional', annotation: tc('TC-PAG-004') }, async ({ paginationPage }) => {
  for (const n of [3, 1, 2]) {
    // Go to page 3, then 1, then 2: each time the right records show
    await paginationPage.paginator.buttonFor(n).click();

    await expect(paginationPage.paginator.current).toHaveText(String(n));
    await expect(paginationPage.records.first()).toHaveText(expectedRecord(idsOnPage(n)[0] ?? 1).text);
  }
  await logVerified('page', paginationPage.currentPage);
});

// Edge case: every third record is "Ready"
test('record statuses follow the data set (every third record is Ready)', { tag: '@edge', annotation: tc('TC-PAG-005') }, async ({ paginationPage }) => {
  // Check the status of the five records on page 1
  for (const id of idsOnPage(1)) {
    await expect(paginationPage.records.nth(id - 1)).toContainText(expectedRecord(id).status);
  }
  await logVerified('first record', paginationPage.records.first());
});

// Negative: "Previous" is off on the first page, "Next" is off on the last page
test('boundary controls: Previous only disabled on the first page, Next only on the last', { tag: '@negative', annotation: tc('TC-PAG-006') }, async ({ paginationPage }) => {
  const expected = [
    { page: 1, previous: false, next: true },
    { page: 2, previous: true, next: true },
    { page: TOTAL_PAGES, previous: true, next: false },
  ];
  for (const e of expected) {
    // Go to each page and check both buttons
    await paginationPage.paginator.buttonFor(e.page).click();

    await expect(paginationPage.paginator.previous).toBeEnabled({ enabled: e.previous });
    await expect(paginationPage.paginator.next).toBeEnabled({ enabled: e.next });
  }
  await logVerified('page', paginationPage.currentPage);
});
