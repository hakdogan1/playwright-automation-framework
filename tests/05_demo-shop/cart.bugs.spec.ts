// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { product, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { expected, reproduce } from './support';
import { logVerified } from '../../utils/log';

// Each bug has these tests:
// reproduce = the bug is there, control = the part next to it works,
// expected = how it should work (test.fail: it fails on purpose until the bug is fixed)

const MUG = product('steel-mug');
const BOTTLE = product('water-bottle');
const SOCKS = product('wool-socks');

// BUG-BP-01 add to cart duplicates on rapid double activation
// Reproduce: a double-click adds two products
test('reproduce: a double-click adds two units', reproduce(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ productDetailsPage, demoShop, cartPage }) => {
  // Open the product page
  await productDetailsPage.goto(MUG.id);

  // Double-click "Add to cart" and open the cart
  await productDetailsPage.addButton.dblclick();
  await demoShop.goToCart.click();

  // Check the quantity
  await expect(cartPage.quantity(MUG.name)).toHaveText('2');
  await logVerified('quantity', cartPage.quantity(MUG.name));
});

// Expected: a double-click adds one product
test.fail('expected: a rapid double activation adds one unit', expected(tc('TC-BUG-001'), bug('BUG-BP-01')), async ({ productDetailsPage, demoShop, cartPage }) => {
  // Open the product page
  await productDetailsPage.goto(MUG.id);

  // Double-click "Add to cart" and open the cart
  await productDetailsPage.addButton.dblclick();
  await demoShop.goToCart.click();

  // Check the quantity
  await expect(cartPage.quantity(MUG.name)).toHaveText('1', { timeout: SETTLED_MS });
});

// BUG-BP-03 cart total shows floating-point noise
// Reproduce: the subtotal has too many decimals
test('reproduce: 12.34 + 7.65 renders $19.990000000000002', reproduce(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ catalogPage, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add two products and open the cart
  await catalogPage.addToCart(BOTTLE.name);
  await catalogPage.addToCart(SOCKS.name, 'M');
  await cartPage.openFromHeader();

  // Check the subtotal
  await expect(cartPage.lines).toHaveCount(2);
  await expect(cartPage.subtotal).toHaveText('$19.990000000000002');
  await logVerified('subtotal', cartPage.subtotal);
});

// Expected: the subtotal has two decimals
test.fail('expected: the subtotal is rounded to cents', expected(tc('TC-BUG-003'), bug('BUG-BP-03')), async ({ catalogPage, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add two products and open the cart
  await catalogPage.addToCart(BOTTLE.name);
  await catalogPage.addToCart(SOCKS.name, 'M');
  await cartPage.openFromHeader();

  // Check the subtotal
  await expect(cartPage.subtotal).toHaveText('$19.99', { timeout: SETTLED_MS });
});

// BUG-BP-06 cart accepts zero and negative quantities
// Reproduce: the quantity goes below zero
test('reproduce: decreasing below 1 shows -1 and a negative total', reproduce(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ catalogPage, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add one product, open the cart and press "−" twice
  await catalogPage.addAndGoToCart(MUG.name);
  await expect(cartPage.quantity(MUG.name)).toHaveText('1');
  await cartPage.decrease(MUG.name).click();
  await cartPage.decrease(MUG.name).click();

  // Check the quantity
  await expect(cartPage.quantity(MUG.name)).toHaveText('-1');
  await expect(cartPage.line(MUG.name)).toBeVisible();
  // The total is -11.50 for the mug + 4.95 for shipping
  await expect(cartPage.total).toHaveText('−$6.55');
  await logVerified('total', cartPage.total);
});

// Expected: the quantity stays at 1 or the product is removed
test.fail('expected: quantity never goes below 1 (or the line is removed)', expected(tc('TC-BUG-006'), bug('BUG-BP-06')), async ({ catalogPage, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add one product, open the cart and press "−" twice
  await catalogPage.addAndGoToCart(MUG.name);
  await expect(cartPage.quantity(MUG.name)).toHaveText('1');
  await cartPage.decrease(MUG.name).click();
  await cartPage.decrease(MUG.name).click();

  // Check that the quantity is not zero or negative
  await expect(cartPage.quantity(MUG.name).filter({ hasText: /^(0|-\d+)$/ })).toHaveCount(0, { timeout: SETTLED_MS });
});

// BUG-BP-14 cart button count is stale after a quantity change
// Reproduce: the Cart button keeps the old number
test('reproduce: the quantity is 2 but the Cart button still shows 1', reproduce(tc('TC-BUG-014'), bug('BUG-BP-14')), async ({ catalogPage, demoShop, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add one product, open the cart and press "+"
  await catalogPage.addAndGoToCart(MUG.name);
  await expect(demoShop.cartCount).toHaveText('1');
  await cartPage.increase(MUG.name).click();

  // Check that the quantity is 2, but the Cart button shows 1
  await expect(cartPage.quantity(MUG.name)).toHaveText('2');
  await expect(demoShop.cartCount).toHaveText('1');
  await logVerified('number on the Cart button', demoShop.cartCount);
});

// Expected: the Cart button shows the new number
test.fail('expected: the Cart button shows the new number of products', expected(tc('TC-BUG-014'), bug('BUG-BP-14')), async ({ catalogPage, demoShop, cartPage }) => {
  // Open the shop
  await catalogPage.goto();

  // Add one product, open the cart and press "+"
  await catalogPage.addAndGoToCart(MUG.name);
  await expect(demoShop.cartCount).toHaveText('1');
  await cartPage.increase(MUG.name).click();

  // Check the quantity and the Cart button
  await expect(cartPage.quantity(MUG.name)).toHaveText('2');
  await expect(demoShop.cartCount).toHaveText('2', { timeout: SETTLED_MS });
});
