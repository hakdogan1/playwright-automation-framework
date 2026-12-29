/** Test data of the practice API. Tokens and password are public: the API page of the site shows them. */
export const QA_TOKEN = 'qa-training-token';
export const ADMIN_TOKEN = 'admin-training-token';

export const MIA = { id: 'u-1002', email: 'mia.schmidt@example.com', password: 'Practice123!' } as const;

/** A new email for each run, so two runs never meet. */
export const newUser = () => ({ email: `api-${crypto.randomUUID()}@example.test`, firstName: 'Sam', lastName: 'Tester' });

export const BOOKS = { category: 'Books', maxPrice: 40 } as const;
export const UNKNOWN_SKU = 'NO-SUCH-PRODUCT';

/** Two workshops at 69 make 138. */
export const ORDER = { sku: 'DB-02', quantity: 2, unitPrice: 69, total: 138, paymentToken: 'tok_training_visa' } as const;
/** Another product, so the two order tests do not change the same stock. */
export const ORDER_TO_CANCEL = { sku: 'UI-01', quantity: 3, paymentToken: 'tok_training_visa' } as const;
/** Only a few pieces are left. 10 is the most one order can have. */
export const TOO_MANY = { sku: 'BK-07', quantity: 10, paymentToken: 'tok_training_visa' } as const;

export const CSV_HEADER = 'orderId,email,status,total,currency,createdAt';
