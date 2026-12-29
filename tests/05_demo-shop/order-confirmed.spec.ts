// https://qapractice.hakdogan.com/demo-shop/order-confirmed/

import { test, expect, tc } from '../../fixtures';
import { ADDRESS, NEW_ORDER, product } from '../../data/05_demo-shop/demo-shop.data';
import { logVerified } from '../../utils/log';

const MUG = product('steel-mug');

// Positive: a new order is also in the list of orders
test('the new order is in the list of orders', { tag: '@functional', annotation: tc('TC-DSH-004') }, async ({ catalogPage, cartPage, checkoutPage, orderConfirmedPage, ordersPage }) => {
  // Buy the mug
  await catalogPage.goto({ mode: 'standard', signedIn: true });
  await catalogPage.addAndGoToCart(MUG.name);
  await cartPage.checkout.click();
  await checkoutPage.fillAddress(ADDRESS);
  await checkoutPage.placeOrder.click();

  // Click "See all orders"
  await orderConfirmedPage.allOrders.click();

  // Check that the new order is the first one
  await expect(ordersPage.rows.first()).toContainText(NEW_ORDER);
  await expect(ordersPage.rows.first()).toContainText(MUG.name);
  await logVerified('orders', ordersPage.count);
});

// Edge case: a customer opens the page without an order
test('the page without an order says that there is no new order', { tag: '@edge', annotation: tc('TC-DSH-005') }, async ({ orderConfirmedPage }) => {
  // Open the page
  await orderConfirmedPage.goto({ mode: 'standard' });

  // Check the message
  await expect(orderConfirmedPage.noOrder).toBeVisible();
  await expect(orderConfirmedPage.orderNumber).toHaveCount(0);
  await logVerified('message', orderConfirmedPage.noOrder);
});
