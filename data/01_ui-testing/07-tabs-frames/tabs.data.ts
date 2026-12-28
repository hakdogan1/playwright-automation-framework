/** Expected values of /ui-testing/tabs/. Source: QA Practice revision 3d14d23. */
export const TABS = [
  { id: 'overview', label: 'Overview', body: 'Headline metrics — pass rate, MTTR, open defects. Updated every minute.' },
  { id: 'logs', label: 'Logs', body: 'Streaming console output from the most recent run. Shard 2/4 · branch main.' },
  { id: 'settings', label: 'Settings', body: 'Test concurrency, retry budget, base URL — change here, persist per project.' },
] as const;
