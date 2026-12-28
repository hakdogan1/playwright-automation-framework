// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { CATEGORIES, product, PRODUCTS, PRODUCTS_PER_PAGE, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';
import { logVerified } from '../../utils/log';

// Each bug has these tests:
// reproduce = the bug is there, control = the part next to it works,
// expected = how it should work (test.fail: it fails on purpose until the bug is fixed)

const BOTTLE = product('water-bottle');
const namesOf = (products: readonly { name: string }[]) => products.map((p) => p.name);
const firstPage = namesOf(PRODUCTS.slice(0, PRODUCTS_PER_PAGE));
const cooking = namesOf(PRODUCTS.filter((p) => p.category === 'Cooking'));
const byPriceDesc = namesOf([...PRODUCTS].sort((a, b) => b.price - a.price).slice(0, PRODUCTS_PER_PAGE));

// BUG-BP-02 search is case-sensitive
// Reproduce: a search in small letters finds nothing
test('reproduce: a lower-case query hides a matching product', reproduce(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Search for the exact name
  await demoShopPage.catalog.searchFor(BOTTLE.name);

  // Check that the product shows
  await expect(demoShopPage.catalog.names).toHaveText([BOTTLE.name]);

  // Search for the name in small letters
  await demoShopPage.catalog.searchFor(BOTTLE.name.toLowerCase());

  // Check that there is no product
  await expect(demoShopPage.catalog.emptyState).toBeVisible();
  await expect(demoShopPage.catalog.rows).toHaveCount(0);
  await logVerified('empty list', demoShopPage.catalog.emptyState);
});

// Expected: a search in small letters finds the product
test.fail('expected: search ignores letter case', expected(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Search for the name in small letters
  await demoShopPage.catalog.searchFor(BOTTLE.name.toLowerCase());

  // Check that the product shows
  await expect(demoShopPage.catalog.names).toHaveText([BOTTLE.name], { timeout: SETTLED_MS });
});

// BUG-BP-05 product count is stale after a category change
// Reproduce: the list changes, but the number does not
test('reproduce: Cooking shows four products but the count stays 24', reproduce(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ demoShopPage }) => {
  // Open the shop and check the number of products
  await demoShopPage.goto();
  await expect(demoShopPage.catalog.count).toHaveText('24 products');

  // Select category "Cooking"
  await demoShopPage.catalog.category('Cooking').click();

  // Check that four products show, but the number is still 24
  await expect(demoShopPage.catalog.names).toHaveText(cooking);
  await expect(demoShopPage.catalog.count).toHaveText('24 products');
  await logVerified('number of products', demoShopPage.catalog.count);
});

// Expected: the number changes with the category
test.fail('expected: the count matches the visible products', expected(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Select category "Cooking"
  await demoShopPage.catalog.category('Cooking').click();

  // Check the number of products
  await expect(demoShopPage.catalog.count).toHaveText(`${cooking.length} products`, { timeout: SETTLED_MS });
});

// BUG-BP-13 sort control does not reorder products
// Reproduce: the order stays the same after sorting
test('reproduce: "Price: high to low" leaves catalog order', reproduce(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage }) => {
  // Open the shop and check the order
  await demoShopPage.goto();
  await expect(demoShopPage.catalog.names).toHaveText(firstPage);

  // Select "Price: high to low"
  await demoShopPage.catalog.sort.selectOption({ label: 'Price: high to low' });

  // Check that the choice changed, but the order did not
  await expect(demoShopPage.catalog.sort).toHaveValue('price-high');
  await expect(demoShopPage.catalog.names).toHaveText(firstPage);
  await logVerified('sort choice', demoShopPage.catalog.sort);
});

// Control: sorting works in Standard mode
test('control: Standard mode orders the products by price, high to low', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage }) => {
  // Open the shop in Standard mode and check the order
  await demoShopPage.goto({ mode: 'standard' });
  await expect(demoShopPage.catalog.names).toHaveText(firstPage);

  // Select "Price: high to low"
  await demoShopPage.catalog.sort.selectOption({ label: 'Price: high to low' });

  // Check the new order
  await expect(demoShopPage.catalog.names).toHaveText(byPriceDesc);
  await logVerified('first product', demoShopPage.catalog.names.first());
});

// Expected: the products are sorted by price
test.fail('expected: products are ordered by price, high to low', expected(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Select "Price: high to low"
  await demoShopPage.catalog.sort.selectOption({ label: 'Price: high to low' });

  // Check the new order
  await expect(demoShopPage.catalog.names).toHaveText(byPriceDesc, { timeout: SETTLED_MS });
});

// Control: the shop shows the products of our test data
test('control: catalog names, prices and categories render as defined', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage }) => {
  // Open the shop. If this test fails, the products changed: check the test data first
  await demoShopPage.goto();

  // Go through both pages
  for (const [index, link] of ['Page 1', 'Page 2'].entries()) {
    const products = PRODUCTS.slice(index * PRODUCTS_PER_PAGE, (index + 1) * PRODUCTS_PER_PAGE);

    // Open the page
    await demoShopPage.catalog.pages.getByRole('link', { name: link, exact: true }).click();

    // Check the names and prices of the page
    await expect(demoShopPage.catalog.names).toHaveText(namesOf(products));
    await expect(demoShopPage.catalog.priceLines()).toHaveText(products.map((p) => new RegExp(`^\\$${p.price.toFixed(2)}(,|$)`)));
  }

  // Go through the categories
  for (const category of CATEGORIES) {
    // Open the category
    await demoShopPage.catalog.category(category).click();

    // Check the products of the category
    await expect(demoShopPage.catalog.names).toHaveText(namesOf(PRODUCTS.filter((p) => p.category === category)));
  }

  // The order by price must be different, or the sort tests prove nothing
  expect(byPriceDesc).not.toEqual(firstPage);
  await logVerified('first product', demoShopPage.catalog.names.first());
});
