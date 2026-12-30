import { def } from './lab-form.data';

/** Expected values of /ui-testing/form-login/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */
export const LOGIN = def('form-login', 'Login Form', 'Sign in', { email: 'email', password: 'password', rememberMe: 'remember-me' });

export const WRONG_PASSWORD = 'WrongPass1!';
export const LOGIN_MESSAGES = {
  success: (email: string) => `Login success for ${email}.`,
  invalidPassword: 'Invalid password.',
} as const;
