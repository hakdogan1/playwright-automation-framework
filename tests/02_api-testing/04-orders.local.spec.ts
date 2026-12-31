// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { MIA, ORDER, ORDER_STEPS, ORDER_TO_CANCEL, ORDER_TO_DELIVER, ORDER_WITH_WRONG_STEP, OTHER_USER, TOO_MANY } from '../../data/02_api-testing/api.data';
import { orderPageSchema, orderSchema, productSchema, sessionSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, API_USER, QA_TOKEN } from '../../utils/credentials';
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

// Positive: a customer gets a list without the orders of other people
test('customer sees only their own orders', { tag: '@functional', annotation: tc('TC-API-020') }, async ({ api }) => {
  // Sign in as a customer
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Ask for the orders
  const response = await api.get('/orders', { token, params: { limit: 100 } });

  // Check that every order belongs to the customer
  expect(response.status()).toBe(200);
  const own = orderPageSchema.parse(await response.json());
  expect(own.data).not.toEqual([]);
  expect(own.data.filter(({ userId }) => userId !== MIA.id)).toEqual([]);

  // Check that no order is missing: the admin sees the same orders of this customer
  const admin = await api.get('/orders', { token: ADMIN_TOKEN, params: { userId: MIA.id, limit: 100 } });
  expect(await admin.json()).toEqual(own);
  logValue('number of orders', own.total);
});

// Negative: the API does not even say that the order exists
test('customer cannot open the order of another user', { tag: '@negative', annotation: tc('TC-API-021') }, async ({ api }) => {
  // Sign in as a customer
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Open an order of somebody else
  const response = await api.get(`/orders/${OTHER_USER.orderId}`, { token });

  // Check the error
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: 'not_found', message: 'Order was not found' });

  // Check that the order exists: the admin can open it
  const admin = await api.get(`/orders/${OTHER_USER.orderId}`, { token: ADMIN_TOKEN });
  expect(admin.status()).toBe(200);
  logValue('status', response.status());
});

// Positive: paid, shipped, delivered
test('admin can deliver an order', { tag: '@destructive', annotation: tc('TC-API-022') }, async ({ api }) => {
  // Create the order
  const created = await api.post('/orders', { token: QA_TOKEN, data: ORDER_TO_DELIVER });
  expect(created.status()).toBe(201);
  const { orderId } = orderSchema.parse(await created.json());

  // Go through every step
  for (const status of ORDER_STEPS) {
    const response = await api.patch(`/orders/${orderId}`, { token: ADMIN_TOKEN, data: { status } });
    expect(response.status()).toBe(200);
    expect(orderSchema.parse(await response.json())).toMatchObject({ orderId, status });
  }

  // Read the order again: it is delivered and the money is taken
  const read = await api.get(`/orders/${orderId}`, { token: ADMIN_TOKEN });
  expect(orderSchema.parse(await read.json())).toMatchObject({ orderId, status: 'delivered', payments: [{ status: 'captured' }] });
  logValue('delivered order', orderId);
});

// Negative: an order that is not paid cannot be shipped
test('an order cannot skip a step', { tag: '@negative', annotation: tc('TC-API-023') }, async ({ api }) => {
  // Create the order
  const created = await api.post('/orders', { token: QA_TOKEN, data: ORDER_WITH_WRONG_STEP });
  expect(created.status()).toBe(201);
  const { orderId } = orderSchema.parse(await created.json());

  // Ship it without a payment
  const response = await api.patch(`/orders/${orderId}`, { token: ADMIN_TOKEN, data: { status: 'shipped' } });

  // Check the error
  expect(response.status()).toBe(409);
  expect(await response.json()).toEqual({ error: 'conflict', message: 'An order cannot go from created to shipped' });

  // Check that the order is the same
  const read = await api.get(`/orders/${orderId}`, { token: ADMIN_TOKEN });
  expect(orderSchema.parse(await read.json())).toMatchObject({ orderId, status: 'created', payments: [{ status: 'authorized' }] });
  logValue('order', orderId);
});
