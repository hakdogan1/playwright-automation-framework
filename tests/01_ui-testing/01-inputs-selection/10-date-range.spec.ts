// https://qapractice.hakdogan.com/ui-testing/date-range/

import { test, expect, tc } from '../../../fixtures';
import { DEFAULT_TIMES, EMPTY_CHIP, MONTH_LENGTHS, OPEN_LABEL, TODAY, chip, chipPart, monthLabel } from '../../../data/01_ui-testing/01-inputs-selection/date-range.data';
import { logVerified } from '../../../utils/log';

const { year: Y, month: M } = TODAY;
const jan = (day: number, time: string) => chipPart(time, day, 1, 2026);

// Open the Date Range Picker page before each test. For the page, today is 15 January 2026
test.beforeEach(async ({ dateRangePage }) => {
  await dateRangePage.goto(TODAY.iso);
});

// Positive: a new page has no range, and the calendar opens and closes
test('starts empty with default times and toggles the calendar of the current month', { tag: '@smoke', annotation: tc('TC-DTR-001') }, async ({ dateRangePage }) => {
  // Check that there is no range, the times are the default ones and the calendar is closed
  await expect(dateRangePage.chip).toHaveText(EMPTY_CHIP);
  await expect(dateRangePage.startTime).toHaveValue(DEFAULT_TIMES.start);
  await expect(dateRangePage.endTime).toHaveValue(DEFAULT_TIMES.end);
  await expect(dateRangePage.toggle).toHaveText(OPEN_LABEL.closed);
  await expect(dateRangePage.cells).toHaveCount(0);

  // Open the calendar
  await dateRangePage.openCalendar();

  // Check that the calendar shows the 31 days of January
  await expect(dateRangePage.toggle).toHaveText(OPEN_LABEL.open);
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(Y, M));
  await expect(dateRangePage.cells).toHaveCount(31);
  await expect(dateRangePage.cells.first()).toHaveText('1');
  await expect(dateRangePage.cells.last()).toHaveText('31');

  // Close the calendar
  await dateRangePage.toggle.click();

  // Check that the calendar is closed
  await expect(dateRangePage.toggle).toHaveText(OPEN_LABEL.closed);
  await expect(dateRangePage.cells).toHaveCount(0);
  await logVerified('range', dateRangePage.chip);
});

// Positive: a user can pick a start day and an end day
test('picking a start and a later end day shows the range with the default times', { tag: '@smoke', annotation: tc('TC-DTR-002') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 10 January
  await dateRangePage.pick(10);

  // Check that only the start is set
  await expect(dateRangePage.chip).toHaveText(chip(jan(10, DEFAULT_TIMES.start), '—'));

  // Pick 20 January
  await dateRangePage.pick(20);

  // Check the full range
  await expect(dateRangePage.chip).toHaveText(chip(jan(10, DEFAULT_TIMES.start), jan(20, DEFAULT_TIMES.end)));
  await logVerified('range', dateRangePage.chip);
});

// Positive: the page swaps the days when the end is before the start
test('an end day before the start day swaps the two', { tag: '@functional', annotation: tc('TC-DTR-003') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 20 January, then 10 January
  await dateRangePage.pick(20, 10);

  // Check that 10 January is the start
  await expect(dateRangePage.chip).toHaveText(chip(jan(10, DEFAULT_TIMES.start), jan(20, DEFAULT_TIMES.end)));
  await logVerified('range', dateRangePage.chip);
});

// Positive: a user can set the times before and after picking the days
test('start and end times are applied to the range, also after the days are picked', { tag: '@functional', annotation: tc('TC-DTR-004') }, async ({ dateRangePage }) => {
  // Set the times to 08:15 and 18:45
  await dateRangePage.startTime.fill('08:15');
  await dateRangePage.endTime.fill('18:45');

  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 3 and 9 January
  await dateRangePage.pick(3, 9);

  // Check the days with the times
  await expect(dateRangePage.chip).toHaveText(chip(jan(3, '08:15'), jan(9, '18:45')));

  // Change the start time to 07:05 and the end time to 23:59
  await dateRangePage.startTime.fill('07:05');
  await dateRangePage.endTime.fill('23:59');

  // Check the new times
  await expect(dateRangePage.chip).toHaveText(chip(jan(3, '07:05'), jan(9, '23:59')));
  await logVerified('range', dateRangePage.chip);
});

// Positive: a third day starts a new range
test('a third pick starts a new range', { tag: '@functional', annotation: tc('TC-DTR-005') }, async ({ dateRangePage }) => {
  // Open the calendar and pick 10 and 20 January
  await dateRangePage.openCalendar();
  await dateRangePage.pick(10, 20);

  // Pick 25 January
  await dateRangePage.pick(25);

  // Check that only the new start is set
  await expect(dateRangePage.chip).toHaveText(chip(jan(25, DEFAULT_TIMES.start), '—'));

  // Pick 5 January
  await dateRangePage.pick(5);

  // Check the new range
  await expect(dateRangePage.chip).toHaveText(chip(jan(5, DEFAULT_TIMES.start), jan(25, DEFAULT_TIMES.end)));
  await logVerified('range', dateRangePage.chip);
});

// Positive: Reset removes the days, but keeps the times and the month
test('Reset clears the days but keeps the times, the open calendar and the viewed month', { tag: '@functional', annotation: tc('TC-DTR-006') }, async ({ dateRangePage }) => {
  // Set the time to 10:30, go to February and pick two days
  await dateRangePage.startTime.fill('10:30');
  await dateRangePage.openCalendar();
  await dateRangePage.nextMonth.click();
  await dateRangePage.pick(2, 12);
  await expect(dateRangePage.chip).toHaveText(chip(chipPart('10:30', 2, 2, 2026), chipPart(DEFAULT_TIMES.end, 12, 2, 2026)));

  // Press Reset
  await dateRangePage.reset.click();

  // Check that only the days are gone
  await expect(dateRangePage.chip).toHaveText(EMPTY_CHIP);
  await expect(dateRangePage.startTime).toHaveValue('10:30');
  await expect(dateRangePage.endTime).toHaveValue(DEFAULT_TIMES.end);
  await expect(dateRangePage.toggle).toHaveText(OPEN_LABEL.open);
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(2026, 2));
  await logVerified('range', dateRangePage.chip);
});

// Edge case: start and end can be the same day
test('picking the same day twice gives a one-day range', { tag: '@edge', annotation: tc('TC-DTR-007') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Pick 15 January twice
  await dateRangePage.pick(15, 15);

  // Check that both sides show 15 January
  await expect(dateRangePage.chip).toHaveText(chip(jan(15, DEFAULT_TIMES.start), jan(15, DEFAULT_TIMES.end)));
  await logVerified('range', dateRangePage.chip);
});

// Edge case: a range can go from one year to the next
test('month navigation crosses years and a range can span months in either order', { tag: '@edge', annotation: tc('TC-DTR-008') }, async ({ dateRangePage }) => {
  // Open the calendar
  await dateRangePage.openCalendar();

  // Go back to December 2025
  await dateRangePage.prevMonth.click();

  // Check that the calendar shows December 2025
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(2025, 12));
  await expect(dateRangePage.cells).toHaveCount(31);

  // Pick 28 December 2025, go to January 2026, pick 4 January
  await dateRangePage.pick(28);
  await dateRangePage.nextMonth.click();
  await dateRangePage.pick(4);

  // Check the range from December to January
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(2026, 1));
  await expect(dateRangePage.chip).toHaveText(chip(chipPart(DEFAULT_TIMES.start, 28, 12, 2025), jan(4, DEFAULT_TIMES.end)));

  // Start a new range on 5 February, then pick 25 January
  await dateRangePage.nextMonth.click();
  await dateRangePage.pick(5);
  await dateRangePage.prevMonth.click();
  await dateRangePage.pick(25);

  // Check that the earlier day is the start
  await expect(dateRangePage.chip).toHaveText(chip(jan(25, DEFAULT_TIMES.start), chipPart(DEFAULT_TIMES.end, 5, 2, 2026)));
  await logVerified('range', dateRangePage.chip);
});

for (const m of MONTH_LENGTHS) {
  // Edge case: every month has the right number of days, also in a leap year
  test(`the calendar of ${m.year}-${String(m.month).padStart(2, '0')} has ${m.days} days`, { tag: '@edge', annotation: tc('TC-DTR-009') }, async ({ dateRangePage }) => {
    // Open the page on a day in this month
    await dateRangePage.goto(m.iso);

    // Open the calendar
    await dateRangePage.openCalendar();

    // Check the month and the number of days
    await expect(dateRangePage.viewMonth).toHaveText(monthLabel(m.year, m.month));
    await expect(dateRangePage.cells).toHaveCount(m.days);
    await expect(dateRangePage.cells.last()).toHaveText(String(m.days));
    await logVerified('month', dateRangePage.viewMonth);
  });
}

// Edge case: the range stays when the user closes and opens the calendar
test('closing and reopening the calendar keeps the range and the viewed month', { tag: '@edge', annotation: tc('TC-DTR-010') }, async ({ dateRangePage }) => {
  // Pick 6 January and 3 February
  await dateRangePage.openCalendar();
  await dateRangePage.pick(6);
  await dateRangePage.nextMonth.click();
  await dateRangePage.pick(3);
  const range = chip(jan(6, DEFAULT_TIMES.start), chipPart(DEFAULT_TIMES.end, 3, 2, 2026));
  await expect(dateRangePage.chip).toHaveText(range);

  // Close and reopen the calendar
  await dateRangePage.toggle.click();
  await expect(dateRangePage.cells).toHaveCount(0);
  await dateRangePage.openCalendar();

  // Check that the range and the month are the same
  await expect(dateRangePage.chip).toHaveText(range);
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(2026, 2));
  await logVerified('range', dateRangePage.chip);
});

// Negative: without days the range stays empty
test('changing times or pressing Reset without picked days leaves the range empty', { tag: '@negative', annotation: tc('TC-DTR-011') }, async ({ dateRangePage }) => {
  // Change both times and press Reset with the calendar closed
  await dateRangePage.startTime.fill('06:00');
  await dateRangePage.endTime.fill('22:00');
  await dateRangePage.reset.click();

  // Check that the times changed, but the range is empty
  await expect(dateRangePage.chip).toHaveText(EMPTY_CHIP);
  await expect(dateRangePage.startTime).toHaveValue('06:00');
  await expect(dateRangePage.endTime).toHaveValue('22:00');
  await expect(dateRangePage.toggle).toHaveText(OPEN_LABEL.closed);

  // Open the calendar and press Reset without picking
  await dateRangePage.openCalendar();
  await dateRangePage.reset.click();

  // Check that the range is still empty
  await expect(dateRangePage.chip).toHaveText(EMPTY_CHIP);
  await expect(dateRangePage.viewMonth).toHaveText(monthLabel(Y, M));
  await logVerified('range', dateRangePage.chip);
});
