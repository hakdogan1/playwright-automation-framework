// https://qapractice.hakdogan.com/full-stack-testing/

import type { Client } from 'pg';
import { test, expect, tc } from '../../fixtures/full-stack';
import { QA_TOKEN } from '../../data/02_api-testing/api.data';
import { COURSE, CUSTOMER, HIDDEN_BUGS, QUANTITY, TOTAL } from '../../data/04_fullstack/fullstack.data';
import { logVerified } from '../../utils/log';

// Creates real orders in the practice database on this computer. The default data comes back after one hour

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

// Reads the order from the tables, without the page and the API. An order that was saved twice has two rows
async function readRows(reader: Client, orderId: string) {
  const { rows } = await reader.query<{ id: number; sku: string; quantity: number; total: string; status: string }>(
    `SELECT o.id, p.sku, i.quantity, o.total, o.status
     FROM orders o
     JOIN order_items i ON i.order_id = o.id
     JOIN products p ON p.id = i.product_id
     WHERE (o.user_id, o.created_at) = (SELECT user_id, created_at FROM orders WHERE id = $1)
     ORDER BY o.id`,
    [Number(orderId.replace('ord-', ''))],
  );
  return rows;
}

// Positive: a real order is the same in UI, API and DB
test('an order is the same in UI, API and DB', { tag: '@destructive', annotation: tc('TC-FST-011') }, async ({ fullStackPage, api, reader }) => {
  // Open the page
  await fullStackPage.goto();

  // UI: create the order
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();

  // Check the order on the page
  await expect(fullStackPage.orderId).toHaveText(/^ord-\d+$/);
  await expect(fullStackPage.ui.value('Total')).toHaveText(`$${TOTAL}`);

  // Remember the order number
  const orderId = await fullStackPage.orderId.innerText();

  // API: read the same order
  const response = await api.get(`/orders/${orderId}`, { token: QA_TOKEN });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ orderId, userId: CUSTOMER.id, status: 'created', total: 298, items: [{ sku: COURSE.sku, quantity: QUANTITY }] });

  // DB: read the same order
  expect(await readRows(reader, orderId)).toEqual([{ id: Number(orderId.replace('ord-', '')), sku: COURSE.sku, quantity: QUANTITY, total: TOTAL, status: 'created' }]);

  // Finish the steps on the page
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('No bug');

  // Check that the page has the same result
  await expect(fullStackPage.verdict).toContainText('PASS · 6 passed, 0 failed');
  await logVerified('decision', fullStackPage.verdict);
});

for (const hidden of HIDDEN_BUGS) {
  // Positive: each bug is really in the data
  test(`${hidden.mode} is really in the data: ${hidden.place}`, { tag: '@destructive', annotation: tc('TC-FST-012') }, async ({ fullStackPage, api, reader }) => {
    // Open the page
    await fullStackPage.goto();

    // UI: create the order with the bug
    await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
    await fullStackPage.createOrder.click();

    // Check the total on the page
    await expect(fullStackPage.ui.value('Total')).toHaveText(hidden.ui);

    // Remember the order number
    const orderId = await fullStackPage.orderId.innerText();

    // API: check the total of the same order
    const response = await api.get(`/orders/${orderId}`, { token: QA_TOKEN });
    expect(await response.json()).toMatchObject({ orderId, total: Number(hidden.api) });

    // DB: check the total of the same order
    const rows = await readRows(reader, orderId);
    expect(rows.map((row) => row.total)).toEqual(Array<string>(hidden.rows).fill(hidden.db));

    // Choose the place of the bug
    await fullStackPage.readApiAndDatabase();
    await fullStackPage.decide(hidden.place);

    // Check that the page has the same result
    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);
    await logVerified('decision', fullStackPage.verdict);
  });
}
