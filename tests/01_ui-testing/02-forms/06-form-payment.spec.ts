// https://qapractice.hakdogan.com/ui-testing/form-payment/

import { test, expect, tc } from '../../../fixtures';
import { EXPIRIES, PAYMENT_MESSAGES, VALID_PAYMENT } from '../../../data/01_ui-testing/02-forms/form-payment.data';
import { logVerified } from '../../../utils/log';

// Open the Payment Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ paymentFormPage }) => {
  await paymentFormPage.goto();
});

// Positive: a user can pay with a test card
test('user can pay with a test card', { tag: '@smoke', annotation: tc('TC-PAY-007') }, async ({ paymentFormPage }) => {
  // Fill the form and click "Pay with test card"
  await paymentFormPage.fillForm(VALID_PAYMENT);
  await paymentFormPage.submit();

  // Check the success message
  await expect(paymentFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(paymentFormPage.form.message).toHaveText(PAYMENT_MESSAGES.success);
  await expect(paymentFormPage.form.errors).toHaveCount(0);
  await logVerified('message', paymentFormPage.form.message);
});

// Negative: a user cannot pay when the card number has letters
test('user cannot pay when the card number has letters', { tag: '@negative', annotation: tc('TC-PAY-003') }, async ({ paymentFormPage }) => {
  // Fill the form with letters in the card number, then click "Pay with test card"
  await paymentFormPage.fillForm({ ...VALID_PAYMENT, cardNumber: 'abcd efgh ijkl mnop' });
  await paymentFormPage.submit();

  // Check that this is the only error
  await expect(paymentFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(paymentFormPage.form.errors).toHaveText([PAYMENT_MESSAGES.cardFormat]);
  await logVerified('error', paymentFormPage.form.errors);
});

for (const expiry of EXPIRIES) {
  // Edge case: the expiry date is MM/YY, with a year from 26
  test(`expiry date "${expiry.value}" is ${expiry.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-PAY-004') }, async ({ paymentFormPage }) => {
    // Fill the form with this expiry date, then click the button
    await paymentFormPage.fillForm({ ...VALID_PAYMENT, expiry: expiry.value });
    await paymentFormPage.submit();

    // Check the errors (no error means the expiry date is correct)
    await expect(paymentFormPage.form.result).toHaveAttribute('data-state', expiry.valid ? 'success' : 'error');
    await expect(paymentFormPage.form.errors).toHaveText(expiry.valid ? [] : [PAYMENT_MESSAGES.expiry]);
    await logVerified('message', paymentFormPage.form.message);
  });
}
