// https://qapractice.hakdogan.com/demo-shop/bug-reports/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: a visitor can report a bug that they saw
test('a bug that the visitor saw can be reported', { tag: '@functional', annotation: tc('TC-DSH-022') }, async ({ catalogPage, bugReportsPage }) => {
  // Open the shop in Bug Hunt mode and search in small letters: this is BUG-2
  await catalogPage.goto({ mode: 'bug-hunt' });
  await catalogPage.searchFor('water bottle');
  await expect(catalogPage.emptyState).toBeVisible();

  // Report the bug
  await bugReportsPage.goto({ mode: 'bug-hunt' });
  await bugReportsPage.report('Search', 'Small letters find nothing');

  // Check the answer
  await expect(bugReportsPage.result).toContainText('Correct! You found BUG-2');
  await logVerified('answer', bugReportsPage.result);
});

// Negative: a visitor cannot guess a bug
test('a bug that the visitor did not see cannot be reported', { tag: '@negative', annotation: tc('TC-DSH-023') }, async ({ bugReportsPage }) => {
  // Open the page and report a bug without a test
  await bugReportsPage.goto({ mode: 'bug-hunt' });
  await bugReportsPage.report('Search', 'Small letters find nothing');

  // Check the answer
  await expect(bugReportsPage.result).toHaveText('Try it in the shop first. Then report it.');
  await logVerified('answer', bugReportsPage.result);
});

// Edge case: there are no bugs in Standard mode
test('Standard mode shows the 15 reports but no form', { tag: '@edge', annotation: tc('TC-DSH-024') }, async ({ bugReportsPage }) => {
  // Open the page in Standard mode
  await bugReportsPage.goto({ mode: 'standard' });

  // Check the list, the button to Bug Hunt and that there is no form
  await expect(bugReportsPage.reports).toHaveCount(15);
  await expect(bugReportsPage.goToBugHunt).toBeVisible();
  await expect(bugReportsPage.reportButton).toHaveCount(0);
  await logVerified('button', bugReportsPage.goToBugHunt);
});
