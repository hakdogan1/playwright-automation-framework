/** Expected values of /ui-testing/otp-login/. Source: QA Practice revision 3d14d23 (`OtpLoginWidget`). */
export const OTP = {
  demoCode: '123456',
  username: 'qa-runner',
  idle: 'Waiting for an OTP request…',
  sent: 'Demo OTP sent. Use 123456 for this lab.',
  verified: 'OTP verified. Login successful.',
  invalid: 'Invalid OTP. Try 123456 for this lab.',
  noUsername: 'Enter a username before requesting an OTP.',
  notRequested: 'Request an OTP first.',
  incomplete: 'Enter all 6 digits before submitting.',
  fetch: 'Fetch OTP',
  resend: 'Resend OTP',
} as const;
