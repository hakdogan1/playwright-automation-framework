// https://qapractice.hakdogan.com/full-stack-testing/

import type { APIRequestContext } from '@playwright/test';
import { test, expect, tc } from '../../fixtures';
import { COURSE, CUSTOMER, HIDDEN_BUGS, LOCAL_API, QA_TOKEN, QUANTITY, TOTAL, bugReport } from '../../data/04_fullstack/fullstack.data';

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

interface SavedOrders {
  rows: { id: number; sku: string; quantity: number; total: number; status: string }[];
}

/** Reads the order without the page, so a mistake of the page cannot hide a mistake of the data. */
async function readOrder(request: APIRequestContext, orderId: string) {
  const headers = { Authorization: `Bearer ${QA_TOKEN}` };
  const answer = await request.get(`${LOCAL_API}/orders/${orderId}`, { headers });
  const saved = await request.get(`${LOCAL_API}/orders/${orderId}/rows`, { headers });
  return { status: answer.status(), order: (await answer.json()) as unknown, rows: ((await saved.json()) as SavedOrders).rows };
}

/** Creates real orders in the practice database on this computer. Its default data comes back by itself after one hour. */
test.describe('Full Stack Testing — real API and database', () => {
  test('an order is the same in UI, API and DB', { tag: ['@destructive'], annotation: [tc('TC-FST-011')] }, async ({ fullStackPage, request }) => {
    await fullStackPage.goto();

    await test.step('UI: create the order', async () => {
      await fullStackPage.fillOrder(ORDER);
      await fullStackPage.createOrder.click();
    });

    await expect(fullStackPage.orderId).toHaveText(/^ord-\d+$/);
    await expect(fullStackPage.ui.value('Total')).toHaveText(`$${TOTAL}`);

    const orderId = await fullStackPage.orderId.innerText();

    const { status, order, rows } = await test.step('API and DB: read the same order', () => readOrder(request, orderId));

    expect(status).toBe(200);
    expect(order).toMatchObject({ orderId, userId: CUSTOMER.id, status: 'created', total: 298, items: [{ sku: COURSE.sku, quantity: QUANTITY }] });
    expect(rows).toEqual([expect.objectContaining({ id: Number(orderId.replace('ord-', '')), sku: COURSE.sku, quantity: QUANTITY, total: 298, status: 'created' })]);

    await test.step('The page comes to the same result', async () => {
      await fullStackPage.readApiAndDatabase();
      await fullStackPage.decide('No bug');
    });

    await expect(fullStackPage.verdict).toContainText('PASS · 6 passed, 0 failed');
  });

  for (const hidden of HIDDEN_BUGS) {
    test(`${hidden.mode} is really in the data: ${hidden.place}`, { tag: ['@destructive'], annotation: [tc('TC-FST-012')] }, async ({ fullStackPage, request }) => {
      await fullStackPage.goto();

      await test.step(`UI: create the order with ${hidden.mode}`, async () => {
        await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
        await fullStackPage.createOrder.click();
      });

      await expect(fullStackPage.ui.value('Total')).toHaveText(hidden.ui);

      const orderId = await fullStackPage.orderId.innerText();

      const { order, rows } = await test.step('API and DB: read the same order', () => readOrder(request, orderId));

      expect(order).toMatchObject({ orderId, total: Number(hidden.api) });
      expect(rows.map((row) => row.total)).toEqual(Array<number>(hidden.rows).fill(Number(hidden.db)));

      await test.step(`The page comes to the same result: ${hidden.place}`, async () => {
        await fullStackPage.readApiAndDatabase();
        await fullStackPage.decide(hidden.place);
      });

      await expect(fullStackPage.verdict).toContainText('Correct.');
      await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);
    });
  }

  test('the bug report has the number and the values of a real order', { tag: ['@destructive'], annotation: [tc('TC-FST-018')] }, async ({ fullStackPage }) => {
    await fullStackPage.goto();

    await test.step('Create the order with Bug 1, do the steps and decide', async () => {
      await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
      await fullStackPage.createOrder.click();
      await expect(fullStackPage.orderId).toHaveText(/^ord-\d+$/);
      await fullStackPage.readApiAndDatabase();
      await fullStackPage.decide('Database');
    });

    const orderId = await fullStackPage.orderId.innerText();

    await expect(fullStackPage.reportText).toHaveText(bugReport('Bug 1', orderId));
  });
});
