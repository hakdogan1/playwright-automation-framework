// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { ORDER, ORDER_TO_CANCEL, TOO_MANY } from '../../data/02_api-testing/api.data';
import { orderSchema, productSchema } from '../../data/02_api-testing/schemas';
import { QA_TOKEN } from '../../utils/credentials';
import type { PracticeApi } from '../../utils/practice-api';
import { logValue } from '../../utils/log';

const readStock = async (api: PracticeApi, sku: string) => productSchema.parse(await (await api.get(`/products/${sku}`)).json()).stock;

// Positive: the order has the right price and payment
test('user can create an order', { tag: '@destructive', annotation: tc('TC-API-008') }, async ({ api }) => {
  // Create the order
  const { sku, quantity, unitPrice, total, paymentToken } = ORDER;
  const response = await api.post('/orders', { token: QA_TOKEN, data: { sku, quantity, paymentToken } });

  // Check the order
  expect(response.status()).toBe(201);
  const order = orderSchema.parse(await response.json());
  expect(order).toMatchObject({
    status: 'created',
    total,
    items: [{ sku, quantity, unitPrice, lineTotal: total }],
    payments: [{ amount: total, method: 'visa', status: 'authorized' }],
  });

  // Read the order again: it is really saved
  const read = await api.get(`/orders/${order.orderId}`, { token: QA_TOKEN });
  expect(await read.json()).toEqual(order);
  logValue('order', order.orderId);
});

// Negative: more pieces than the shop has
test('user cannot order more than the stock', { tag: '@negative', annotation: tc('TC-API-009') }, async ({ api }) => {
  // Remember the stock
  const stock = await readStock(api, TOO_MANY.sku);
  expect(stock).toBeLessThan(TOO_MANY.quantity);

  // Order too many
  const response = await api.post('/orders', { token: QA_TOKEN, data: TOO_MANY });

  // Check the error
  expect(response.status()).toBe(409);
  expect(await response.json()).toMatchObject({ error: 'conflict', details: { available: stock } });

  // Check that the stock is the same
  expect(await readStock(api, TOO_MANY.sku)).toBe(stock);
  logValue('stock', stock);
});

// Special: after a cancel the money and the stock come back
test('user can cancel an order', { tag: '@destructive', annotation: tc('TC-API-010') }, async ({ api }) => {
  const { sku, quantity } = ORDER_TO_CANCEL;

  // Remember the stock and create the order
  const stock = await readStock(api, sku);
  const created = await api.post('/orders', { token: QA_TOKEN, data: ORDER_TO_CANCEL });
  expect(created.status()).toBe(201);
  const { orderId } = orderSchema.parse(await created.json());
  expect(await readStock(api, sku)).toBe(stock - quantity);

  // Cancel the order
  const response = await api.patch(`/orders/${orderId}`, { token: QA_TOKEN, data: { status: 'cancelled' } });

  expect(response.status()).toBe(200);

  // Read the order again and check the status, the payment and the stock
  const read = await api.get(`/orders/${orderId}`, { token: QA_TOKEN });
  expect(orderSchema.parse(await read.json())).toMatchObject({ orderId, status: 'cancelled', payments: [{ status: 'refunded' }] });
  expect(await readStock(api, sku)).toBe(stock);
  logValue('cancelled order', orderId);
});
