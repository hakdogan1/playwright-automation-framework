import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-payment/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const PAYMENT = def('form-payment', 'Payment Form', 'Pay with test card', {
  cardholder: 'cardholder-name',
  cardNumber: 'card-number',
  expiry: 'expiry-date',
  cvv: 'cvv',
  zip: 'billing-zip',
  saveCard: 'save-card',
});

export const PAYMENT_WARNING = 'Test card data only. Do not enter real card information.';
/** Not a card number: letters only. Every payment test uses it, so the card rule always reports. */
export const NOT_A_CARD = 'abcd efgh ijkl mnop';
export const PAYMENT_BASE = { cardholder: 'Test Runner', cardNumber: NOT_A_CARD, expiry: '12/30', cvv: '123', zip: '10115' } as const;
export const PAYMENT_MESSAGES = {
  emptyErrors: [
    'Cardholder Name is required.',
    'Card Number is required.',
    'Expiry Date is required.',
    'Cvv is required.',
    'Billing Zip is required.',
    'Card number format is invalid.',
    'Expiry Date is required and must be future MM/YY.',
    'CVV length is invalid.',
  ],
  cardFormat: 'Card number format is invalid.',
  expiry: 'Expiry Date is required and must be future MM/YY.',
  cvv: 'CVV length is invalid.',
} as const;
/** Expiry rule /^(0[1-9]|1[0-2])\/(2[6-9]|[3-9][0-9])$/ (format and year only). */
export const EXPIRIES = [
  { value: '12/30', valid: true },
  { value: '1/30', valid: false },
  { value: '13/30', valid: false },
  { value: '00/30', valid: false },
  { value: '12/25', valid: false },
  { value: '12-30', valid: false },
] as const;
export const CVVS = [
  { value: '12', valid: false },
  { value: '123', valid: true },
  { value: '1234', valid: true },
  { value: '12345', valid: false },
  { value: '12a', valid: false },
] as const;
