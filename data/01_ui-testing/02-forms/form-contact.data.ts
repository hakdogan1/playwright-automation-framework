import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-contact/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const CONTACT = def('form-contact', 'Contact Form', 'Send message', { fullName: 'full-name', email: 'email', subject: 'subject', message: 'message', attachment: 'attachment' });

export const VALID_CONTACT = {
  fullName: 'Test Runner',
  email: 'qa.contact@example.test',
  subject: 'Checkout total is blank',
  message: 'The order total stays empty after applying a coupon.',
} as const;
export const CONTACT_MESSAGE_MIN = 20;
export const CONTACT_MESSAGES = {
  success: (file?: string) => `Contact request sent${file ? ` with ${file}` : ''}.`,
  emptyErrors: ['Full Name is required.', 'Email is required.', 'Subject is required.', 'Message is required.', 'Email must be valid.', 'Message must be at least 20 characters.'],
  tooShort: 'Message must be at least 20 characters.',
} as const;
