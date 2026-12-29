// https://qapractice.hakdogan.com/ui-testing/form-checkout/

import { test, expect, tc } from '../../../fixtures';
import { CHECKOUT_MESSAGES, VALID_CHECKOUT } from '../../../data/01_ui-testing/02-forms/form-checkout.data';
import { logVerified } from '../../../utils/log';

// Open the Checkout Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ checkoutFormPage }) => {
  await checkoutFormPage.goto();
});

// Positive: a user can order
test('user can order', { tag: '@smoke', annotation: tc('TC-CKO-001') }, async ({ checkoutFormPage }) => {
  // Fill the form and click "Submit order"
  await checkoutFormPage.fillForm(VALID_CHECKOUT);
  await checkoutFormPage.submit();

  // Check the success message
  await expect(checkoutFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(checkoutFormPage.form.message).toHaveText(CHECKOUT_MESSAGES.success);
  await expect(checkoutFormPage.form.errors).toHaveCount(0);
  await logVerified('message', checkoutFormPage.form.message);
});

// Negative: a user cannot order when the payment is declined
test('user cannot order when the payment is declined', { tag: '@negative', annotation: tc('TC-CKO-002') }, async ({ checkoutFormPage }) => {
  // Fill the form with the declined test card, then click "Submit order"
  await checkoutFormPage.fillForm({ ...VALID_CHECKOUT, paymentMethod: 'test-declined' });
  await checkoutFormPage.submit();

  // Check that this is the only error
  await expect(checkoutFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(checkoutFormPage.form.errors).toHaveText([CHECKOUT_MESSAGES.declined]);
  await logVerified('error', checkoutFormPage.form.errors);
});
