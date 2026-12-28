// https://qapractice.hakdogan.com/full-stack-testing/

import { test, expect, tc } from '../../fixtures';
import { BOOK, COURSE, CUSTOMER, HIDDEN_BUGS, INVALID_QUANTITIES, QUANTITY, QUANTITY_ERROR, TOTAL, bugReport } from '../../data/04_fullstack/fullstack.data';
import { copiedTexts, fakeClipboard } from '../../utils/clipboard';
import { fakeOrderApi, ORDER_ID } from '../../utils/fake-order-api';

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

/** The page is real, the answers of the API are not: no order is created. See fullstack.local.spec.ts for the real chain. */
test.describe('Full Stack Testing', () => {
  test('the page starts without an order and shows the expected total', { tag: ['@smoke'], annotation: [tc('TC-FST-001')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();

    await expect(fullStackPage.mode('No bug')).toBeChecked();
    await expect(fullStackPage.expectedTotal).toHaveText('$149.00');
    await expect(fullStackPage.createFirst).toHaveCount(2);
    for (const button of await fullStackPage.createFirst.all()) await expect(button).toBeDisabled();
    await expect(fullStackPage.decision).toBeHidden();
  });

  test('the expected total is price × quantity', { tag: ['@functional'], annotation: [tc('TC-FST-002')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();

    await test.step('Two courses', () => fullStackPage.quantity.fill('2'));

    await expect(fullStackPage.expectedTotal).toHaveText('$298.00');

    await test.step('Ten books', async () => {
      await fullStackPage.product.selectOption({ label: BOOK.name });
      await fullStackPage.quantity.fill('10');
    });

    await expect(fullStackPage.expectedTotal).toHaveText('$240.00');
  });

  test('an order needs a customer', { tag: ['@negative'], annotation: [tc('TC-FST-003')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();

    await test.step('Create an order without a customer', () => fullStackPage.createOrder.click());

    await expect(fullStackPage.customerError).toHaveText('Choose a customer.');
    await expect(fullStackPage.customer).toBeFocused();
    await expect(fullStackPage.ui.result).toBeEmpty();
  });

  for (const quantity of INVALID_QUANTITIES) {
    test(`quantity "${quantity}" is not accepted`, { tag: ['@edge'], annotation: [tc('TC-FST-004')] }, async ({ fullStackPage, guard }) => {
      fakeOrderApi(guard);
      await fullStackPage.goto();

      await test.step(`Order with quantity "${quantity}"`, async () => {
        await fullStackPage.customer.selectOption({ label: CUSTOMER.name });
        await fullStackPage.quantity.fill(quantity);
        await fullStackPage.createOrder.click();
      });

      await expect(fullStackPage.quantityError).toHaveText(QUANTITY_ERROR);
      await expect(fullStackPage.ui.result).toBeEmpty();
    });
  }

  test('a correct order passes, and the table comes only after the decision', { tag: ['@functional'], annotation: [tc('TC-FST-005')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();

    await test.step('Create the order and do the steps', async () => {
      await fullStackPage.fillOrder(ORDER);
      await fullStackPage.createOrder.click();
      await fullStackPage.readApiAndDatabase();
    });

    await expect(fullStackPage.orderId).toHaveText(ORDER_ID);
    await expect(fullStackPage.api.result).toContainText('200 OK');
    await expect(fullStackPage.db.result).toContainText('1 row');
    await expect(fullStackPage.decision).toBeVisible();
    await expect(fullStackPage.verdict).toBeEmpty();
    await expect(fullStackPage.comparison).toBeHidden();
    await expect(fullStackPage.totals).toHaveCount(0);

    await test.step('Decide "No bug"', () => fullStackPage.decide('No bug'));

    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.verdict).toContainText('PASS · 6 passed, 0 failed');
    await expect(fullStackPage.cells('Total')).toHaveText([TOTAL, TOTAL, TOTAL, TOTAL, 'PASS']);
  });

  for (const hidden of HIDDEN_BUGS) {
    test(`${hidden.mode} is found in: ${hidden.place}`, { tag: ['@functional'], annotation: [tc('TC-FST-006')] }, async ({ fullStackPage, guard }) => {
      fakeOrderApi(guard, { query: hidden.query, dbTotal: Number(hidden.db), rows: hidden.rows });
      await fullStackPage.goto();

      await test.step(`Create the order with ${hidden.mode} and do the steps`, async () => {
        await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
        await fullStackPage.createOrder.click();
        await fullStackPage.readApiAndDatabase();
      });

      await expect(fullStackPage.ui.value('Total')).toHaveText(hidden.ui);
      await expect(fullStackPage.api.value('Total')).toHaveText(hidden.api);
      await expect(fullStackPage.db.value('Total')).toHaveText(Array<string>(hidden.rows).fill(hidden.db));

      await test.step(`Decide "${hidden.place}"`, () => fullStackPage.decide(hidden.place));

      await expect(fullStackPage.verdict).toContainText('Correct.');
      await expect(fullStackPage.verdict).toContainText(hidden.explanation);
      await expect(fullStackPage.verdict).toContainText('FAIL · 5 passed, 1 failed');
      await expect(fullStackPage.totals).toHaveText([...hidden.boxes]);
      await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);
    });
  }

  test('a wrong decision is explained', { tag: ['@negative'], annotation: [tc('TC-FST-007')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
    await fullStackPage.goto();

    await test.step('Decide "No bug" for an order with Bug 1', async () => {
      await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
      await fullStackPage.createOrder.click();
      await fullStackPage.readApiAndDatabase();
      await fullStackPage.decide('No bug');
    });

    await expect(fullStackPage.verdict).toContainText('Not quite.');
    await expect(fullStackPage.verdict).toContainText('Total: the database has 0.00. Expected: 298.00.');
  });

  test('a late answer for the last order is not shown for the new order', { tag: ['@edge'], annotation: [tc('TC-FST-008')] }, async ({ fullStackPage, page, guard }) => {
    let sendAnswer = () => {};
    const answerAfter = new Promise<void>((resolve) => {
      sendAnswer = resolve;
    });
    fakeOrderApi(guard, { answerAfter });
    await fullStackPage.goto();

    await test.step('Ask for the first order; the answer does not come yet', async () => {
      await fullStackPage.fillOrder(ORDER);
      await fullStackPage.createOrder.click();
      await fullStackPage.sendRequest.click();
    });

    await test.step('Create a new order, then let the old answer arrive', async () => {
      await fullStackPage.createOrder.click();
      await expect(fullStackPage.orderId).toBeVisible();
      const late = page.waitForResponse((response) => response.url().endsWith(`/orders/${ORDER_ID}`));
      sendAnswer();
      await (await late).finished();
    });

    // The query is sent after the late answer, so its result proves that the page had time to show the answer.
    await test.step('Run the query', () => fullStackPage.runQuery.click());

    await expect(fullStackPage.db.result).toContainText('1 row');
    await expect(fullStackPage.api.result).toBeEmpty();
    await expect(fullStackPage.decision).toBeHidden();
  });

  test('the page says when a reset deleted the order', { tag: ['@negative'], annotation: [tc('TC-FST-009')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard, { gone: true });
    await fullStackPage.goto();

    await test.step('Create the order; the API and the database no longer know it', async () => {
      await fullStackPage.fillOrder(ORDER);
      await fullStackPage.createOrder.click();
      await fullStackPage.readApiAndDatabase();
    });

    await expect(fullStackPage.api.error).toHaveText('This order is gone. Someone reset the data. Create a new order.');
    await expect(fullStackPage.db.error).toHaveText('This order is gone. Someone reset the data. Create a new order.');
    await expect(fullStackPage.decision).toBeHidden();
  });

  test('new test data clears the old results', { tag: ['@functional'], annotation: [tc('TC-FST-010')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();
    await fullStackPage.fillOrder(ORDER);
    await fullStackPage.createOrder.click();
    await fullStackPage.readApiAndDatabase();
    await expect(fullStackPage.decision).toBeVisible();

    await test.step('Change the quantity', () => fullStackPage.quantity.fill('3'));

    await expect(fullStackPage.ui.result).toBeEmpty();
    await expect(fullStackPage.api.result).toBeEmpty();
    await expect(fullStackPage.db.result).toBeEmpty();
    await expect(fullStackPage.decision).toBeHidden();
  });

  for (const hidden of HIDDEN_BUGS) {
    test(`the bug report for ${hidden.mode} has the values of the order`, { tag: ['@functional'], annotation: [tc('TC-FST-013')] }, async ({ fullStackPage, guard }) => {
      fakeOrderApi(guard, { query: hidden.query, dbTotal: Number(hidden.db), rows: hidden.rows });
      await fullStackPage.goto();

      await test.step(`Create the order with ${hidden.mode} and do the steps`, async () => {
        await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
        await fullStackPage.createOrder.click();
        await fullStackPage.readApiAndDatabase();
      });

      await expect(fullStackPage.decision).toBeVisible();
      await expect(fullStackPage.report).toBeHidden();

      await test.step(`Decide "${hidden.place}"`, () => fullStackPage.decide(hidden.place));

      await expect(fullStackPage.reportText).toHaveText(bugReport(hidden.mode, ORDER_ID));
    });
  }

  test('a correct order has no bug report', { tag: ['@negative'], annotation: [tc('TC-FST-014')] }, async ({ fullStackPage, guard }) => {
    fakeOrderApi(guard);
    await fullStackPage.goto();

    await test.step('Decide "Database" for a correct order', async () => {
      await fullStackPage.fillOrder(ORDER);
      await fullStackPage.createOrder.click();
      await fullStackPage.readApiAndDatabase();
      await fullStackPage.decide('Database');
    });

    await expect(fullStackPage.verdict).toContainText('Not quite.');
    await expect(fullStackPage.comparison).toBeVisible();
    await expect(fullStackPage.report).toBeHidden();
  });

  test('the bug report is copied, and a new order removes it', { tag: ['@functional'], annotation: [tc('TC-FST-015')] }, async ({ fullStackPage, page, guard }) => {
    fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
    await fakeClipboard(page);
    await fullStackPage.goto();
    await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
    await fullStackPage.createOrder.click();
    await fullStackPage.readApiAndDatabase();
    await fullStackPage.decide('Database');
    await expect(fullStackPage.copyResult).toBeEmpty();

    await test.step('Copy the bug report', () => fullStackPage.copyReport.click());

    await expect(fullStackPage.copyResult).toHaveText('Bug report copied.');
    expect(await copiedTexts(page)).toEqual([bugReport('Bug 1', ORDER_ID)]);

    await test.step('Start a new order', () => fullStackPage.startNewOrder.click());

    await expect(fullStackPage.report).toBeHidden();
    await expect(fullStackPage.customer).toBeFocused();
  });

  test('the page says when the browser does not allow copying', { tag: ['@negative'], annotation: [tc('TC-FST-016')] }, async ({ fullStackPage, page, guard }) => {
    fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
    await fakeClipboard(page, { refuse: true });
    await fullStackPage.goto();
    await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
    await fullStackPage.createOrder.click();
    await fullStackPage.readApiAndDatabase();
    await fullStackPage.decide('Database');

    await test.step('Copy the bug report; the browser refuses', () => fullStackPage.copyReport.click());

    await expect(fullStackPage.copyResult).toHaveText('The browser does not allow copying.');
    await expect(fullStackPage.reportText).toBeVisible();
  });

  test('with "Surprise me" the bug report names the bug that was used', { tag: ['@functional'], annotation: [tc('TC-FST-017')] }, async ({ fullStackPage, page, guard }) => {
    fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
    // The page picks one of four: No bug, Bug 1, Bug 2, Bug 3. 0.3 always gives the second one.
    await page.addInitScript(() => {
      Math.random = () => 0.3;
    });
    await fullStackPage.goto();

    await test.step('Create an order with "Surprise me" and do the steps', async () => {
      await fullStackPage.fillOrder({ ...ORDER, mode: 'Surprise me' });
      await fullStackPage.createOrder.click();
      await fullStackPage.readApiAndDatabase();
      await fullStackPage.decide('Database');
    });

    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.mode('Surprise me')).toBeChecked();
    await expect(fullStackPage.reportText).toHaveText(bugReport('Bug 1', ORDER_ID));
  });
});
