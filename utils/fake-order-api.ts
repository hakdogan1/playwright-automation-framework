import type { NetworkGuard } from '../core/guard/guard';
import { BOOK, COURSE, CUSTOMER, QUANTITY, type HiddenBug } from '../data/04_fullstack/fullstack.data';

const ID = 7201;
export const ORDER_ID = `ord-${ID}`;
const total = COURSE.price * QUANTITY;

export interface FakeOrder {
  query?: HiddenBug['query'];
  dbTotal?: number;
  rows?: 1 | 2;
  /** The order was deleted by a reset before step 2. */
  gone?: boolean;
  /** Hold the answer of GET /orders/{id} until this settles. */
  answerAfter?: Promise<void>;
}

/**
 * Answers every call of /full-stack-testing/ like qapractice-api does, so the tests never create an order in the shared
 * online database. Everything else the page would send is still blocked by the guard.
 */
export function fakeOrderApi(guard: NetworkGuard, { query = '', dbTotal = total, rows = 1, gone = false, answerAfter }: FakeOrder = {}): void {
  const path = (rest: string) => new RegExp(`/api/v1${rest}$`);
  const page = <T>(data: T[]) => ({ data, page: 1, limit: 100, total: data.length, totalPages: 1 });
  const [firstName, lastName] = CUSTOMER.name.split(' ');
  const order = {
    orderId: ORDER_ID, userId: CUSTOMER.id, status: 'created', total, currency: 'USD', createdAt: '2026-12-28T03:00:00.000Z',
    items: [{ sku: COURSE.sku, name: COURSE.name, quantity: QUANTITY, unitPrice: COURSE.price, lineTotal: total }],
  };
  const row = { email: CUSTOMER.email, sku: COURSE.sku, quantity: QUANTITY, total: dbTotal, status: 'created' };
  const missing = { status: 404, json: { error: 'not_found', message: 'Order was not found' } };

  guard.mock({ url: path('/health'), json: { mode: 'online', api: 'connected', database: 'connected', nextResetAt: null } });
  guard.mock({ url: path('/users\\?.*'), json: page([{ id: CUSTOMER.id, firstName, lastName, email: CUSTOMER.email, isActive: true }]) });
  guard.mock({ url: path('/products\\?.*'), json: page([BOOK, COURSE].map((item) => ({ ...item, stock: 500 }))) });
  guard.mock({ url: path(`/orders${query.replace('?', '\\?')}`), method: 'POST', status: 201, json: order });
  guard.mock({ url: path(`/orders/${ORDER_ID}`), method: 'GET', ...(gone ? missing : { json: order }), ...(answerAfter ? { after: answerAfter } : {}) });
  guard.mock({
    url: path(`/orders/${ORDER_ID}/rows`), method: 'GET',
    ...(gone ? missing : { json: { sql: 'SELECT …', rows: Array.from({ length: rows }, (_, i) => ({ id: ID + i, ...row })) } }),
  });
}
