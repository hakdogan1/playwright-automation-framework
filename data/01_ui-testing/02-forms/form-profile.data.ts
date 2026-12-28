import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-profile/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const PROFILE = def('form-profile', 'Profile Update Form', 'Update profile', {
  displayName: 'display-name',
  email: 'email',
  phone: 'phone',
  language: 'language',
  timezone: 'timezone',
  avatar: 'avatar-upload',
});

export const VALID_PROFILE = { displayName: 'Test Runner', email: 'qa.profile@example.test', phone: '0301234567', language: 'de', timezone: 'Europe/Berlin' } as const;
export const PROFILE_MESSAGES = {
  success: (file?: string) => `Profile updated${file ? ` with ${file}` : ''}.`,
  invalidEmail: 'Email must be valid.',
  invalidPhone: 'Invalid phone.',
  fileType: 'Upload invalid file type.',
} as const;
