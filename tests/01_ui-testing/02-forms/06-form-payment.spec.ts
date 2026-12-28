// https://qapractice.hakdogan.com/ui-testing/form-payment/

import { test, expect, tc } from '../../../fixtures';
import {
  CVVS,
  EXPIRIES,
  PAYMENT,
  PAYMENT_BASE,
  PAYMENT_MESSAGES,
  PAYMENT_WARNING,
} from '../../../data/01_ui-testing/02-forms/form-payment.data';
import { IDLE_MESSAGE, issuesMessage } from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { logVerified } from '../../../utils/log';

// No test types a card number. The card field always has letters, so the card error always shows (see TC-PAY.md)

// Open the Payment Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ paymentFormPage }) => {
  await paymentFormPage.goto();
});

// Positive: the page shows a warning and every field
test('the test-card warning and every field are shown', { tag: '@smoke', annotation: tc('TC-PAY-001') }, async ({ paymentFormPage, page }) => {
  // Check the warning, the fields and the button
  await expect(page.getByTestId('form-payment-test-card-warning')).toHaveText(PAYMENT_WARNING);
  for (const name of Object.keys(PAYMENT.fields) as (keyof typeof PAYMENT.fields)[]) await expect(paymentFormPage.field(name), name).toBeVisible();
  await expect(paymentFormPage.field('expiry')).toHaveAttribute('placeholder', 'MM/YY');
  await expect(paymentFormPage.form.submit).toHaveText(PAYMENT.submitLabel);
  await expect(paymentFormPage.form.message).toHaveText(IDLE_MESSAGE);
  await logVerified('warning', page.getByTestId('form-payment-test-card-warning'));
});

// Negative: an empty form shows every error
test('an empty submit reports all eight issues in order', { tag: '@negative', annotation: tc('TC-PAY-002') }, async ({ paymentFormPage }) => {
  // Submit the empty form
  await paymentFormPage.submit();

  // Check the eight errors and their order
  await expect(paymentFormPage.form.errors).toHaveText([...PAYMENT_MESSAGES.emptyErrors]);
  await expect(paymentFormPage.form.message).toHaveText(issuesMessage(PAYMENT_MESSAGES.emptyErrors.length));
  await logVerified('message', paymentFormPage.form.message);
});

// Negative: a card number cannot have letters
test('a card number with letters is rejected as the only issue', { tag: '@negative', annotation: tc('TC-PAY-003') }, async ({ paymentFormPage }) => {
  // Submit the form with letters in the card field
  await paymentFormPage.fillForm(PAYMENT_BASE);
  await paymentFormPage.submit();

  // Check that the card is the only error
  await expect(paymentFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(paymentFormPage.form.errors).toHaveText([PAYMENT_MESSAGES.cardFormat]);
  await logVerified('error', paymentFormPage.form.errors);
});

for (const e of EXPIRIES) {
  const expected = e.valid ? [PAYMENT_MESSAGES.cardFormat] : [PAYMENT_MESSAGES.cardFormat, PAYMENT_MESSAGES.expiry];

  // Edge case: the page accepts only correct expiry dates
  test(`expiry "${e.value}" is ${e.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-PAY-004') }, async ({ paymentFormPage }) => {
    // Submit the form with this date
    await paymentFormPage.fillForm({ ...PAYMENT_BASE, expiry: e.value });
    await paymentFormPage.submit();

    // Check the errors (one error means the date is correct)
    await expect(paymentFormPage.form.errors).toHaveText(expected);
    await logVerified('message', paymentFormPage.form.message);
  });
}

for (const c of CVVS) {
  const expected = c.valid ? [PAYMENT_MESSAGES.cardFormat] : [PAYMENT_MESSAGES.cardFormat, PAYMENT_MESSAGES.cvv];

  // Edge case: the page accepts only correct CVV numbers
  test(`CVV "${c.value}" is ${c.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-PAY-005') }, async ({ paymentFormPage }) => {
    // Submit the form with this CVV
    await paymentFormPage.fillForm({ ...PAYMENT_BASE, cvv: c.value });
    await paymentFormPage.submit();

    // Check the errors (one error means the CVV is correct)
    await expect(paymentFormPage.form.errors).toHaveText(expected);
    await logVerified('message', paymentFormPage.form.message);
  });
}

// Positive: Reset clears the form
test('Reset clears every field, the checkbox and the result', { tag: '@functional', annotation: tc('TC-PAY-006') }, async ({ paymentFormPage }) => {
  // Submit the form with "Save card"
  await paymentFormPage.fillForm({ ...PAYMENT_BASE, saveCard: true });
  await paymentFormPage.submit();

  // Press Reset
  await paymentFormPage.form.reset.click();

  // Check that every field is empty and the box is off
  await expect(paymentFormPage.form.message).toHaveText(IDLE_MESSAGE);
  await expect(paymentFormPage.form.errors).toHaveCount(0);
  for (const name of ['cardholder', 'cardNumber', 'expiry', 'cvv', 'zip'] as const) await expect(paymentFormPage.field(name), name).toHaveValue('');
  await expect(paymentFormPage.field('saveCard')).not.toBeChecked();
  await logVerified('message', paymentFormPage.form.message);
});
