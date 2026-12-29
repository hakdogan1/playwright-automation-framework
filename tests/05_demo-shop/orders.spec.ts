// https://qapractice.hakdogan.com/demo-shop/orders/

import { test, expect, tc } from '../../fixtures';
import { captureDownload } from '../../utils/downloads';
import { logVerified } from '../../utils/log';

// Positive: a customer sees the old orders, 5 on a page
test('the page shows 12 orders, 5 on a page', { tag: '@functional', annotation: tc('TC-DSH-009') }, async ({ ordersPage }) => {
  // Open the page
  await ordersPage.goto({ mode: 'standard' });

  // Check the number of orders and rows
  await expect(ordersPage.count).toHaveText('12 orders · Page 1 of 3');
  await expect(ordersPage.rows).toHaveCount(5);
  await logVerified('orders', ordersPage.count);
});

// Positive: the status filter shows only the right orders
test('the filter "Cancelled" shows three orders', { tag: '@functional', annotation: tc('TC-DSH-010') }, async ({ ordersPage }) => {
  // Open the page and choose "Cancelled"
  await ordersPage.goto({ mode: 'standard' });
  await ordersPage.status.selectOption('Cancelled');

  // Check the orders
  await expect(ordersPage.rows).toContainText(['WF-1008', 'WF-1004', 'WF-1002']);
  await expect(ordersPage.rows).toHaveCount(3);
  await logVerified('orders', ordersPage.count);
});

// Edge case: a search can find nothing
test('a search without a result shows a message', { tag: '@edge', annotation: tc('TC-DSH-011') }, async ({ ordersPage }) => {
  // Open the page and search for a product that nobody ordered
  await ordersPage.goto({ mode: 'standard' });
  await ordersPage.search.fill('Canoe');

  // Check the message
  await expect(ordersPage.noOrders).toBeVisible();
  await expect(ordersPage.rows).toHaveCount(0);
  await logVerified('message', ordersPage.noOrders);
});

// Positive: a customer can download the orders
test('the orders can be saved as a CSV file', { tag: '@functional', annotation: tc('TC-DSH-012') }, async ({ ordersPage, page }) => {
  // Open the page and click "Export to CSV"
  await ordersPage.goto({ mode: 'standard' });
  const file = await captureDownload(page, () => ordersPage.exportButton.click());

  // Check the file: one line for the titles and 12 orders
  expect(file.name).toBe('white-falcon-orders.csv');
  expect(file.bytes.toString().trim().split('\n')).toHaveLength(13);
  await logVerified('orders', ordersPage.count);
});
