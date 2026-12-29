import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-contact/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const CONTACT = def('form-contact', 'Contact Form', 'Send message', { fullName: 'full-name', email: 'email', subject: 'subject', message: 'message', attachment: 'attachment' });

export const VALID_CONTACT = {
  fullName: 'Test Runner',
  email: 'qa.contact@example.test',
  subject: 'Checkout total is blank',
  message: 'The order total stays empty after applying a coupon.',
} as const;
export const CONTACT_MESSAGES = {
  success: 'Contact request sent.',
  invalidEmail: 'Email must be valid.',
} as const;
