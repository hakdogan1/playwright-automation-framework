// https://qapractice.hakdogan.com/ui-testing/date-range/

import { test, expect, tc } from '../../../fixtures';
import { DATE_RANGE } from '../../../data/01_ui-testing/01-inputs-selection/date-range.data';
import { logVerified } from '../../../utils/log';

// Open the Date Range Picker page before each test. For the page, today is 15 January 2026
test.beforeEach(async ({ dateRangePage }) => {
  await dateRangePage.goto(DATE_RANGE.today);
});

// Positive: a user can pick a start day and an end day
test('user can pick a start day and an end day', { tag: '@smoke', annotation: tc('TC-DTR-002') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 10 January
  await dateRangePage.pick(10);

  // Check that only the start is set
  await expect(dateRangePage.chip).toHaveText('09:00 - 10/01/2026 → —');

  // Pick 20 January
  await dateRangePage.pick(20);

  // Check the full range
  await expect(dateRangePage.chip).toHaveText('09:00 - 10/01/2026 → 17:00 - 20/01/2026');
  await logVerified('range', dateRangePage.chip);
});

// Positive: the page swaps the days when the end is before the start
test('the page swaps the days when the end is before the start', { tag: '@functional', annotation: tc('TC-DTR-003') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 20 January, then 10 January
  await dateRangePage.pick(20, 10);

  // Check that 10 January is the start
  await expect(dateRangePage.chip).toHaveText('09:00 - 10/01/2026 → 17:00 - 20/01/2026');
  await logVerified('range', dateRangePage.chip);
});

// Negative: without days the range stays empty
test('without days the range stays empty', { tag: '@negative', annotation: tc('TC-DTR-011') }, async ({ dateRangePage }) => {
  // Change both times
  await dateRangePage.startTime.fill('06:00');
  await dateRangePage.endTime.fill('22:00');

  // Check that the range is empty
  await expect(dateRangePage.chip).toHaveText(DATE_RANGE.empty);

  // Open and close the calendar without picking
  await dateRangePage.openCalendar();
  await dateRangePage.toggle.click();

  // Check that the calendar is closed and the range is still empty
  await expect(dateRangePage.cells).toHaveCount(0);
  await expect(dateRangePage.chip).toHaveText(DATE_RANGE.empty);
  await logVerified('range', dateRangePage.chip);
});
