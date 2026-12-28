/** Expected values of /ui-testing/toasts/. Source: QA Practice revision 3d14d23 (`ToastsWidget`). */
export const TOASTS = {
  empty: 'No active toast messages.',
  success: { title: 'Profile update succeeded', text: 'Your profile settings were saved successfully.', role: 'status' },
  error: { title: 'Profile update failed', text: "We couldn't save your profile settings. Try again.", role: 'alert' },
  /** Only success toasts auto-dismiss. */
  successDismissMs: 5_000,
} as const;
