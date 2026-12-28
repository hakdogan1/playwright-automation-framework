// https://qapractice.hakdogan.com/ui-testing/form-address/

import { test, expect, tc } from '../../../fixtures';
import { ADDRESS_MESSAGES, PHONES, POSTAL_CODES, VALID_ADDRESS } from '../../../data/01_ui-testing/02-forms/form-address.data';
import { IDLE_MESSAGE, issuesMessage } from '../../../data/01_ui-testing/02-forms/lab-form.data';
import { logVerified } from '../../../utils/log';

// Open the Address Form page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ addressFormPage }) => {
  await addressFormPage.goto();
});

// Positive: a user can save an address without the second line
test('a complete address is saved; line 2 is optional', { tag: '@smoke', annotation: tc('TC-ADR-001') }, async ({ addressFormPage }) => {
  // Fill the form and submit
  await addressFormPage.fillForm(VALID_ADDRESS);
  await addressFormPage.submit();

  // Check the success message
  await expect(addressFormPage.form.result).toHaveAttribute('data-state', 'success');
  await expect(addressFormPage.form.message).toHaveText(ADDRESS_MESSAGES.success(VALID_ADDRESS.city, VALID_ADDRESS.country));
  await logVerified('message', addressFormPage.form.message);
});

// Negative: an empty form shows every error
test('an empty submit reports all eight issues in order', { tag: '@negative', annotation: tc('TC-ADR-002') }, async ({ addressFormPage }) => {
  // Submit the empty form
  await addressFormPage.submit();

  // Check the eight errors and their order
  await expect(addressFormPage.form.errors).toHaveText([...ADDRESS_MESSAGES.emptyErrors]);
  await expect(addressFormPage.form.message).toHaveText(issuesMessage(ADDRESS_MESSAGES.emptyErrors.length));
  await logVerified('message', addressFormPage.form.message);
});

for (const p of POSTAL_CODES) {
  const expected = p.valid ? [] : [ADDRESS_MESSAGES.postal];

  // Edge case: the page accepts only correct postal codes
  test(`postal code "${p.value}" is ${p.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-ADR-003') }, async ({ addressFormPage }) => {
    // Submit the form with this postal code
    await addressFormPage.fillForm({ ...VALID_ADDRESS, postalCode: p.value });
    await addressFormPage.submit();

    // Check the errors (an empty list means the code is correct)
    await expect(addressFormPage.form.errors).toHaveText(expected);
    await logVerified('message', addressFormPage.form.message);
  });
}

for (const p of PHONES) {
  const expected = p.valid ? [] : [ADDRESS_MESSAGES.phone];

  // Edge case: the page accepts only correct phone numbers
  test(`phone "${p.value}" is ${p.valid ? 'accepted' : 'rejected'}`, { tag: '@edge', annotation: tc('TC-ADR-004') }, async ({ addressFormPage }) => {
    // Submit the form with this phone number
    await addressFormPage.fillForm({ ...VALID_ADDRESS, phone: p.value });
    await addressFormPage.submit();

    // Check the errors (an empty list means the number is correct)
    await expect(addressFormPage.form.errors).toHaveText(expected);
    await logVerified('message', addressFormPage.form.message);
  });
}

// Negative: a user cannot save an address without a country
test('without a country the address is rejected', { tag: '@negative', annotation: tc('TC-ADR-005') }, async ({ addressFormPage }) => {
  // Submit the form without a country
  await addressFormPage.fillForm({ ...VALID_ADDRESS, country: '' });
  await addressFormPage.submit();

  // Check the error
  await expect(addressFormPage.form.errors).toHaveText(['Country is required.']);
  await logVerified('error', addressFormPage.form.errors);
});

// Positive: Reset clears the form
test('Reset returns every field and the result to the initial state', { tag: '@functional', annotation: tc('TC-ADR-006') }, async ({ addressFormPage }) => {
  // Save an address
  await addressFormPage.fillForm({ ...VALID_ADDRESS, line2: 'Hinterhaus' });
  await addressFormPage.submit();

  // Press Reset
  await addressFormPage.form.reset.click();

  // Check that every field is empty
  await expect(addressFormPage.form.message).toHaveText(IDLE_MESSAGE);
  for (const name of ['line1', 'line2', 'city', 'state', 'postalCode', 'country', 'phone'] as const) await expect(addressFormPage.field(name), name).toHaveValue('');
  await logVerified('message', addressFormPage.form.message);
});
