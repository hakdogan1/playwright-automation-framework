// https://qapractice.hakdogan.com/db-testing/

import type { Client } from 'pg';
import { test, expect, tc } from '../../fixtures/db';
import { QA_TOKEN } from '../../data/02_api-testing/api.data';
import { orderSchema } from '../../data/02_api-testing/schemas';
import { PAYMENT_TOKEN, REFUSED_CUSTOMER_ID, REFUSED_ORDER, SAVED_ORDER, STOCK_ORDER } from '../../data/03_db-testing/db.data';
import { logValue } from '../../utils/log';

// The API creates the order. The test reads the tables itself

async function readStock(reader: Client, sku: string): Promise<number> {
  const { rows } = await reader.query<{ stock: number }>('SELECT stock FROM products WHERE sku = $1', [sku]);
  expect(rows).toHaveLength(1);
  return rows[0]!.stock;
}

// Positive: one order makes the right rows in three tables
test('an order is saved with its product and payment', { tag: '@destructive', annotation: tc('TC-DB-001') }, async ({ api, reader }) => {
  // Create the order
  const { sku, quantity, unitPrice, total } = SAVED_ORDER;
  const response = await api.post('/orders', { token: QA_TOKEN, data: { sku, quantity, paymentToken: PAYMENT_TOKEN } });
  expect(response.status()).toBe(201);
  const { orderId } = orderSchema.parse(await response.json());

  // Read the order from the database
  const { rows } = await reader.query(
    `SELECT o.status, o.total, p.sku, i.quantity, i.unit_price, y.amount, y.method, y.status AS payment
     FROM orders o
     JOIN order_items i ON i.order_id = o.id
     JOIN products p ON p.id = i.product_id
     JOIN payments y ON y.order_id = o.id
     WHERE o.id = $1`,
    [Number(orderId.replace('ord-', ''))],
  );

  // Check that there is exactly one row with the right values
  expect(rows).toEqual([{ status: 'created', total, sku, quantity, unit_price: unitPrice, amount: total, method: 'visa', payment: 'authorized' }]);
  logValue('order', orderId);
});

// Positive: the stock goes down and comes back
test('an order lowers the stock and a cancel brings it back', { tag: '@destructive', annotation: tc('TC-DB-002') }, async ({ api, reader }) => {
  // Remember the stock
  const { sku, quantity } = STOCK_ORDER;
  const stock = await readStock(reader, sku);

  // Create the order and check the stock
  const response = await api.post('/orders', { token: QA_TOKEN, data: { sku, quantity, paymentToken: PAYMENT_TOKEN } });
  expect(response.status()).toBe(201);
  const { orderId } = orderSchema.parse(await response.json());
  expect(await readStock(reader, sku)).toBe(stock - quantity);

  // Cancel the order and check the stock again
  const cancelled = await api.patch(`/orders/${orderId}`, { token: QA_TOKEN, data: { status: 'cancelled' } });
  expect(cancelled.status()).toBe(200);
  expect(await readStock(reader, sku)).toBe(stock);
  logValue('stock', stock);
});

// Negative: no half order stays in the database
test('a refused order leaves nothing in the database', { tag: '@negative', annotation: tc('TC-DB-003') }, async ({ api, reader }) => {
  const readOrders = async () => (await reader.query<{ id: number }>('SELECT id FROM orders WHERE user_id = $1 ORDER BY id', [REFUSED_CUSTOMER_ID])).rows;

  // Remember the orders of the customer and the stock of the first product
  const orders = await readOrders();
  const stock = await readStock(reader, REFUSED_ORDER.items[0].sku);

  // Order two products. The second is not in stock
  const response = await api.post('/orders', { token: QA_TOKEN, data: { ...REFUSED_ORDER, paymentToken: PAYMENT_TOKEN } });
  expect(response.status()).toBe(409);

  // Check that the orders and the stock are the same
  expect(await readOrders()).toEqual(orders);
  expect(await readStock(reader, REFUSED_ORDER.items[0].sku)).toBe(stock);
  logValue('number of orders', orders.length);
});
