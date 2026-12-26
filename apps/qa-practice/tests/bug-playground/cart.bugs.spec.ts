import { test, expect, tc, bug } from '../../fixtures';
import { product, SETTLED_MS } from '../../data/bug-playground.data';
import { expected, reproduce } from './support';

const SD_CARD = product('p-sd-card');
const CLOTH = product('p-cloth');

test.describe('Bug Playground — cart defects', () => {
  test.describe('BUG-BP-01 add to cart duplicates on rapid double activation', () => {
    test('reproduce: a double-click adds two units', reproduce(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Double-click "Add to cart" for ${SD_CARD.name}`, () => bp.catalog.addButton(SD_CARD.name).dblclick());

      await expect(bp.cart.quantity(SD_CARD.name)).toHaveText('2');
    });

    test.fail('expected: a rapid double activation adds one unit', expected(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Double-click "Add to cart" for ${SD_CARD.name}`, () => bp.catalog.addButton(SD_CARD.name).dblclick());

      await expect(bp.cart.quantity(SD_CARD.name)).toHaveText('1', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-03 cart total shows floating-point noise', () => {
    test('reproduce: 12.34 + 7.65 renders 19.990000000000002', reproduce(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Add ${SD_CARD.name} and ${CLOTH.name}`, async () => {
        await bp.catalog.addButton(SD_CARD.name).click();
        await bp.catalog.addButton(CLOTH.name).click();
      });

      await expect(bp.cart.lines).toHaveCount(2);
      await expect(bp.cart.total).toHaveText('19.990000000000002');
    });

    test.fail('expected: the total is rounded to cents', expected(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Add ${SD_CARD.name} and ${CLOTH.name}`, async () => {
        await bp.catalog.addButton(SD_CARD.name).click();
        await bp.catalog.addButton(CLOTH.name).click();
      });

      await expect(bp.cart.total).toHaveText(/^\$?19\.99$/, { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-06 cart accepts zero and negative quantities', () => {
    test('reproduce: decreasing below 1 shows -1 and the total ignores the line', reproduce(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Add ${SD_CARD.name}, then press "decrease" twice`, async () => {
        await bp.catalog.addButton(SD_CARD.name).click();
        await expect(bp.cart.quantity(SD_CARD.name)).toHaveText('1');
        await bp.cart.decrease(SD_CARD.name).click();
        await bp.cart.decrease(SD_CARD.name).click();
      });

      await expect(bp.cart.quantity(SD_CARD.name)).toHaveText('-1');
      await expect(bp.cart.line(SD_CARD.name)).toBeVisible();
      await expect(bp.cart.total).toHaveText('0');
    });

    test.fail('expected: quantity never goes below 1 (or the line is removed)', expected(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ bugPlaygroundPage: bp }) => {
      await bp.goto();

      await test.step(`Add ${SD_CARD.name}, then press "decrease" twice`, async () => {
        await bp.catalog.addButton(SD_CARD.name).click();
        await expect(bp.cart.quantity(SD_CARD.name)).toHaveText('1');
        await bp.cart.decrease(SD_CARD.name).click();
        await bp.cart.decrease(SD_CARD.name).click();
      });

      await expect(bp.cart.quantity(SD_CARD.name).filter({ hasText: /^(0|-\d+)$/ })).toHaveCount(0, { timeout: SETTLED_MS });
    });
  });
});
