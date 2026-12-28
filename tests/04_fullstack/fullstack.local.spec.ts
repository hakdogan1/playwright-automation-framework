// https://qapractice.hakdogan.com/full-stack-testing/

import type { APIRequestContext } from '@playwright/test';
import { test, expect, tc } from '../../fixtures';
import { COURSE, CUSTOMER, HIDDEN_BUGS, LOCAL_API, QA_TOKEN, QUANTITY, TOTAL, bugReport } from '../../data/04_fullstack/fullstack.data';
import { logVerified } from '../../utils/log';

// Creates real orders in the practice database on this computer. The default data comes back after one hour

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

interface SavedOrders {
  rows: { id: number; sku: string; quantity: number; total: number; status: string }[];
}

// Reads the order without the page, so a mistake of the page cannot hide a mistake of the data
async function readOrder(request: APIRequestContext, orderId: string) {
  const headers = { Authorization: `Bearer ${QA_TOKEN}` };
  const answer = await request.get(`${LOCAL_API}/orders/${orderId}`, { headers });
  const saved = await request.get(`${LOCAL_API}/orders/${orderId}/rows`, { headers });
  return { status: answer.status(), order: (await answer.json()) as unknown, rows: ((await saved.json()) as SavedOrders).rows };
}

// Positive: a real order is the same in UI, API and DB
test('an order is the same in UI, API and DB', { tag: '@destructive', annotation: tc('TC-FST-011') }, async ({ fullStackPage, request }) => {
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

  // API and DB: read the same order
  const { status, order, rows } = await readOrder(request, orderId);

  // Check the order in the API and in the database
  expect(status).toBe(200);
  expect(order).toMatchObject({ orderId, userId: CUSTOMER.id, status: 'created', total: 298, items: [{ sku: COURSE.sku, quantity: QUANTITY }] });
  expect(rows).toEqual([expect.objectContaining({ id: Number(orderId.replace('ord-', '')), sku: COURSE.sku, quantity: QUANTITY, total: 298, status: 'created' })]);

  // Finish the steps on the page
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('No bug');

  // Check that the page has the same result
  await expect(fullStackPage.verdict).toContainText('PASS · 6 passed, 0 failed');
  await logVerified('decision', fullStackPage.verdict);
});

for (const hidden of HIDDEN_BUGS) {
  // Positive: each bug is really in the data
  test(`${hidden.mode} is really in the data: ${hidden.place}`, { tag: '@destructive', annotation: tc('TC-FST-012') }, async ({ fullStackPage, request }) => {
    // Open the page
    await fullStackPage.goto();

    // UI: create the order with the bug
    await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
    await fullStackPage.createOrder.click();

    // Check the total on the page
    await expect(fullStackPage.ui.value('Total')).toHaveText(hidden.ui);

    // Remember the order number
    const orderId = await fullStackPage.orderId.innerText();

    // API and DB: read the same order
    const { order, rows } = await readOrder(request, orderId);

    // Check the total in the API and in the database
    expect(order).toMatchObject({ orderId, total: Number(hidden.api) });
    expect(rows.map((row) => row.total)).toEqual(Array<number>(hidden.rows).fill(Number(hidden.db)));

    // Choose the place of the bug
    await fullStackPage.readApiAndDatabase();
    await fullStackPage.decide(hidden.place);

    // Check that the page has the same result
    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);
    await logVerified('decision', fullStackPage.verdict);
  });
}

// Positive: the bug report has the number and values of a real order
test('the bug report has the number and the values of a real order', { tag: '@destructive', annotation: tc('TC-FST-018') }, async ({ fullStackPage }) => {
  // Open the page
  await fullStackPage.goto();

  // Create the order with Bug 1, do the steps and decide
  await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
  await fullStackPage.createOrder.click();
  await expect(fullStackPage.orderId).toHaveText(/^ord-\d+$/);
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('Database');

  // Remember the order number
  const orderId = await fullStackPage.orderId.innerText();

  // Check the text of the report
  await expect(fullStackPage.reportText).toHaveText(bugReport('Bug 1', orderId));
  await logVerified('bug report', fullStackPage.reportText);
});
