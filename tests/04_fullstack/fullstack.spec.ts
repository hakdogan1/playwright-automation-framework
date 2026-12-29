// https://qapractice.hakdogan.com/full-stack-testing/

import { test, expect, tc } from '../../fixtures';
import { COURSE, CUSTOMER, HIDDEN_BUGS, QUANTITY, TOTAL, bugReport } from '../../data/04_fullstack/fullstack.data';
import { fakeOrderApi, ORDER_ID } from '../../utils/fake-order-api';
import { logVerified } from '../../utils/log';

// The page is real, but the API answers are fake: no order is created. The real chain is in fullstack.local.spec.ts
// fakeOrderApi gives the answers of the API

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

// Positive: a correct order is the same in UI, API and DB
test('a correct order passes, and the table comes only after the decision', { tag: '@smoke', annotation: tc('TC-FST-005') }, async ({ fullStackPage, guard }) => {
  // Open the page
  fakeOrderApi(guard);
  await fullStackPage.goto();

  // Create the order and read it from the API and the database
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();

  // Check the three results. The answer is not shown yet
  await expect(fullStackPage.orderId).toHaveText(ORDER_ID);
  await expect(fullStackPage.api.result).toContainText('200 OK');
  await expect(fullStackPage.db.result).toContainText('1 row');
  await expect(fullStackPage.decision).toBeVisible();
  await expect(fullStackPage.verdict).toBeEmpty();
  await expect(fullStackPage.comparison).toBeHidden();
  await expect(fullStackPage.totals).toHaveCount(0);

  // Decide "No bug"
  await fullStackPage.decide('No bug');

  // Check that the decision is correct and the table shows the totals
  await expect(fullStackPage.verdict).toContainText('Correct.');
  await expect(fullStackPage.verdict).toContainText('PASS · 6 passed, 0 failed');
  await expect(fullStackPage.comparison).toBeVisible();
  await expect(fullStackPage.cells('Total')).toHaveText([TOTAL, TOTAL, TOTAL, TOTAL, 'PASS']);
  await logVerified('decision', fullStackPage.verdict);
});

// Negative: a user cannot create an order without a customer
test('an order needs a customer', { tag: '@negative', annotation: tc('TC-FST-003') }, async ({ fullStackPage, guard }) => {
  // Open the page
  fakeOrderApi(guard);
  await fullStackPage.goto();

  // Create an order without a customer
  await fullStackPage.createOrder.click();

  // Check the error, and that there is no order
  await expect(fullStackPage.customerError).toHaveText('Choose a customer.');
  await expect(fullStackPage.customer).toBeFocused();
  await expect(fullStackPage.ui.result).toBeEmpty();
  await logVerified('error', fullStackPage.customerError);
});

for (const hidden of HIDDEN_BUGS) {
  // Positive: a user can find each hidden bug
  test(`${hidden.mode} is found in: ${hidden.place}`, { tag: '@functional', annotation: tc('TC-FST-006') }, async ({ fullStackPage, guard }) => {
    // Open the page. The fake API has the bug
    fakeOrderApi(guard, { query: hidden.query, dbTotal: Number(hidden.db), rows: hidden.rows });
    await fullStackPage.goto();

    // Create the order and read it from the API and the database
    await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
    await fullStackPage.createOrder.click();
    await fullStackPage.readApiAndDatabase();

    // Check the total in UI, API and DB
    await expect(fullStackPage.ui.value('Total')).toHaveText(hidden.ui);
    await expect(fullStackPage.api.value('Total')).toHaveText(hidden.api);
    await expect(fullStackPage.db.value('Total')).toHaveText(Array<string>(hidden.rows).fill(hidden.db));

    // Check that there is no report before the decision
    await expect(fullStackPage.decision).toBeVisible();
    await expect(fullStackPage.report).toBeHidden();

    // Choose the place of the bug
    await fullStackPage.decide(hidden.place);

    // Check that the decision is correct and the bug is explained
    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.verdict).toContainText(hidden.explanation);
    await expect(fullStackPage.verdict).toContainText('FAIL · 5 passed, 1 failed');
    await expect(fullStackPage.totals).toHaveText([...hidden.boxes]);
    await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);

    // Check the text of the bug report
    await expect(fullStackPage.reportText).toHaveText(bugReport(hidden.mode, ORDER_ID));
    await logVerified('decision', fullStackPage.verdict);
  });
}

// Special: a late answer for the old order is not shown for the new order
test('a late answer for the last order is not shown for the new order', { tag: '@edge', annotation: tc('TC-FST-008') }, async ({ fullStackPage, page, guard }) => {
  // Open the page. The API answer waits until we send it
  let sendAnswer = () => {};
  const answerAfter = new Promise<void>((resolve) => {
    sendAnswer = resolve;
  });
  fakeOrderApi(guard, { answerAfter });
  await fullStackPage.goto();

  // Ask for the first order; the answer does not come yet
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();
  await fullStackPage.sendRequest.click();

  // Create a new order, then let the old answer arrive
  await fullStackPage.createOrder.click();
  await expect(fullStackPage.orderId).toBeVisible();
  const late = page.waitForResponse((response) => response.url().endsWith(`/orders/${ORDER_ID}`));
  sendAnswer();
  await (await late).finished();

  // Run the query. Its result shows that the page had time to show the late answer
  await fullStackPage.runQuery.click();

  // Check that only the query has a result
  await expect(fullStackPage.db.result).toContainText('1 row');
  await expect(fullStackPage.api.result).toBeEmpty();
  await expect(fullStackPage.decision).toBeHidden();
  await logVerified('query result', fullStackPage.db.result);
});
