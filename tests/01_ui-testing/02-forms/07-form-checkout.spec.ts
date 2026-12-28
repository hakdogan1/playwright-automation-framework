// https://qapractice.hakdogan.com/ui-testing/form-checkout/

import { test, expect, tc } from '../../../fixtures';
import { CHECKOUT_MESSAGES, VALID_CHECKOUT } from '../../../data/01_ui-testing/02-forms/form-checkout.data';
import { IDLE_MESSAGE, issuesMessage } from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { logVerified } from '../../../utils/log';

// Open the Checkout Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ checkoutFormPage }) => {
  await checkoutFormPage.goto();
});

// Positive: a user can order
test('a complete order with the successful test method is submitted', { tag: '@smoke', annotation: tc('TC-CKO-001') }, async ({ checkoutFormPage }) => {
  // Fill the form and submit
  await checkoutFormPage.fillForm(VALID_CHECKOUT);
  await checkoutFormPage.submit();

  // Check the success message
  await expect(checkoutFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(checkoutFormPage.form.message).toHaveText(CHECKOUT_MESSAGES.success);
  await logVerified('message', checkoutFormPage.form.message);
});

// Negative: a user cannot order when the payment is declined
test('the declined test method blocks checkout', { tag: '@negative', annotation: tc('TC-CKO-002') }, async ({ checkoutFormPage }) => {
  // Submit the form with the declined payment
  await checkoutFormPage.fillForm({ ...VALID_CHECKOUT, paymentMethod: 'test-declined' });
  await checkoutFormPage.submit();

  // Check the error
  await expect(checkoutFormPage.form.errors).toHaveText([CHECKOUT_MESSAGES.declined]);
  await logVerified('error', checkoutFormPage.form.errors);
});

// Negative: an empty form shows every error
test('an empty submit reports all eight issues in order', { tag: '@negative', annotation: tc('TC-CKO-003') }, async ({ checkoutFormPage }) => {
  // Submit the empty form
  await checkoutFormPage.submit();

  // Check the eight errors and their order
  await expect(checkoutFormPage.form.errors).toHaveText([...CHECKOUT_MESSAGES.emptyErrors]);
  await expect(checkoutFormPage.form.message).toHaveText(issuesMessage(CHECKOUT_MESSAGES.emptyErrors.length));
  await logVerified('message', checkoutFormPage.form.message);
});

for (const [box, error] of [
  ['reviewOrder', CHECKOUT_MESSAGES.review],
  ['acceptTerms', CHECKOUT_MESSAGES.terms],
] as const) {
  // Negative: a user cannot order without checking both boxes
  test(`without "${box}" the order is rejected`, { tag: '@negative', annotation: tc('TC-CKO-004') }, async ({ checkoutFormPage }) => {
    // Submit the form with one box off
    await checkoutFormPage.fillForm({ ...VALID_CHECKOUT, [box]: false });
    await checkoutFormPage.submit();

    // Check the error
    await expect(checkoutFormPage.form.errors).toHaveText([error]);
    await logVerified('error', checkoutFormPage.form.errors);
  });
}

// Positive: a user can fix the errors, order and reset the form
test('fixing the errors lets the next submit succeed; Reset clears the form', { tag: '@functional', annotation: tc('TC-CKO-005') }, async ({ checkoutFormPage }) => {
  // Submit the form with two mistakes
  await checkoutFormPage.fillForm({ ...VALID_CHECKOUT, paymentMethod: 'test-declined', acceptTerms: false });
  await checkoutFormPage.submit();
  await expect(checkoutFormPage.form.errors).toHaveText([CHECKOUT_MESSAGES.declined, CHECKOUT_MESSAGES.terms]);

  // Choose the successful method, accept the terms and submit
  await checkoutFormPage.fillForm({ paymentMethod: 'test-success', acceptTerms: true });
  await checkoutFormPage.submit();

  // Check that the order was sent
  await expect(checkoutFormPage.form.message).toHaveText(CHECKOUT_MESSAGES.success);
  await expect(checkoutFormPage.form.errors).toHaveCount(0);

  // Press Reset
  await checkoutFormPage.form.reset.click();

  // Check that the form is empty
  await expect(checkoutFormPage.form.message).toHaveText(IDLE_MESSAGE);
  await expect(checkoutFormPage.field('paymentMethod')).toHaveValue('');
  await expect(checkoutFormPage.field('reviewOrder')).not.toBeChecked();
  await logVerified('message', checkoutFormPage.form.message);
});
