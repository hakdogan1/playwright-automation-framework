// https://qapractice.hakdogan.com/ui-testing/date-picker/

import { test, expect, tc } from '../../../fixtures';
import { DATE_PICKER } from '../../../data/01_ui-testing/01-inputs-selection/date-picker.data';
import { logVerified } from '../../../utils/log';

// Open the Date Picker page before each test. For the page, today is 15 January 2026
test.beforeEach(async ({ datePickerPage }) => {
  await datePickerPage.goto(DATE_PICKER.today);
});

// Positive: a user can pick a day
test('user can pick a day', { tag: '@smoke', annotation: tc('TC-DTP-002') }, async ({ datePickerPage }) => {
  // Open the calendar
  await datePickerPage.openCalendar();

  // Pick 10 January
  await datePickerPage.day(10).click();

  // Check that the field shows the date and the calendar is closed
  await expect(datePickerPage.combined).toHaveValue('09:00 - 10/01/2026');
  await expect(datePickerPage.cells).toHaveCount(0);
  await logVerified('date', datePickerPage.combined);
});

// Negative: without a day the field stays empty
test('without a day the field stays empty', { tag: '@negative', annotation: tc('TC-DTP-007') }, async ({ datePickerPage }) => {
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
