// https://qapractice.hakdogan.com/ui-testing/form-address/

import { test, expect, tc } from '../../../fixtures';
import { ADDRESS_MESSAGES, POSTAL_CODES, VALID_ADDRESS } from '../../../data/01_ui-testing/02-forms/form-address.data';
import { logVerified } from '../../../utils/log';

// Open the Address Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ addressFormPage }) => {
  await addressFormPage.goto();
});

// Positive: a user can save an address
test('user can save an address', { tag: '@smoke', annotation: tc('TC-ADR-001') }, async ({ addressFormPage }) => {
  // Fill the form and click "Save address"
  await addressFormPage.fillForm(VALID_ADDRESS);
  await addressFormPage.submit();

  // Check the success message
  await expect(addressFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(addressFormPage.form.message).toHaveText(ADDRESS_MESSAGES.success(VALID_ADDRESS.city, VALID_ADDRESS.country));
  await expect(addressFormPage.form.errors).toHaveCount(0);
  await logVerified('message', addressFormPage.form.message);
});

// Negative: a user cannot save an address without a country
test('user cannot save an address without a country', { tag: '@negative', annotation: tc('TC-ADR-005') }, async ({ addressFormPage }) => {
  // Fill the form without a country, then click "Save address"
  await addressFormPage.fillForm({ ...VALID_ADDRESS, country: '' });
  await addressFormPage.submit();

  // Check that this is the only error
  await expect(addressFormPage.form.result).toHaveAttribute('data-state', 'error');
  await expect(addressFormPage.form.errors).toHaveText([ADDRESS_MESSAGES.country]);
  await logVerified('error', addressFormPage.form.errors);
});

for (const postalCode of POSTAL_CODES) {
  // Edge case: a postal code has 4 to 10 letters, numbers, spaces or hyphens
  test(`postal code "${postalCode.value}" is ${postalCode.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-ADR-003') }, async ({ addressFormPage }) => {
    // Fill the form with this postal code, then click the button
    await addressFormPage.fillForm({ ...VALID_ADDRESS, postalCode: postalCode.value });
    await addressFormPage.submit();

    // Check the errors (no error means the postal code is correct)
    await expect(addressFormPage.form.result).toHaveAttribute('data-state', postalCode.valid ? 'success' : 'error');
    await expect(addressFormPage.form.errors).toHaveText(postalCode.valid ? [] : [ADDRESS_MESSAGES.postal]);
    await logVerified('message', addressFormPage.form.message);
  });
}
