import { test, expect, tc, bug } from '../../fixtures';
import { product, PRODUCTS, SETTLED_MS } from '../../data/bug-playground.data';
import { control, expected, isCatalogRequest, reproduce } from './support';

const CAMERA = product('p-camera');
const BACKPACK = product('p-backpack');
const catalogOrder = PRODUCTS.map((p) => p.name);

test.describe('Bug Playground — catalog defects', () => {
  test.describe('BUG-BP-02 search is case-sensitive', () => {
    test('reproduce: a lower-case query hides a matching product', reproduce(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Search "${BACKPACK.name}" (exact case)`, () => bp.catalog.search.fill(BACKPACK.name));

      await expect(bp.catalog.names).toHaveText([BACKPACK.name]);

      await test.step(`Search "${BACKPACK.name.toLowerCase()}"`, () => bp.catalog.search.fill(BACKPACK.name.toLowerCase()));

      await expect(bp.catalog.rows).toHaveCount(0);
      await expect(bp.catalog.emptyState).toBeVisible();
    });

    test.fail('expected: search ignores letter case', expected(tc('TC-BUG-002'), bug('BUG-BP-02')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Search "${BACKPACK.name.toLowerCase()}"`, () => bp.catalog.search.fill(BACKPACK.name.toLowerCase()));

      await expect(bp.catalog.names).toHaveText([BACKPACK.name], { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-05 product count is stale after a category change', () => {
    test('reproduce: Cameras shows one product but the count stays 8', reproduce(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();
      await expect(bp.catalog.count).toHaveText('8');

      await test.step('Select category "Cameras"', () => bp.catalog.category('Cameras').click());

      await expect(bp.catalog.names).toHaveText([CAMERA.name]);
      await expect(bp.catalog.count).toHaveText('8');
    });

    test.fail('expected: the count matches the visible products', expected(tc('TC-BUG-005'), bug('BUG-BP-05')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step('Select category "Cameras"', () => bp.catalog.category('Cameras').click());

      await expect(bp.catalog.count).toHaveText('1', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-13 sort control does not reorder products', () => {
    test('reproduce: "Price · high → low" leaves catalog order', reproduce(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();
      await expect(bp.catalog.names).toHaveText(catalogOrder);

      await test.step('Select "Price · high → low"', () => bp.catalog.sort.selectOption({ label: 'Price · high → low' }));

      await expect(bp.catalog.sort).toHaveValue('price-desc');
      await expect(bp.catalog.names).toHaveText(catalogOrder);
    });

    test.fail('expected: products are ordered by price, high to low', expected(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step('Select "Price · high → low"', () => bp.catalog.sort.selectOption({ label: 'Price · high → low' }));

      const byPriceDesc = [...PRODUCTS].sort((a, b) => b.price - a.price).map((p) => p.name);
      await expect(bp.catalog.names).toHaveText(byPriceDesc, { timeout: SETTLED_MS });
    });
  });

  test('control: catalog prices and categories render as defined', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ bugPlaygroundPage: bp }) => {
    // Guards the oracles above: if the catalog data changes, these tests need review, not the bugs.
    await bp.goto();
    await expect(bp.catalog.names).toHaveText(catalogOrder);
    await expect(bp.catalog.categoryLines()).toHaveText(PRODUCTS.map((p) => p.category));
    await expect(bp.catalog.priceLines()).toHaveText(PRODUCTS.map((p) => `$${p.price.toFixed(2)}`));
    // The catalog order must differ from the price order, or the sort tests prove nothing.
    expect(product('p-tripod').price).toBeGreaterThan(product('p-mini-tripod').price);
  });

  test('control: Refresh prices requests the prices and shows the full list again', control(tc('TC-BUG-013'), bug('BUG-BP-13')), async ({ bugPlaygroundPage: bp, page }) => {
    await bp.goto();
    const appOrigin = new URL(page.url()).origin;
    await bp.catalog.search.fill(BACKPACK.name);
    await expect(bp.catalog.names).toHaveText([BACKPACK.name]);
    const request = page.waitForRequest((r) => isCatalogRequest(r, appOrigin));

    await test.step('Press "Refresh prices"', () => bp.catalog.refresh.click());

    await request;
    await expect(bp.catalog.syncLabel).toHaveText('Prices refreshed · just now');
    await expect(bp.catalog.search).toHaveValue('');
    await expect(bp.catalog.names).toHaveText(catalogOrder);
    await expect(bp.catalog.priceLines()).toHaveText(PRODUCTS.map((p) => `$${p.price.toFixed(2)}`));
  });
});
