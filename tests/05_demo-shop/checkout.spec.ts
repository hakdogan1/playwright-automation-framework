// https://qapractice.hakdogan.com/demo-shop/checkout/

import { test, expect, tc } from '../../fixtures';
import { ADDRESS, NEW_ORDER, product } from '../../data/05_demo-shop/demo-shop.data';
import { logVerified } from '../../utils/log';

const MUG = product('steel-mug');
const TENT = product('two-person-tent');

// Positive: a customer can order a product
test('a customer can buy a product', { tag: '@smoke', annotation: tc('TC-DSH-001') }, async ({ catalogPage, cartPage, checkoutPage, orderConfirmedPage }) => {
  // Open the shop, add the mug and go to the checkout
  await catalogPage.goto({ mode: 'standard', signedIn: true });
  await catalogPage.addAndGoToCart(MUG.name);
  await cartPage.checkout.click();

  // Enter the address and place the order
  await checkoutPage.fillAddress(ADDRESS);
  await checkoutPage.placeOrder.click();

  // Check the order: $11.50 for the mug and $4.95 for shipping
  await expect(orderConfirmedPage.orderNumber).toHaveText(NEW_ORDER);
  await expect(orderConfirmedPage.details.filter({ hasText: '$' })).toHaveText('$16.45');
  await logVerified('order number', orderConfirmedPage.orderNumber);
});

// Negative: a customer cannot order with a wrong postcode
test('a wrong postcode stops the order', { tag: '@negative', annotation: tc('TC-DSH-002') }, async ({ catalogPage, cartPage, checkoutPage, page }) => {
  // Open the shop, add the mug and go to the checkout
  await catalogPage.goto({ mode: 'standard', signedIn: true });
  await catalogPage.addAndGoToCart(MUG.name);
  await cartPage.checkout.click();

  // Place the order with a postcode of 3 digits
  await checkoutPage.fillAddress({ ...ADDRESS, postcode: '123' });
  await checkoutPage.placeOrder.click();

  // Check the error. The customer stays on the page
  await expect(checkoutPage.postcodeError).toHaveText('Enter a postcode with 5 digits.');
  await expect(page).toHaveURL(/\/demo-shop\/checkout\/$/);
  await logVerified('error', checkoutPage.postcodeError);
});

// Negative: a customer cannot pay more than the wallet has
test('the wallet cannot pay an order that is too expensive', { tag: '@negative', annotation: tc('TC-DSH-003') }, async ({ catalogPage, cartPage, checkoutPage }) => {
  // Open the shop, add the tent for $129.00 and go to the checkout
  await catalogPage.goto({ mode: 'standard', signedIn: true });
  await catalogPage.addAndGoToCart(TENT.name);
  await cartPage.checkout.click();

  // Pay with the wallet. It has $50.00
  await checkoutPage.fillAddress(ADDRESS);
  await checkoutPage.payWithWallet.check();
  await checkoutPage.placeOrder.click();

  // Check the error
  await expect(checkoutPage.paymentError).toHaveText('There is not enough money in your wallet.');
  await logVerified('error', checkoutPage.paymentError);
});
