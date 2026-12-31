// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { BOOKS, LIMIT_TOO_HIGH, STATIONERY, UNKNOWN_SKU } from '../../data/02_api-testing/api.data';
import { categoryListSchema, productPageSchema, productSchema } from '../../data/02_api-testing/schemas';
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

// Positive: the pages together show every product once
test('user can open the second page of products', { tag: '@functional', annotation: tc('TC-API-017') }, async ({ api }) => {
  const { category, limit } = STATIONERY;

  // Ask for all products of the category, then for page 1 and page 2
  const readPage = async (params: Record<string, string | number>) => {
    const response = await api.get('/products', { params: { category, ...params } });
    expect(response.status()).toBe(200);
    return productPageSchema.parse(await response.json());
  };
  const all = await readPage({ limit: 100 });
  const first = await readPage({ limit, page: 1 });
  const second = await readPage({ limit, page: 2 });

  // Check the page numbers
  expect(second).toMatchObject({ page: 2, limit, total: all.data.length });

  // Check the products: 5 on the first page, the others on the second
  const skus = (page: typeof all) => page.data.map(({ sku }) => sku);
  expect(skus(first)).toEqual(skus(all).slice(0, limit));
  expect(skus(second)).toEqual(skus(all).slice(limit, 2 * limit));
  expect(second.data).not.toEqual([]);
  logValue('products on page 2', second.data.length);
});

// Negative: one page has a limit
test('user cannot ask for more than 100 products', { tag: '@negative', annotation: tc('TC-API-018') }, async ({ api }) => {
  // Ask for 101 products
  const response = await api.get('/products', { params: { limit: LIMIT_TOO_HIGH } });

  // Check the error: it names the wrong field
  expect(response.status()).toBe(400);
  const error: unknown = await response.json();
  expect(error).toMatchObject({ error: 'bad_request', details: [{ in: 'query', field: 'limit' }] });
  expect(error).not.toHaveProperty('data');
  logValue('status', response.status());
});

// Special: two requests must tell the same number
test('categories show the right number of products', { tag: '@functional', annotation: tc('TC-API-019') }, async ({ api }) => {
  // Ask for the categories
  const response = await api.get('/categories');
  expect(response.status()).toBe(200);
  const { data: categories } = categoryListSchema.parse(await response.json());

  // Ask for the products of one category
  const products = await api.get('/products', { params: { category: BOOKS.category } });
  const { total } = productPageSchema.parse(await products.json());

  // Check the number
  expect(total).toBeGreaterThan(0);
  expect(categories.filter(({ name }) => name === BOOKS.category)).toMatchObject([{ productCount: total }]);
  logValue('number of books', total);
});
