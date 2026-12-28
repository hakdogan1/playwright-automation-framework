// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { CATEGORIES, product, PRODUCTS, PRODUCTS_PER_PAGE, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';

const BOTTLE = product('water-bottle');
const namesOf = (products: readonly { name: string }[]) => products.map((p) => p.name);
const firstPage = namesOf(PRODUCTS.slice(0, PRODUCTS_PER_PAGE));
const cooking = namesOf(PRODUCTS.filter((p) => p.category === 'Cooking'));
const byPriceDesc = namesOf([...PRODUCTS].sort((a, b) => b.price - a.price).slice(0, PRODUCTS_PER_PAGE));

test.describe('Demo Shop — catalog defects', () => {
  test.describe('BUG-BP-02 search is case-sensitive', () => {
    test('reproduce: a lower-case query hides a matching product', reproduce(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Search "${BOTTLE.name}" (exact case)`, () => shop.catalog.searchFor(BOTTLE.name));

      await expect(shop.catalog.names).toHaveText([BOTTLE.name]);

      await test.step(`Search "${BOTTLE.name.toLowerCase()}"`, () => shop.catalog.searchFor(BOTTLE.name.toLowerCase()));

      await expect(shop.catalog.emptyState).toBeVisible();
      await expect(shop.catalog.rows).toHaveCount(0);
    });

    test.fail('expected: search ignores letter case', expected(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Search "${BOTTLE.name.toLowerCase()}"`, () => shop.catalog.searchFor(BOTTLE.name.toLowerCase()));

      await expect(shop.catalog.names).toHaveText([BOTTLE.name], { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-05 product count is stale after a category change', () => {
    test('reproduce: Cooking shows four products but the count stays 24', reproduce(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      await expect(shop.catalog.count).toHaveText('24 products');

      await test.step('Select category "Cooking"', () => shop.catalog.category('Cooking').click());

      await expect(shop.catalog.names).toHaveText(cooking);
      await expect(shop.catalog.count).toHaveText('24 products');
    });

    test.fail('expected: the count matches the visible products', expected(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step('Select category "Cooking"', () => shop.catalog.category('Cooking').click());

      await expect(shop.catalog.count).toHaveText(`${cooking.length} products`, { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-13 sort control does not reorder products', () => {
    test('reproduce: "Price: high to low" leaves catalog order', reproduce(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      await expect(shop.catalog.names).toHaveText(firstPage);

      await test.step('Select "Price: high to low"', () => shop.catalog.sort.selectOption({ label: 'Price: high to low' }));

      await expect(shop.catalog.sort).toHaveValue('price-high');
      await expect(shop.catalog.names).toHaveText(firstPage);
    });

    test('control: Standard mode orders the products by price, high to low', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage: shop }) => {
      await shop.goto({ mode: 'standard' });
      await expect(shop.catalog.names).toHaveText(firstPage);

      await test.step('Select "Price: high to low"', () => shop.catalog.sort.selectOption({ label: 'Price: high to low' }));

      await expect(shop.catalog.names).toHaveText(byPriceDesc);
    });

    test.fail('expected: products are ordered by price, high to low', expected(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step('Select "Price: high to low"', () => shop.catalog.sort.selectOption({ label: 'Price: high to low' }));

      await expect(shop.catalog.names).toHaveText(byPriceDesc, { timeout: SETTLED_MS });
    });
  });

  test('control: catalog names, prices and categories render as defined', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ demoShopPage: shop }) => {
    // Guards the oracles above: if the catalog data changes, these tests need review, not the bugs.
    await shop.goto();

    for (const [index, link] of ['Page 1', 'Page 2'].entries()) {
      const products = PRODUCTS.slice(index * PRODUCTS_PER_PAGE, (index + 1) * PRODUCTS_PER_PAGE);

      await test.step(`Open ${link}`, () => shop.catalog.pages.getByRole('link', { name: link, exact: true }).click());

      await expect(shop.catalog.names).toHaveText(namesOf(products));
      await expect(shop.catalog.priceLines()).toHaveText(products.map((p) => new RegExp(`^\\$${p.price.toFixed(2)}(,|$)`)));
    }

    for (const category of CATEGORIES) {
      await test.step(`Open category "${category}"`, () => shop.catalog.category(category).click());

      await expect(shop.catalog.names).toHaveText(namesOf(PRODUCTS.filter((p) => p.category === category)));
    }

    // The catalog order must differ from the price order, or the sort tests prove nothing.
    expect(byPriceDesc).not.toEqual(firstPage);
  });
});
