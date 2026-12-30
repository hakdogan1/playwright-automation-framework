// https://qapractice.hakdogan.com/full-stack-testing/cancel-order/

import { test, expect, tc } from '../../fixtures/full-stack';
import { QA_TOKEN } from '../../data/02_api-testing/api.data';
import { COURSE, CUSTOMER, QUANTITY, TOTAL } from '../../data/04_fullstack/fullstack.data';
import { logVerified } from '../../utils/log';

// Creates and cancels a real order in the practice database on this computer. The default data comes back after one hour

// Positive: a real cancel is the same in UI, API and DB
test('a cancelled order is the same in UI, API and DB', { tag: '@destructive', annotation: tc('TC-CNL-004') }, async ({ cancelOrderPage, api, reader }) => {
  // Open the page
  await cancelOrderPage.goto();

  // UI: create the order
  await cancelOrderPage.fillOrder({ customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY });
  await cancelOrderPage.createOrder.click();
  await expect(cancelOrderPage.orderId).toHaveText(/^ord-\d+$/);
  const orderId = await cancelOrderPage.orderId.innerText();

  // UI: cancel the order
  await cancelOrderPage.cancelOrder.click();

  // Check the message on the page
  await expect(cancelOrderPage.ui.result).toContainText('Order cancelled');
  await expect(cancelOrderPage.ui.value('Refund')).toHaveText(`$${TOTAL}`);

  // API: read the same order
  const response = await api.get(`/orders/${orderId}`, { token: QA_TOKEN });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ orderId, status: 'cancelled', payments: [{ status: 'refunded', amount: Number(TOTAL) }] });

  // DB: read the status, the payment and how many courses came back
  const { rows } = await reader.query(
    `SELECT o.status, y.status AS payment, y.amount,
            (l.details -> p.sku ->> 'after')::int - (l.details -> p.sku ->> 'before')::int AS came_back
     FROM orders o
     JOIN payments y ON y.order_id = o.id
     JOIN order_items i ON i.order_id = o.id
     JOIN products p ON p.id = i.product_id
     JOIN audit_log l ON l.entity_id = o.id AND l.action = 'order.cancelled'
     WHERE o.id = $1`,
    [Number(orderId.replace('ord-', ''))],
  );
  expect(rows).toEqual([{ status: 'cancelled', payment: 'refunded', amount: TOTAL, came_back: QUANTITY }]);

  // Finish the steps on the page
  await cancelOrderPage.readApiAndDatabase();
  await cancelOrderPage.decide('No bug');

  // Check that the page has the same result
  await expect(cancelOrderPage.verdict).toContainText('PASS · 5 passed, 0 failed');
  await logVerified('decision', cancelOrderPage.verdict);
});
