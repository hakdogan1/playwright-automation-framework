// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { BOOKS, UNKNOWN_SKU } from '../../data/02_api-testing/api.data';
import { productSchema } from '../../data/02_api-testing/schemas';
import { logValue } from '../../utils/log';

// These tests only read, so they also run against the online API

// Positive: the filter shows only the right products
test('user can filter the products', { tag: '@smoke', annotation: tc('TC-API-006') }, async ({ api }) => {
  // Ask for books up to $40
  const response = await api.get('/products', { params: BOOKS });

  // Check the products
  expect(response.status()).toBe(200);
  const { data } = (await response.json()) as { data: unknown[] };
  const products = productSchema.array().nonempty().parse(data);
  expect(products.filter(({ category }) => category !== BOOKS.category)).toEqual([]);
  expect(products.filter(({ price }) => price > BOOKS.maxPrice)).toEqual([]);
  logValue('number of books', products.length);
});

// Negative: a product that does not exist
test('user cannot open a product that does not exist', { tag: '@negative', annotation: tc('TC-API-007') }, async ({ api }) => {
  // Ask for an unknown product
  const response = await api.get(`/products/${UNKNOWN_SKU}`);

  // Check the error
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: 'not_found', message: 'Product was not found' });
  logValue('status', response.status());
});
