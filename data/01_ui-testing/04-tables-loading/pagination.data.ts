/** Expected values of /ui-testing/pagination/. Source: QA Practice revision 3d14d23. */

/** Pagination: 15 records, 5 per page; names cycle, every third record is "Ready". */
export const PAGE_SIZE = 5;
export const TOTAL_RECORDS = 15;
const FLOWS = ['Login', 'Checkout', 'Search', 'Reports', 'Profile'];
export function expectedRecord(id: number): { text: RegExp; status: 'Ready' | 'Reviewed' } {
  const index = id - 1;
  return { text: new RegExp(`^Record ${id} · ${FLOWS[index % 5] ?? ''} flow`), status: index % 3 === 0 ? 'Ready' : 'Reviewed' };
}
