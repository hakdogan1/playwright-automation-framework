/** Expected values of /full-stack-testing/cancel-order/. Source: QA Practice revision 47fdfbd and the contract of qapractice-api. */
import type { BugMode, Place } from './fullstack.data';

export const CANCEL_ORDER_PATH = '/full-stack-testing/cancel-order/';

/** The fake database had this many courses after the order. A cancel of two courses brings two back. */
export const STOCK_BEFORE = 118;
export const STOCK_AFTER = 120;

export interface CancelBug {
  mode: BugMode;
  /** The mistake that the API is asked for. Bug 1 and 2 happen while cancelling, bug 3 while reading. */
  practiceBug: 'stock-lost' | 'refund-missing' | 'old-status';
  /** Every answer that is right: the wrong value can be in two places. */
  places: readonly Place[];
  check: 'Stock' | 'Payment' | 'Status';
  cells: readonly [expected: string, ui: string, api: string, db: string, result: 'FAIL'];
  /** The three boxes after the decision. */
  boxes: readonly [ui: string, api: string, db: string];
  explanation: string;
  /** The first line of the bug report. */
  title: string;
}

export const CANCEL_BUGS: readonly CancelBug[] = [
  {
    mode: 'Bug 1', practiceBug: 'stock-lost', places: ['Database'],
    check: 'Stock', cells: ['120', '–', '–', '118', 'FAIL'],
    boxes: ['UI$298.00Correct', 'API$298.00Correct', 'DB$298.00Stock not back'],
    explanation: 'Stock: the database has 118. Expected: 120.',
    title: 'The stock does not come back after a cancel',
  },
  {
    mode: 'Bug 2', practiceBug: 'refund-missing', places: ['API', 'Database'],
    check: 'Payment', cells: ['refunded', 'refunded', 'authorized', 'authorized', 'FAIL'],
    boxes: ['UI$298.00Correct', 'API$0.00No refund', 'DB$0.00No refund'],
    explanation: 'Payment: the API shows authorized and the database has authorized. Expected: refunded.',
    title: 'A cancelled order is not refunded in the API and the database',
  },
  {
    mode: 'Bug 3', practiceBug: 'old-status', places: ['API'],
    check: 'Status', cells: ['cancelled', 'cancelled', 'created', 'cancelled', 'FAIL'],
    boxes: ['UI$298.00Correct', 'API$298.00Status: created', 'DB$298.00Correct'],
    explanation: 'Status: the API shows created. Expected: cancelled.',
    title: 'Wrong status after a cancel in the API',
  },
];
