// https://qapractice.hakdogan.com/ui-testing/form-profile/

import { test, expect, tc } from '../../../fixtures';
import { IDLE_MESSAGE } from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { PROFILE_MESSAGES, VALID_PROFILE } from '../../../data/01_ui-testing/02-forms/form-profile.data';
import { jpegFile, pngFile, textFile } from '../../../data/synthetic-files';
import { logVerified } from '../../../utils/log';

// Open the Profile Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ profileFormPage }) => {
  await profileFormPage.goto();
});

// Positive: a user can update the profile
test('a complete profile is updated', { tag: '@smoke', annotation: tc('TC-PRF-001') }, async ({ profileFormPage }) => {
  // Fill the form and submit
  await profileFormPage.fillForm(VALID_PROFILE);
  await profileFormPage.submit();

  // Check the success message
  await expect(profileFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(profileFormPage.form.message).toHaveText(PROFILE_MESSAGES.success());
  await logVerified('message', profileFormPage.form.message);
});

for (const file of [pngFile('avatar.png'), jpegFile('avatar.JPG')]) {
  // Positive: a user can add a PNG or JPG picture
  test(`avatar "${file.name}" is accepted and named in the message`, { tag: '@functional', annotation: tc('TC-PRF-002') }, async ({ profileFormPage }) => {
    // Fill the form, choose a picture and submit
    await profileFormPage.fillForm({ ...VALID_PROFILE, avatar: file });
    await profileFormPage.submit();

    // Check that the message names the picture
    await expect(profileFormPage.form.message).toHaveText(PROFILE_MESSAGES.success(file.name));
    await logVerified('message', profileFormPage.form.message);
  });
}

// Negative: a text file is not a picture
test('an avatar that is not PNG or JPG is rejected', { tag: '@negative', annotation: tc('TC-PRF-003') }, async ({ profileFormPage }) => {
  // Fill the form, choose a text file and submit
  await profileFormPage.fillForm({ ...VALID_PROFILE, avatar: textFile('avatar.txt') });
  await profileFormPage.submit();

  // Check the error
  await expect(profileFormPage.form.errors).toHaveText([PROFILE_MESSAGES.fileType]);
  await logVerified('error', profileFormPage.form.errors);
});

// Negative: a wrong email and a wrong phone number show two errors
test('invalid email and phone are both reported', { tag: '@negative', annotation: tc('TC-PRF-004') }, async ({ profileFormPage }) => {
  // Submit the form with both mistakes
  await profileFormPage.fillForm({ ...VALID_PROFILE, email: 'qa.profile@', phone: '+49 30 123' });
  await profileFormPage.submit();

  // Check both errors
  await expect(profileFormPage.form.errors).toHaveText([PROFILE_MESSAGES.invalidEmail, PROFILE_MESSAGES.invalidPhone]);
  await logVerified('message', profileFormPage.form.message);
});

// Positive: Reset clears the form
test('Reset clears the text fields, the result and the avatar name', { tag: '@functional', annotation: tc('TC-PRF-005') }, async ({ profileFormPage }) => {
  // Update the profile with a picture
  await profileFormPage.fillForm({ ...VALID_PROFILE, avatar: pngFile('avatar.png') });
  await profileFormPage.submit();

  // Press Reset
  await profileFormPage.form.reset.click();

  // Check that the fields, the result and the file name are empty
  await expect(profileFormPage.form.message).toHaveText(IDLE_MESSAGE);
  for (const name of ['displayName', 'email', 'phone'] as const) await expect(profileFormPage.field(name), name).toHaveValue('');
  await expect(profileFormPage.form.form.getByText(/^Selected:/)).toHaveCount(0);
  await logVerified('message', profileFormPage.form.message);
});
