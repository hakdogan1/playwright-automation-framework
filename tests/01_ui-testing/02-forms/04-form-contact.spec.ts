// https://qapractice.hakdogan.com/ui-testing/form-contact/

import { test, expect, tc } from '../../../fixtures';
import { CONTACT_MESSAGES, VALID_CONTACT } from '../../../data/01_ui-testing/02-forms/form-contact.data';
import { logVerified } from '../../../utils/log';

// Open the Contact Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ contactFormPage }) => {
  await contactFormPage.goto();
});

// Positive: a user can send a message
test('user can send a message', { tag: '@smoke', annotation: tc('TC-CNT-001') }, async ({ contactFormPage }) => {
  // Fill the form and click "Send message"
  await contactFormPage.fillForm(VALID_CONTACT);
  await contactFormPage.submit();

  // Check the success message
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(contactFormPage.form.message).toHaveText(CONTACT_MESSAGES.success);
  await expect(contactFormPage.form.errors).toHaveCount(0);
  await logVerified('message', contactFormPage.form.message);
});

// Negative: a user cannot send a message with a wrong email
test('user cannot send a message with a wrong email', { tag: '@negative', annotation: tc('TC-CNT-005') }, async ({ contactFormPage }) => {
  // Fill the form with a space in the email, then click "Send message"
  await contactFormPage.fillForm({ ...VALID_CONTACT, email: 'qa contact@example.test' });
  await contactFormPage.submit();

  // Check that this is the only error
  await expect(contactFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(contactFormPage.form.errors).toHaveText([CONTACT_MESSAGES.invalidEmail]);
  await logVerified('error', contactFormPage.form.errors);
});
