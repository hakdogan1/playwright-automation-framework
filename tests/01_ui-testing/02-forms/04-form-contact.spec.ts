// https://qapractice.hakdogan.com/ui-testing/form-contact/

import { test, expect, tc } from '../../../fixtures';
import { CONTACT_MESSAGES, CONTACT_MESSAGE_MIN, VALID_CONTACT } from '../../../data/01_ui-testing/02-forms/form-contact.data';
import { IDLE_MESSAGE, issuesMessage } from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { pngFile } from '../../../data/synthetic-files';
import { logVerified } from '../../../utils/log';

// Open the Contact Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ contactFormPage }) => {
  await contactFormPage.goto();
});

// Positive: a user can send a message
test('a complete message without attachment is sent', { tag: '@smoke', annotation: tc('TC-CNT-001') }, async ({ contactFormPage }) => {
  // Fill the form and submit
  await contactFormPage.fillForm(VALID_CONTACT);
  await contactFormPage.submit();

  // Check the success message
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(contactFormPage.form.message).toHaveText(CONTACT_MESSAGES.success());
  await logVerified('message', contactFormPage.form.message);
});

// Positive: a user can send a message with a file
test('an attachment is named in the selection and in the success message', { tag: '@functional', annotation: tc('TC-CNT-002') }, async ({ contactFormPage }) => {
  // Fill the form and choose a file
  await contactFormPage.fillForm({ ...VALID_CONTACT, attachment: pngFile('evidence.png') });

  // Check that the page shows the file name
  await expect(contactFormPage.form.form.getByText('Selected: evidence.png', { exact: true })).toBeVisible();

  // Submit the form
  await contactFormPage.submit();

  // Check that the message names the file
  await expect(contactFormPage.form.message).toHaveText(CONTACT_MESSAGES.success('evidence.png'));
  await logVerified('message', contactFormPage.form.message);
});

// Negative: an empty form shows every error
test('an empty submit reports all six issues in order', { tag: '@negative', annotation: tc('TC-CNT-003') }, async ({ contactFormPage }) => {
  // Submit the empty form
  await contactFormPage.submit();

  // Check the six errors and their order
  await expect(contactFormPage.form.errors).toHaveText([...CONTACT_MESSAGES.emptyErrors]);
  await expect(contactFormPage.form.message).toHaveText(issuesMessage(CONTACT_MESSAGES.emptyErrors.length));
  await logVerified('message', contactFormPage.form.message);
});

// Edge case: the message needs at least 20 characters, and spaces do not count
test('the message needs 20 characters after trimming', { tag: '@edge', annotation: tc('TC-CNT-004') }, async ({ contactFormPage }) => {
  const nineteen = 'x'.repeat(CONTACT_MESSAGE_MIN - 1);

  // 19 characters padded with spaces
  await contactFormPage.fillForm({ ...VALID_CONTACT, message: `  ${nineteen}  ` });
  await contactFormPage.submit();

  // Check the error
  await expect(contactFormPage.form.errors).toHaveText([CONTACT_MESSAGES.tooShort]);

  // Exactly 20 characters
  await contactFormPage.fillForm({ message: `${nineteen}y` });
  await contactFormPage.submit();

  // Check that the form was sent
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'success');
  await logVerified('message', contactFormPage.form.message);
});

// Negative: a user cannot send the form with a wrong email
test('an invalid email is rejected', { tag: '@negative', annotation: tc('TC-CNT-005') }, async ({ contactFormPage }) => {
  // Submit the form with a space in the email
  await contactFormPage.fillForm({ ...VALID_CONTACT, email: 'qa contact@example.test' });
  await contactFormPage.submit();

  // Check the error
  await expect(contactFormPage.form.errors).toHaveText(['Email must be valid.']);
  await logVerified('error', contactFormPage.form.errors);
});

// Positive: Reset clears the form
test('Reset clears the text fields, the result and the attachment name', { tag: '@functional', annotation: tc('TC-CNT-006') }, async ({ contactFormPage }) => {
  // Send the form with a file
  await contactFormPage.fillForm({ ...VALID_CONTACT, attachment: pngFile('evidence.png') });
  await contactFormPage.submit();
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'success');

  // Press Reset
  await contactFormPage.form.reset.click();

  // Check that the fields, the result and the file name are empty
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'idle');
  await expect(contactFormPage.form.message).toHaveText(IDLE_MESSAGE);
  for (const name of ['fullName', 'email', 'subject', 'message'] as const) await expect(contactFormPage.field(name), name).toHaveValue('');
  await expect(contactFormPage.form.form.getByText(/^Selected:/)).toHaveCount(0);
  await logVerified('message', contactFormPage.form.message);
});
