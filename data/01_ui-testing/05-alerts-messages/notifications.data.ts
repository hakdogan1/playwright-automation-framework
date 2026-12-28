/** Expected values of /ui-testing/notifications/. Source: QA Practice revision 3d14d23. */

/** overlays.tsx — NotificationsWidget copy and auto-dismiss delays (error never auto-dismisses). */
export const NOTIFICATIONS = {
  success: { text: 'Success: profile saved.', dismissMs: 3200, role: 'status' },
  info: { text: 'Info: sync started.', dismissMs: 3200, role: 'status' },
  warning: { text: 'Warning: quota almost full.', dismissMs: 4500, role: 'status' },
  error: { text: 'Error: payment failed.', dismissMs: null, role: 'alert' },
} as const;

/** Time for framer-motion exit animations once a toast is removed (controlled clock). */
export const EXIT_ANIMATION_MS = 1_000;
