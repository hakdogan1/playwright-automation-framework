/** Expected values of /ui-testing/notifications/. Source: QA Practice revision 3d14d23. */

/** overlays.tsx — NotificationsWidget copy and auto-dismiss delays (error never auto-dismisses). */
export const NOTIFICATIONS = {
  success: { text: 'Success: profile saved.', dismissMs: 3200 },
  info: { text: 'Info: sync started.', dismissMs: 3200 },
  warning: { text: 'Warning: quota almost full.', dismissMs: 4500 },
  error: { text: 'Error: payment failed.', dismissMs: null },
} as const;
