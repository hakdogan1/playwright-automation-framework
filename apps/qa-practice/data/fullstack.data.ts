/** Expected values of /fullstack/. Source: QA Practice revision b6420cf and the contract of qapractice-api. */
export const FULLSTACK_PATH = '/fullstack/';

export const CUSTOMER = { id: 'u-1002', name: 'Mia Schmidt', email: 'mia.schmidt@example.test' } as const;
export const COURSE = { sku: 'PW-01', name: 'Playwright Course', price: 149 } as const;
export const BOOK = { sku: 'BK-08', name: 'Agile Testing Stories', price: 24 } as const;

export const QUANTITY_ERROR = 'Enter a whole number from 1 to 10.';
export const INVALID_QUANTITIES = ['', '0', '11', '1.5'] as const;

export type Place = 'UI' | 'API' | 'Database';
export type Answer = 'No bug' | Place;
export type Mode = 'No bug' | 'Bug 1' | 'Bug 2' | 'Bug 3' | 'Surprise me';

/** The order of the tests: two courses, so a missing multiplication would show. */
export const QUANTITY = 2;
export const TOTAL = '298.00';

export interface HiddenBug {
  mode: Mode;
  /** What the API must be asked for. Bug 3 is only on the page, so the API gets no wish. */
  query: '' | '?practiceBug=total-zero' | '?practiceBug=saved-twice';
  place: Place;
  /** Total per place and the number of rows in the database. */
  ui: string;
  api: string;
  db: string;
  rows: 1 | 2;
  check: 'Total' | 'Number of orders';
  cells: readonly [expected: string, ui: string, api: string, db: string, result: 'FAIL'];
  /** The three boxes after the decision. */
  boxes: readonly [ui: string, api: string, db: string];
  explanation: string;
}

export const HIDDEN_BUGS: readonly HiddenBug[] = [
  {
    mode: 'Bug 1', query: '?practiceBug=total-zero', place: 'Database', ui: '$298.00', api: '298', db: '0.00', rows: 1,
    check: 'Total', cells: ['298.00', '298.00', '298.00', '0.00', 'FAIL'],
    boxes: ['UI$298.00Correct', 'API$298.00Correct', 'DB$0.00Wrong'],
    explanation: 'Total: the database has 0.00. Expected: 298.00.',
  },
  {
    mode: 'Bug 2', query: '?practiceBug=saved-twice', place: 'Database', ui: '$298.00', api: '298', db: '298.00', rows: 2,
    check: 'Number of orders', cells: ['1', '–', '–', '2', 'FAIL'],
    boxes: ['UI$298.00Correct', 'API$298.00Correct', 'DB$298.002 orders'],
    explanation: 'The database has 2 orders, but the customer ordered once.',
  },
  {
    mode: 'Bug 3', query: '', place: 'UI', ui: '$447.00', api: '298', db: '298.00', rows: 1,
    check: 'Total', cells: ['298.00', '447.00', '298.00', '298.00', 'FAIL'],
    boxes: ['UI$447.00Wrong', 'API$298.00Correct', 'DB$298.00Correct'],
    explanation: 'Total: the screen shows 447.00. Expected: 298.00.',
  },
];

/** The practice API on this computer, with its public training token. Used only by *.local.spec.ts. */
export const LOCAL_API = 'http://localhost:4000/api/v1';
export const QA_TOKEN = 'qa-training-token';
