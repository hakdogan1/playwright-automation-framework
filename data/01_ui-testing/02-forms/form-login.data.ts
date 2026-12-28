import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-login/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const LOGIN = def('form-login', 'Login Form', 'Sign in', { email: 'email', password: 'password', rememberMe: 'remember-me' });

/** The lab's published demo password (shown in the module's own documentation; not a real secret). */
export const LOGIN_DEMO_PASSWORD = 'Password123!';
export const VALID_LOGIN = { email: 'qa.login@example.test', password: LOGIN_DEMO_PASSWORD } as const;
export const LOGIN_MESSAGES = {
  success: (email: string, remember = false) => `Login success for ${email}${remember ? ' with remember me enabled' : ''}.`,
  emptyErrors: ['Email is required.', 'Password is required.', 'Email must be valid.'],
  invalidEmail: 'Email must be valid.',
  invalidPassword: 'Invalid password.',
} as const;
