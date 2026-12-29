/** Expected values of /ui-testing/toasts/. Source: QA Practice revision 3d14d23 (`ToastsWidget`). */
export const TOASTS = {
  success: { title: 'Profile update succeeded', text: 'Your profile settings were saved successfully.' },
  error: { title: 'Profile update failed', text: "We couldn't save your profile settings. Try again." },
} as const;
