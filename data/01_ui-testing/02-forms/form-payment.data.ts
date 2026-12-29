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

/** The card number is sixteen zeros: the page accepts any 13 to 19 digits, and this is nobody's card. */
export const VALID_PAYMENT = { cardholder: 'Test Runner', cardNumber: '0000 0000 0000 0000', expiry: '12/30', cvv: '123', zip: '10115' } as const;
export const PAYMENT_MESSAGES = {
  success: 'Payment successful with TEST CARD 4242.',
  cardFormat: 'Card number format is invalid.',
  expiry: 'Expiry Date is required and must be future MM/YY.',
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
