import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-checkout/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const CHECKOUT = def('form-checkout', 'Checkout Form', 'Submit order', {
  email: 'customer-email',
  fullName: 'full-name',
  address: 'shipping-address',
  city: 'city',
  paymentMethod: 'payment-method',
  reviewOrder: 'review-order',
  acceptTerms: 'accept-terms',
});

export const VALID_CHECKOUT = {
  email: 'qa.checkout@example.test',
  fullName: 'Test Runner',
  address: 'Teststrasse 1',
  city: 'Berlin',
  paymentMethod: 'test-success',
  reviewOrder: true,
  acceptTerms: true,
} as const;
export const CHECKOUT_MESSAGES = {
  success: 'Order submitted successfully. Confirmation VL-2042 is ready.',
  declined: 'Declined payment blocks checkout.',
} as const;
