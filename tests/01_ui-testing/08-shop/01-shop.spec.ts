// https://qapractice.hakdogan.com/ui-testing/shop/

import { test, expect, tc } from '../../../fixtures';
import { EMAIL_ERROR, SHOP_EMAIL, WRONG_EMAIL } from '../../../data/01_ui-testing/08-shop/shop.data';
import { logVerified } from '../../../utils/log';

// Open the Shop page before each test
test.beforeEach(async ({ shopPage }) => {
  await shopPage.goto();
});

// Positive: a user can search for a product and buy it
test('user can search for a product and buy it', { tag: '@smoke', annotation: tc('TC-SHP-001') }, async ({ shopPage }) => {
  // Search for the keyboard and add it to the cart
  await shopPage.search.fill('Keyboard');
  await shopPage.addButton('Keyboard').click();

  // Open the cart and place the order
  await shopPage.cartButton.click();
  await shopPage.email.fill(SHOP_EMAIL);
  await shopPage.placeOrder.click();

  // Check the confirmation, and that the cart is empty again
  await expect(shopPage.orderSuccess).toHaveText('Order confirmed: 1 item, $49.99');
  await expect(shopPage.cartCount).toHaveText('0');
  await logVerified('order', shopPage.orderSuccess);
});

// Positive: the cart shows the total of more than one product
test('cart shows the total of more than one product', { tag: '@functional', annotation: tc('TC-SHP-002') }, async ({ shopPage }) => {
  // Add two keyboards and one headset
  await shopPage.addButton('Keyboard').click();
  await shopPage.addButton('Keyboard').click();
  await shopPage.addButton('Headset').click();

  // Open the cart
  await shopPage.cartButton.click();

  // Check the quantities and the total
  await expect(shopPage.cart).toContainText('$49.99 · quantity 2');
  await expect(shopPage.cart).toContainText('$79.99 · quantity 1');
  await expect(shopPage.cart).toContainText('Total: $179.97');
  await logVerified('number in the cart', shopPage.cartCount);
});

// Negative: a user cannot order with a wrong email
test('user cannot order with a wrong email', { tag: '@negative', annotation: tc('TC-SHP-004') }, async ({ shopPage }) => {
  // Add the webcam and open the cart
  await shopPage.addButton('Webcam').click();
  await shopPage.cartButton.click();

  // Place the order with a wrong email
  await shopPage.email.fill(WRONG_EMAIL);
  await shopPage.placeOrder.click();

  // Check the error. The cart stays open and there is no order
  await expect(shopPage.emailError).toHaveText(EMAIL_ERROR);
  await expect(shopPage.cart).toBeVisible();
  await expect(shopPage.orderSuccess).toHaveCount(0);
  await logVerified('error', shopPage.emailError);
});
