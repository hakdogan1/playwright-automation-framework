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
  emptyErrors: [
    'Address Line 1 is required.',
    'City is required.',
    'State is required.',
    'Postal Code is required.',
    'Country is required.',
    'Phone Number is required.',
    'Postal code format is invalid.',
    'Phone Number must be numeric.',
  ],
  postal: 'Postal code format is invalid.',
  phone: 'Phone Number must be numeric.',
} as const;
/** Postal code rule /^[A-Za-z0-9 -]{4,10}$/ and phone rule /^[0-9]{7,15}$/ (data-driven boundaries). */
export const POSTAL_CODES = [
  { value: '123', valid: false },
  { value: '1234', valid: true },
  { value: 'SW1A 1AA', valid: true },
  { value: 'AB-12345-C', valid: true },
  { value: 'AB-12345-CD', valid: false },
  { value: '1234#', valid: false },
] as const;
export const PHONES = [
  { value: '123456', valid: false },
  { value: '1234567', valid: true },
  { value: '123456789012345', valid: true },
  { value: '1234567890123456', valid: false },
  { value: '030 1234567', valid: false },
] as const;
