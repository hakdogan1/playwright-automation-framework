// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { product, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { expected, reproduce } from './support';

const MUG = product('steel-mug');
const BOTTLE = product('water-bottle');
const SOCKS = product('wool-socks');

test.describe('Demo Shop — cart defects', () => {
  test.describe('BUG-BP-01 add to cart duplicates on rapid double activation', () => {
    test('reproduce: a double-click adds two units', reproduce(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ demoShopPage: shop }) => {
      await shop.gotoProduct(MUG.id);

      await test.step(`Double-click "Add to cart" for ${MUG.name} and open the cart`, async () => {
        await shop.product.addButton.dblclick();
        await shop.added.goToCart.click();
      });

      await expect(shop.cart.quantity(MUG.name)).toHaveText('2');
    });

    test.fail('expected: a rapid double activation adds one unit', expected(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ demoShopPage: shop }) => {
      await shop.gotoProduct(MUG.id);

      await test.step(`Double-click "Add to cart" for ${MUG.name} and open the cart`, async () => {
        await shop.product.addButton.dblclick();
        await shop.added.goToCart.click();
      });

      await expect(shop.cart.quantity(MUG.name)).toHaveText('1', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-03 cart total shows floating-point noise', () => {
    test('reproduce: 12.34 + 7.65 renders $19.990000000000002', reproduce(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${BOTTLE.name} and ${SOCKS.name}, then open the cart`, async () => {
        await shop.addToCart(BOTTLE.name);
        await shop.addToCart(SOCKS.name, 'M');
        await shop.openCart();
      });

      await expect(shop.cart.lines).toHaveCount(2);
      await expect(shop.cart.subtotal).toHaveText('$19.990000000000002');
    });

    test.fail('expected: the subtotal is rounded to cents', expected(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${BOTTLE.name} and ${SOCKS.name}, then open the cart`, async () => {
        await shop.addToCart(BOTTLE.name);
        await shop.addToCart(SOCKS.name, 'M');
        await shop.openCart();
      });

      await expect(shop.cart.subtotal).toHaveText('$19.99', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-06 cart accepts zero and negative quantities', () => {
    test('reproduce: decreasing below 1 shows -1 and a negative total', reproduce(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${MUG.name}, open the cart and press "−" twice`, async () => {
        await shop.openCartWith(MUG.name);
        await expect(shop.cart.quantity(MUG.name)).toHaveText('1');
        await shop.cart.decrease(MUG.name).click();
        await shop.cart.decrease(MUG.name).click();
      });

      await expect(shop.cart.quantity(MUG.name)).toHaveText('-1');
      await expect(shop.cart.line(MUG.name)).toBeVisible();
      // -11.50 for the mug + 4.95 for shipping.
      await expect(shop.cart.total).toHaveText('−$6.55');
    });

    test.fail('expected: quantity never goes below 1 (or the line is removed)', expected(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${MUG.name}, open the cart and press "−" twice`, async () => {
        await shop.openCartWith(MUG.name);
        await expect(shop.cart.quantity(MUG.name)).toHaveText('1');
        await shop.cart.decrease(MUG.name).click();
        await shop.cart.decrease(MUG.name).click();
      });

      await expect(shop.cart.quantity(MUG.name).filter({ hasText: /^(0|-\d+)$/ })).toHaveCount(0, { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-14 cart button count is stale after a quantity change', () => {
    test('reproduce: the quantity is 2 but the Cart button still shows 1', reproduce(tc('TC-BUG-014'), bug('BUG-BP-14')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${MUG.name}, open the cart and press "+"`, async () => {
        await shop.openCartWith(MUG.name);
        await expect(shop.cartCount).toHaveText('1');
        await shop.cart.increase(MUG.name).click();
      });

      await expect(shop.cart.quantity(MUG.name)).toHaveText('2');
      await expect(shop.cartCount).toHaveText('1');
    });

    test.fail('expected: the Cart button shows the new number of products', expected(tc('TC-BUG-014'), bug('BUG-BP-14')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step(`Add ${MUG.name}, open the cart and press "+"`, async () => {
        await shop.openCartWith(MUG.name);
        await expect(shop.cartCount).toHaveText('1');
        await shop.cart.increase(MUG.name).click();
      });

      await expect(shop.cart.quantity(MUG.name)).toHaveText('2');
      await expect(shop.cartCount).toHaveText('2', { timeout: SETTLED_MS });
    });
  });
});
