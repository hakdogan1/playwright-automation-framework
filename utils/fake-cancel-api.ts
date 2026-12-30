import type { NetworkGuard } from '../core/guard/guard';
import { STOCK_AFTER, STOCK_BEFORE, type CancelBug } from '../data/04_fullstack/cancel-order.data';
import { COURSE, QUANTITY } from '../data/04_fullstack/fullstack.data';
import { fakeOrderApi, ORDER_ID } from './fake-order-api';

const amount = COURSE.price * QUANTITY;

/**
 * Answers the calls of /full-stack-testing/cancel-order/ like qapractice-api does, so the tests never change the shared
 * online database. With `bug` the API makes this mistake, but only when the page asks for it.
 */
export function fakeCancelApi(guard: NetworkGuard, bug?: CancelBug['practiceBug']): void {
  const path = (rest: string) => new RegExp(`/api/v1/orders${rest}$`);
  const wish = `\\?practiceBug=${bug}`;
  const order = (status: string, payment: string) => ({
    orderId: ORDER_ID, status, total: amount, payments: [{ status: payment, amount }],
    items: [{ sku: COURSE.sku, name: COURSE.name, quantity: QUANTITY, unitPrice: COURSE.price, lineTotal: amount }],
  });
  const payment = bug === 'refund-missing' ? 'authorized' : 'refunded';

  guard.mock({ url: path(''), method: 'POST', status: 201, json: order('created', 'authorized') });
  // The answer of the cancel always looks right
  guard.mock({ url: path(`/${ORDER_ID}${bug && bug !== 'old-status' ? wish : ''}`), method: 'PATCH', json: order('cancelled', 'refunded') });
  guard.mock({ url: path(`/${ORDER_ID}${bug === 'old-status' ? wish : ''}`), method: 'GET', json: order(bug === 'old-status' ? 'created' : 'cancelled', payment) });
  guard.mock({
    url: path(`/${ORDER_ID}/cancel-rows`), method: 'GET',
    json: {
      sql: 'SELECT …',
      rows: [{
        id: Number(ORDER_ID.replace('ord-', '')), status: 'cancelled', payment, amount, sku: COURSE.sku, quantity: QUANTITY,
        stock_before: STOCK_BEFORE, stock_after: bug === 'stock-lost' ? STOCK_BEFORE : STOCK_AFTER,
      }],
    },
  });
  // Health, users and products are the same as on the first page. The first matching answer wins, so this comes last
  fakeOrderApi(guard);
}
