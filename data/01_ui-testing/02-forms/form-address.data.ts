import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-address/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const ADDRESS = def('form-address', 'Address Form', 'Save address', {
  line1: 'address-line-1',
  line2: 'address-line-2',
  city: 'city',
  state: 'state',
  postalCode: 'postal-code',
  country: 'country',
  phone: 'phone-number',
});

export const VALID_ADDRESS = {
  line1: 'Teststrasse 1',
  city: 'Berlin',
  state: 'Berlin',
  postalCode: '10115',
  country: 'DE',
  phone: '0301234567',
} as const;
export const ADDRESS_MESSAGES = {
  success: (city: string, country: string) => `Address saved for ${city}, ${country}.`,
  country: 'Country is required.',
  postal: 'Postal code format is invalid.',
} as const;
/** Postal code rule: /^[A-Za-z0-9 -]{4,10}$/ */
export const POSTAL_CODES = [
  { value: '123', valid: false },
  { value: '1234', valid: true },
  { value: 'SW1A 1AA', valid: true },
  { value: 'AB-12345-C', valid: true },
  { value: 'AB-12345-CD', valid: false },
  { value: '1234#', valid: false },
] as const;
