// https://qapractice.hakdogan.com/ui-testing/form-profile/

import { test, expect, tc } from '../../../fixtures';
import { PROFILE_MESSAGES, VALID_PROFILE } from '../../../data/01_ui-testing/02-forms/form-profile.data';
import { textFile } from '../../../data/synthetic-files';
import { logVerified } from '../../../utils/log';

// Open the Profile Update Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ profileFormPage }) => {
  await profileFormPage.goto();
});

// Positive: a user can update the profile
test('user can update the profile', { tag: '@smoke', annotation: tc('TC-PRF-001') }, async ({ profileFormPage }) => {
  // Fill the form and click "Update profile"
  await profileFormPage.fillForm(VALID_PROFILE);
  await profileFormPage.submit();

  // Check the success message
  await expect(profileFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(profileFormPage.form.message).toHaveText(PROFILE_MESSAGES.success);
  await expect(profileFormPage.form.errors).toHaveCount(0);
  await logVerified('message', profileFormPage.form.message);
});

// Negative: a user cannot use a text file as a profile picture
test('user cannot use a text file as a profile picture', { tag: '@negative', annotation: tc('TC-PRF-003') }, async ({ profileFormPage }) => {
  // Fill the form, choose a text file as the picture, then click "Update profile"
  await profileFormPage.fillForm({ ...VALID_PROFILE, avatar: textFile('avatar.txt') });
  await profileFormPage.submit();

  // Check that this is the only error
  await expect(profileFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(profileFormPage.form.errors).toHaveText([PROFILE_MESSAGES.fileType]);
  await logVerified('error', profileFormPage.form.errors);
});
