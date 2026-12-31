/** Test data of the practice API. The logins and tokens are in utils/credentials.ts. */

/** Mia Schmidt, the customer who signs in (API_USER). */
export const MIA = { id: 'u-1002' } as const;
/** The admin of the practice token. */
export const ADMIN = { id: 'u-1000' } as const;
/** A customer with orders of the default data. */
export const USER_WITH_ORDERS = { id: 'u-1014' } as const;
/** Somebody else than Mia: a customer and an order. */
export const OTHER_USER = { id: 'u-1003', orderId: 'ord-7001' } as const;
export const WRONG_PASSWORD = 'wrong-password';

/** A new email for each run, so two runs never meet. */
export const newUser = () => ({ email: `api-${crypto.randomUUID()}@example.test`, firstName: 'Sam', lastName: 'Tester' });

export const ADDRESS = { type: 'shipping', street: 'Main Street 1', city: 'Berlin', postalCode: '10115', country: 'DE' } as const;

/** A new number for each run, so two runs never meet. No other test uses this category. */
export const newProduct = () => ({
  sku: `API-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
  name: 'My Test Card',
  category: 'Gift Cards',
  price: 19.9,
  stock: 10,
});
export const NEW_PRICE = 24.5;

export const BOOKS = { category: 'Books', maxPrice: 40 } as const;
/** 7 products in the default data: 5 on the first page, 2 on the second. */
export const STATIONERY = { category: 'Stationery', limit: 5 } as const;
/** The API gives at most 100 products on one page. */
export const LIMIT_TOO_HIGH = 101;
export const UNKNOWN_SKU = 'NO-SUCH-PRODUCT';

/** Two workshops at 69 make 138. */
export const ORDER = { sku: 'DB-02', quantity: 2, unitPrice: 69, total: 138, paymentToken: 'tok_training_visa' } as const;
/** Another product, so the two order tests do not change the same stock. */
export const ORDER_TO_CANCEL = { sku: 'UI-01', quantity: 3, paymentToken: 'tok_training_visa' } as const;
export const ORDER_TO_DELIVER = { sku: 'DK-05', quantity: 1, paymentToken: 'tok_training_visa' } as const;
export const ORDER_WITH_WRONG_STEP = { sku: 'ST-07', quantity: 1, paymentToken: 'tok_training_visa' } as const;
export const ORDER_TO_REVIEW = { sku: 'ST-05', quantity: 1, paymentToken: 'tok_training_visa' } as const;
/** The way of an order after it was created. */
export const ORDER_STEPS = ['paid', 'shipped', 'delivered'] as const;
export const REVIEW = { rating: 5, comment: 'Good and useful.' } as const;

/** Only a few pieces are left. 10 is the most one order can have. */
export const TOO_MANY = { sku: 'BK-07', quantity: 10, paymentToken: 'tok_training_visa' } as const;

export const CSV_HEADER = 'orderId,email,status,total,currency,createdAt';
