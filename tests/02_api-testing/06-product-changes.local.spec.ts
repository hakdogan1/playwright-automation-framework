// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { NEW_PRICE, newProduct } from '../../data/02_api-testing/api.data';
import { productSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, QA_TOKEN } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// Positive: the whole life of a product
test('admin can add, change and delete a product', { tag: '@destructive', annotation: tc('TC-API-024') }, async ({ api }) => {
  const product = newProduct();

  // Add the product
  const created = await api.post('/products', { token: ADMIN_TOKEN, data: product });

  // Check the new product
  expect(created.status()).toBe(201);
  expect(productSchema.parse(await created.json())).toMatchObject({ ...product, currency: 'USD', isActive: true });

  // Change the price
  const changed = await api.patch(`/products/${product.sku}`, { token: ADMIN_TOKEN, data: { price: NEW_PRICE } });
  expect(changed.status()).toBe(200);

  // Read the product again: only the price is different
  const read = await api.get(`/products/${product.sku}`);
  expect(productSchema.parse(await read.json())).toMatchObject({ ...product, price: NEW_PRICE });

  // Delete the product
  const deleted = await api.delete(`/products/${product.sku}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);

  // Check that the product is gone
  const gone = await api.get(`/products/${product.sku}`);
  expect(gone.status()).toBe(404);
  logValue('deleted product', product.sku);
});

// Negative: only an admin may change the shop
test('QA cannot add a product', { tag: '@negative', annotation: tc('TC-API-025') }, async ({ api }) => {
  const product = newProduct();

  // Add the product with the token of a tester
  const response = await api.post('/products', { token: QA_TOKEN, data: product });

  // Check the error
  expect(response.status()).toBe(403);
  expect(await response.json()).toMatchObject({ error: 'forbidden' });

  // Check that the product was not saved
  const read = await api.get(`/products/${product.sku}`);
  expect(read.status()).toBe(404);
  logValue('status', response.status());
});
