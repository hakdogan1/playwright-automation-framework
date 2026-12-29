// https://qapractice.hakdogan.com/db-testing/

import { test, expect, tc } from '../../fixtures/db';
import { DEFAULT_ORDERS } from '../../data/03_db-testing/db.data';
import { logValue } from '../../utils/log';

// Positive: the total of an order is the sum of its products
test('every order total is the sum of its products', { tag: '@functional', annotation: tc('TC-DB-007') }, async ({ reader }) => {
  // Add up the products of each order
  const { rows } = await reader.query<{ id: number; total: string; sum: string | null }>(
    `SELECT o.id, o.total, sum(i.quantity * i.unit_price) AS sum
     FROM orders o
     LEFT JOIN order_items i ON i.order_id = o.id
     WHERE o.id BETWEEN $1 AND $2
     GROUP BY o.id
     ORDER BY o.id`,
    [DEFAULT_ORDERS.first, DEFAULT_ORDERS.last],
  );

  // Check that no order has a different total
  expect(rows).toHaveLength(DEFAULT_ORDERS.count);
  expect(rows.filter(({ total, sum }) => total !== sum)).toEqual([]);
  logValue('number of orders', rows.length);
});
