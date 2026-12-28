/** Expected values of /ui-testing/infinite-scroll/. Source: QA Practice revision 3d14d23 (`InfiniteScrollWidget`). */
export const INFINITE = {
  pageSize: 12,
  total: 60,
  delayMs: 350,
  /** Loads when the remaining scroll distance is at most this many pixels. */
  thresholdPx: 24,
  loader: 'Loading…',
  end: 'End of stream',
  item: (n: number) => `Defect #${String(n).padStart(3, '0')}`,
} as const;
