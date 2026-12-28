/** Expected values of /ui-testing/accordions/. Source: QA Practice revision 3d14d23. */
export const ACCORDION_SECTIONS = [
  { label: 'Account', body: 'Display name, email, password reset cadence. Single source for all session-bound personal data.' },
  { label: 'Privacy', body: 'Cookie banner state, telemetry opt-out, data export request flow. GDPR + CCPA compliant.' },
  { label: 'Billing', body: 'Card on file, billing cycle, invoice history. Failed-charge retries surface here as warnings.' },
] as const;
