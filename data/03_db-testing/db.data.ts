/** Test data of the database tests. Each order test has its own product, so they do not change the same stock. */
export const PAYMENT_TOKEN = 'tok_training_visa';

/** Two courses at 109.00 make 218.00. PostgreSQL gives money as text, so no cent gets lost. */
export const SAVED_ORDER = { sku: 'QA-COURSE-02', quantity: 2, unitPrice: '109.00', total: '218.00' } as const;
export const STOCK_ORDER = { sku: 'QA-COURSE-03', quantity: 4 } as const;

/** The first product is in stock, the second has only 3 pieces. */
export const REFUSED_ORDER = { userId: 'u-1010', items: [{ sku: 'DB-03', quantity: 1 }, { sku: 'BK-07', quantity: 10 }] } as const;
export const REFUSED_CUSTOMER_ID = 1010;

export const MIA_EMAIL = 'mia.schmidt@example.com';
export const UNKNOWN_USER_ID = 999_999;

/** The 200 orders of the default data. Later orders can have a bug on purpose. */
export const DEFAULT_ORDERS = { first: 7001, last: 7200, count: 200 } as const;

/** Error codes of PostgreSQL. */
export const UNIQUE_VIOLATION = '23505';
export const FOREIGN_KEY_VIOLATION = '23503';
export const NO_PERMISSION = '42501';
