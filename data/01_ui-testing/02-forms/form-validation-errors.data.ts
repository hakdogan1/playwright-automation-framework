/** Expected values of /ui-testing/form-validation-errors/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */

export const VALIDATION_CASES = [
  { id: 'empty-submit', label: 'Empty submit', message: 'Required fields are missing.' },
  { id: 'invalid-email', label: 'Invalid email', message: 'Invalid email format.' },
  { id: 'short-password', label: 'Short password', message: 'Password is shorter than 8 characters.' },
  { id: 'mismatched-passwords', label: 'Mismatched passwords', message: 'Passwords do not match.' },
  { id: 'invalid-phone', label: 'Invalid phone', message: 'Phone number must be numeric.' },
  { id: 'expired-card', label: 'Expired card', message: 'Expired card cannot be used.' },
  { id: 'invalid-cvv', label: 'Invalid CVV', message: 'Invalid CVV length.' },
  { id: 'unchecked-terms', label: 'Unchecked terms', message: 'Terms checkbox is required.' },
  { id: 'server-error', label: 'Server error simulation', message: 'Server error simulation: 500 response, retry allowed.' },
] as const;
export const VALIDATION_IDLE = 'Choose a negative scenario.';
