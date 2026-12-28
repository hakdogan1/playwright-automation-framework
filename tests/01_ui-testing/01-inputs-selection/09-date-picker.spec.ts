// https://qapractice.hakdogan.com/ui-testing/date-picker/

import { test, expect, tc } from '../../../fixtures';
import { DATE_PICKER, pickDayLabel } from '../../../data/01_ui-testing/01-inputs-selection/date-picker.data';
import { chipPart } from '../../../data/01_ui-testing/01-inputs-selection/date-range.data';
import { logVerified } from '../../../utils/log';

const jan = (day: number, time: string) => chipPart(time, day, 1, 2026);

// Open the Date Picker page before each test. For the page, today is 15 January 2026
test.beforeEach(async ({ datePickerPage }) => {
  await datePickerPage.goto(DATE_PICKER.today);
});

// Positive: a new page has no date, and the calendar opens on the current month
test('starts empty and the calendar shows the current month', { tag: '@smoke', annotation: tc('TC-DTP-001') }, async ({ datePickerPage }) => {
  // Check that there is no date and the calendar is closed
  await expect(datePickerPage.combined).toHaveValue('');
  await expect(datePickerPage.combined).toHaveAttribute('placeholder', DATE_PICKER.placeholder);
  await expect(datePickerPage.combined).toHaveAttribute('readonly', '');
  await expect(datePickerPage.time).toHaveValue(DATE_PICKER.defaultTime);
  await expect(datePickerPage.toggle).toHaveText(DATE_PICKER.open.closed);
  await expect(datePickerPage.cells).toHaveCount(0);

  // Open the calendar
  await datePickerPage.openCalendar();

  // Check that the calendar shows the 31 days of January
  await expect(datePickerPage.toggle).toHaveText(DATE_PICKER.open.open);
  await expect(datePickerPage.viewMonth).toHaveText(pickDayLabel(2026, 1));
  await expect(datePickerPage.cells).toHaveCount(31);
  await logVerified('month', datePickerPage.viewMonth);
});

// Positive: a user can pick a day
test('picking a day fills the combined field and closes the calendar', { tag: '@smoke', annotation: tc('TC-DTP-002') }, async ({ datePickerPage }) => {
  // Open the calendar
  await datePickerPage.openCalendar();

  // Pick 10 January
  await datePickerPage.day(10).click();

  // Check that the field shows the date and the calendar is closed
  await expect(datePickerPage.combined).toHaveValue(jan(10, DATE_PICKER.defaultTime));
  await expect(datePickerPage.cells).toHaveCount(0);
  await expect(datePickerPage.toggle).toHaveText(DATE_PICKER.open.closed);
  await logVerified('date', datePickerPage.combined);
});

// Positive: a user can set the time before and after picking the day
test('the time is applied before and after the day is picked', { tag: '@functional', annotation: tc('TC-DTP-003') }, async ({ datePickerPage }) => {
  // Set the time to 08:15 and pick 3 January
  await datePickerPage.time.fill('08:15');
  await datePickerPage.openCalendar();
  await datePickerPage.day(3).click();
  await expect(datePickerPage.combined).toHaveValue(jan(3, '08:15'));

  // Change the time to 23:59
  await datePickerPage.time.fill('23:59');

  // Check the new time
  await expect(datePickerPage.combined).toHaveValue(jan(3, '23:59'));
  await logVerified('date', datePickerPage.combined);
});

// Positive: a user can pick another day
test('picking another day replaces the date', { tag: '@functional', annotation: tc('TC-DTP-004') }, async ({ datePickerPage }) => {
  // Pick 10 January
  await datePickerPage.openCalendar();
  await datePickerPage.day(10).click();

  // Reopen and pick 20 January
  await datePickerPage.openCalendar();
  await datePickerPage.day(20).click();

  // Check that the field shows the new day
  await expect(datePickerPage.combined).toHaveValue(jan(20, DATE_PICKER.defaultTime));
  await logVerified('date', datePickerPage.combined);
});

// Edge case: a user can go back to a month in the last year
test('a day in another month and year can be picked, and the calendar reopens there', { tag: '@edge', annotation: tc('TC-DTP-005') }, async ({ datePickerPage }) => {
  // Open the calendar
  await datePickerPage.openCalendar();

  // Go to December 2025 and pick 31
  await datePickerPage.prevMonth.click();
  await expect(datePickerPage.viewMonth).toHaveText(pickDayLabel(2025, 12));
  await datePickerPage.day(31).click();

  // Check that the field shows 31 December 2025
  await expect(datePickerPage.combined).toHaveValue(chipPart(DATE_PICKER.defaultTime, 31, 12, 2025));

  // Reopen the calendar
  await datePickerPage.openCalendar();

  // Check that the calendar opens on December 2025
  await expect(datePickerPage.viewMonth).toHaveText(pickDayLabel(2025, 12));
  await logVerified('date', datePickerPage.combined);
});

// Edge case: February has 29 days in a leap year
test('29 February exists in a leap year', { tag: '@edge', annotation: tc('TC-DTP-006') }, async ({ datePickerPage }) => {
  // Open the page with today = 15 February 2028
  await datePickerPage.goto('2028-02-15T12:00:00Z');

  // Open the calendar
  await datePickerPage.openCalendar();

  // Check that there are 29 days
  await expect(datePickerPage.cells).toHaveCount(29);

  // Pick 29 February
  await datePickerPage.day(29).click();

  // Check that the field shows 29 February
  await expect(datePickerPage.combined).toHaveValue(chipPart(DATE_PICKER.defaultTime, 29, 2, 2028));
  await logVerified('date', datePickerPage.combined);
});

// Negative: without a day the field stays empty
test('changing the time or closing the calendar without a day leaves the field empty', { tag: '@negative', annotation: tc('TC-DTP-007') }, async ({ datePickerPage }) => {
  // Change the time to 14:30
  await datePickerPage.time.fill('14:30');

  // Check that the field is empty
  await expect(datePickerPage.combined).toHaveValue('');

  // Open and close the calendar without picking
  await datePickerPage.openCalendar();
  await datePickerPage.toggle.click();

  // Check that the calendar is closed and the field is still empty
  await expect(datePickerPage.cells).toHaveCount(0);
  await expect(datePickerPage.combined).toHaveValue('');
  await logVerified('date', datePickerPage.combined);
});
