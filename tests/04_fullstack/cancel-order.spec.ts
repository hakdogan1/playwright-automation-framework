// https://qapractice.hakdogan.com/full-stack-testing/cancel-order/

import { test, expect, tc } from '../../fixtures';
import { CANCEL_BUGS, STOCK_AFTER } from '../../data/04_fullstack/cancel-order.data';
import { COURSE, CUSTOMER, QUANTITY, TOTAL } from '../../data/04_fullstack/fullstack.data';
import { fakeCancelApi } from '../../utils/fake-cancel-api';
import { logVerified } from '../../utils/log';

// The page is real, but the API answers are fake: no order is created. The real chain is in cancel-order.local.spec.ts
// fakeCancelApi gives the answers of the API

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

// Positive: after a cancel the money and the stock are back
test('user can cancel an order', { tag: '@smoke', annotation: tc('TC-CNL-001') }, async ({ cancelOrderPage, guard }) => {
  // Open the page
  fakeCancelApi(guard);
  await cancelOrderPage.goto();

  // Create the order and cancel it
  await cancelOrderPage.fillOrder(ORDER);
  await cancelOrderPage.createOrder.click();
  await cancelOrderPage.cancelOrder.click();

  // Check the message on the page
  await expect(cancelOrderPage.ui.result).toContainText('Order cancelled');
  await expect(cancelOrderPage.ui.value('Refund')).toHaveText(`$${TOTAL}`);

  // Read the order from the API and the database
  await cancelOrderPage.readApiAndDatabase();

  // Check the status, the payment and the stock
  await expect(cancelOrderPage.api.value('status')).toHaveText('cancelled');
  await expect(cancelOrderPage.api.value('payment')).toHaveText('refunded');
  await expect(cancelOrderPage.db.value('status')).toHaveText('cancelled');
  await expect(cancelOrderPage.db.value('payment')).toHaveText('refunded');
  await expect(cancelOrderPage.db.value('stock_after')).toHaveText(String(STOCK_AFTER));

  // Decide "No bug"
  await cancelOrderPage.decide('No bug');

  // Check that the decision is correct
  await expect(cancelOrderPage.verdict).toContainText('Correct.');
  await expect(cancelOrderPage.verdict).toContainText('PASS · 5 passed, 0 failed');
  await logVerified('decision', cancelOrderPage.verdict);
});

// Negative: there is nothing to cancel without an order
test('user cannot cancel without an order', { tag: '@negative', annotation: tc('TC-CNL-002') }, async ({ cancelOrderPage, guard }) => {
  // Open the page
  fakeCancelApi(guard);
  await cancelOrderPage.goto();

  // Check that the button is off and says what to do first
  await expect(cancelOrderPage.createOrderFirst).toBeDisabled();
  await expect(cancelOrderPage.cancelOrder).toBeHidden();
  await expect(cancelOrderPage.ui.result).toBeEmpty();
  await logVerified('button', cancelOrderPage.createOrderFirst);
});

for (const bug of CANCEL_BUGS) {
  for (const place of bug.places) {
    // Special: the page says "Order cancelled", but one value is wrong
    test(`user can find ${bug.mode} in: ${place}`, { tag: '@functional', annotation: tc('TC-CNL-003') }, async ({ cancelOrderPage, guard }) => {
      // Open the page. The fake API has the bug
      fakeCancelApi(guard, bug.practiceBug);
      await cancelOrderPage.goto();

      // Create the order with the bug and cancel it
      await cancelOrderPage.fillOrder({ ...ORDER, mode: bug.mode });
      await cancelOrderPage.createOrder.click();
      await cancelOrderPage.cancelOrder.click();

      // Check that the page looks right
      await expect(cancelOrderPage.ui.result).toContainText('Order cancelled');

      // Read the order and choose the place of the bug
      await cancelOrderPage.readApiAndDatabase();
      await cancelOrderPage.decide(place);

      // Check that the decision is correct and the bug is explained
      await expect(cancelOrderPage.verdict).toContainText('Correct.');
      await expect(cancelOrderPage.verdict).toContainText(bug.explanation);
      await expect(cancelOrderPage.verdict).toContainText('FAIL · 4 passed, 1 failed');
      await expect(cancelOrderPage.totals).toHaveText([...bug.boxes]);
      await expect(cancelOrderPage.cells(bug.check)).toHaveText([...bug.cells]);

      // Check the title of the bug report
      await expect(cancelOrderPage.reportText).toContainText(`Title: ${bug.title}`);
      await logVerified('decision', cancelOrderPage.verdict);
    });
  }
}
