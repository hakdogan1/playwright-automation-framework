/** Expected values of /ui-testing/loader/. Source: QA Practice revision 3d14d23 (`LoaderWidget`). */
export const LOADER = {
  idle: 'Load metrics',
  busy: 'Loading…',
  spinner: 'Fetching live ledger metrics…',
  delayMs: 1_600,
  metrics: [
    { label: 'MTTR', value: '11m' },
    { label: 'Pass rate', value: '99.4%' },
    { label: 'Coverage', value: '86%' },
  ],
  error: 'Service unavailable · ledger_timeout',
} as const;
