// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { newUser, ORDER_STEPS, ORDER_TO_REVIEW, REVIEW } from '../../data/02_api-testing/api.data';
import { orderSchema, reviewListSchema, reviewSchema, sessionSchema, userSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, API_USER } from '../../utils/credentials';
import type { PracticeApi } from '../../utils/practice-api';
import { logValue } from '../../utils/log';

// Every customer can review a product only once, so each test has a new customer
async function addCustomer(api: PracticeApi) {
  const user = newUser();
  const created = await api.post('/users', { token: ADMIN_TOKEN, data: { ...user, password: API_USER.password } });
  const { id } = userSchema.parse(await created.json());
  const signIn = await api.post('/sessions', { data: { email: user.email, password: API_USER.password } });
  const { token } = sessionSchema.parse(await signIn.json());
  return { ...user, id, token };
}

const readReviews = async (api: PracticeApi) => reviewListSchema.parse(await (await api.get(`/products/${ORDER_TO_REVIEW.sku}/reviews`)).json());

// Positive: order, delivery, review
test('customer can review a delivered product', { tag: '@destructive', annotation: tc('TC-API-028') }, async ({ api }) => {
  // Order a product as a new customer
  const customer = await addCustomer(api);
  const created = await api.post('/orders', { token: customer.token, data: ORDER_TO_REVIEW });
  const { orderId } = orderSchema.parse(await created.json());

  // Deliver the order as the admin
  for (const status of ORDER_STEPS) {
    const step = await api.patch(`/orders/${orderId}`, { token: ADMIN_TOKEN, data: { status } });
    expect(step.status()).toBe(200);
  }

  // Write the review
  const response = await api.post(`/products/${ORDER_TO_REVIEW.sku}/reviews`, { token: customer.token, data: REVIEW });

  // Check the review
  expect(response.status()).toBe(201);
  const { id, ...review } = reviewSchema.parse(await response.json());
  expect(review).toMatchObject({ ...REVIEW, userId: customer.id, sku: ORDER_TO_REVIEW.sku });

  // Check that everybody can read it
  const reviews = await readReviews(api);
  expect(reviews.data).toContainEqual({ id, ...REVIEW, firstName: customer.firstName, createdAt: review.createdAt });

  // Check the average rating
  const sum = reviews.data.reduce((total, { rating }) => total + rating, 0);
  expect(reviews.averageRating).toBeCloseTo(sum / reviews.data.length, 2);
  logValue('review', id);
});

// Negative: only buyers can write a review
test('customer cannot review a product without an order', { tag: '@negative', annotation: tc('TC-API-029') }, async ({ api }) => {
  // Write a review as a customer without orders
  const customer = await addCustomer(api);
  const response = await api.post(`/products/${ORDER_TO_REVIEW.sku}/reviews`, { token: customer.token, data: REVIEW });

  // Check the error
  expect(response.status()).toBe(403);
  expect(await response.json()).toEqual({ error: 'forbidden', message: 'Only a delivered product can be reviewed' });

  // Delete the customer: this works only while no review is saved
  const deleted = await api.delete(`/users/${customer.id}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);
  logValue('status', response.status());
});
