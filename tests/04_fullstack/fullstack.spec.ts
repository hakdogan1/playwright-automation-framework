// https://qapractice.hakdogan.com/full-stack-testing/

import { test, expect, tc } from '../../fixtures';
import { BOOK, COURSE, CUSTOMER, HIDDEN_BUGS, INVALID_QUANTITIES, QUANTITY, QUANTITY_ERROR, TOTAL, bugReport } from '../../data/04_fullstack/fullstack.data';
import { copiedTexts, fakeClipboard } from '../../utils/clipboard';
import { fakeOrderApi, ORDER_ID } from '../../utils/fake-order-api';
import { logVerified } from '../../utils/log';

// The page is real, but the API answers are fake: no order is created. The real chain is in fullstack.local.spec.ts
// fakeOrderApi gives the answers of the API

const ORDER = { customer: CUSTOMER.name, product: COURSE.name, quantity: QUANTITY } as const;

// Positive: the page starts empty and shows the expected total
test('the page starts without an order and shows the expected total', { tag: '@smoke', annotation: tc('TC-FST-001') }, async ({ fullStackPage, guard }) => {
  // Open the page
  fakeOrderApi(guard);
  await fullStackPage.goto();

  // Check the start of the page
  await expect(fullStackPage.mode('No bug')).toBeChecked();
  await expect(fullStackPage.expectedTotal).toHaveText('$149.00');
  await expect(fullStackPage.createFirst).toHaveCount(2);
  for (const button of await fullStackPage.createFirst.all()) await expect(button).toBeDisabled();
  await expect(fullStackPage.decision).toBeHidden();
  await logVerified('expected total', fullStackPage.expectedTotal);
});

// Positive: the page calculates price × quantity
test('the expected total is price × quantity', { tag: '@functional', annotation: tc('TC-FST-002') }, async ({ fullStackPage, guard }) => {
  // Open the page
  fakeOrderApi(guard);
  await fullStackPage.goto();

  // Choose two courses
  await fullStackPage.quantity.fill('2');

  // Check the total
  await expect(fullStackPage.expectedTotal).toHaveText('$298.00');

  // Choose ten books
  await fullStackPage.product.selectOption({ label: BOOK.name });
  await fullStackPage.quantity.fill('10');

  // Check the new total
  await expect(fullStackPage.expectedTotal).toHaveText('$240.00');
  await logVerified('expected total', fullStackPage.expectedTotal);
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

for (const quantity of INVALID_QUANTITIES) {
  // Edge case: a quantity that is not allowed gives an error
  test(`quantity "${quantity}" is not accepted`, { tag: '@edge', annotation: tc('TC-FST-004') }, async ({ fullStackPage, guard }) => {
    // Open the page
    fakeOrderApi(guard);
    await fullStackPage.goto();

    // Create an order with this quantity
    await fullStackPage.customer.selectOption({ label: CUSTOMER.name });
    await fullStackPage.quantity.fill(quantity);
    await fullStackPage.createOrder.click();

    // Check the error, and that there is no order
    await expect(fullStackPage.quantityError).toHaveText(QUANTITY_ERROR);
    await expect(fullStackPage.ui.result).toBeEmpty();
    await logVerified('error', fullStackPage.quantityError);
  });
}

// Positive: a correct order is the same in UI, API and DB
test('a correct order passes, and the table comes only after the decision', { tag: '@functional', annotation: tc('TC-FST-005') }, async ({ fullStackPage, guard }) => {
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
  await expect(fullStackPage.cells('Total')).toHaveText([TOTAL, TOTAL, TOTAL, TOTAL, 'PASS']);
  await logVerified('decision', fullStackPage.verdict);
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

    // Choose the place of the bug
    await fullStackPage.decide(hidden.place);

    // Check that the decision is correct and the bug is explained
    await expect(fullStackPage.verdict).toContainText('Correct.');
    await expect(fullStackPage.verdict).toContainText(hidden.explanation);
    await expect(fullStackPage.verdict).toContainText('FAIL · 5 passed, 1 failed');
    await expect(fullStackPage.totals).toHaveText([...hidden.boxes]);
    await expect(fullStackPage.cells(hidden.check)).toHaveText([...hidden.cells]);
    await logVerified('decision', fullStackPage.verdict);
  });
}

// Negative: a wrong decision is explained
test('a wrong decision is explained', { tag: '@negative', annotation: tc('TC-FST-007') }, async ({ fullStackPage, guard }) => {
  // Open the page. The fake API has Bug 1
  fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
  await fullStackPage.goto();

  // Decide "No bug" for an order with Bug 1
  await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('No bug');

  // Check the explanation
  await expect(fullStackPage.verdict).toContainText('Not quite.');
  await expect(fullStackPage.verdict).toContainText('Total: the database has 0.00. Expected: 298.00.');
  await logVerified('decision', fullStackPage.verdict);
});

// Edge case: a late answer for the old order is not shown for the new order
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

// Negative: the page says that the order is gone after a reset
test('the page says when a reset deleted the order', { tag: '@negative', annotation: tc('TC-FST-009') }, async ({ fullStackPage, guard }) => {
  // Open the page. The fake API does not know the order
  fakeOrderApi(guard, { gone: true });
  await fullStackPage.goto();

  // Create the order and try to read it
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();

  // Check the errors in API and DB
  await expect(fullStackPage.api.error).toHaveText('This order is gone. Someone reset the data. Create a new order.');
  await expect(fullStackPage.db.error).toHaveText('This order is gone. Someone reset the data. Create a new order.');
  await expect(fullStackPage.decision).toBeHidden();
  await logVerified('error', fullStackPage.api.error);
});

// Positive: a new quantity clears the old results
test('new test data clears the old results', { tag: '@functional', annotation: tc('TC-FST-010') }, async ({ fullStackPage, guard }) => {
  // Open the page and finish an order
  fakeOrderApi(guard);
  await fullStackPage.goto();
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await expect(fullStackPage.decision).toBeVisible();

  // Change the quantity
  await fullStackPage.quantity.fill('3');

  // Check that the old results are gone
  await expect(fullStackPage.ui.result).toBeEmpty();
  await expect(fullStackPage.api.result).toBeEmpty();
  await expect(fullStackPage.db.result).toBeEmpty();
  await expect(fullStackPage.decision).toBeHidden();
  await logVerified('quantity', fullStackPage.quantity);
});

for (const hidden of HIDDEN_BUGS) {
  // Positive: the bug report has the values of the order
  test(`the bug report for ${hidden.mode} has the values of the order`, { tag: '@functional', annotation: tc('TC-FST-013') }, async ({ fullStackPage, guard }) => {
    // Open the page. The fake API has the bug
    fakeOrderApi(guard, { query: hidden.query, dbTotal: Number(hidden.db), rows: hidden.rows });
    await fullStackPage.goto();

    // Create the order and read it from the API and the database
    await fullStackPage.fillOrder({ ...ORDER, mode: hidden.mode });
    await fullStackPage.createOrder.click();
    await fullStackPage.readApiAndDatabase();

    // Check that there is no report before the decision
    await expect(fullStackPage.decision).toBeVisible();
    await expect(fullStackPage.report).toBeHidden();

    // Choose the place of the bug
    await fullStackPage.decide(hidden.place);

    // Check the text of the report
    await expect(fullStackPage.reportText).toHaveText(bugReport(hidden.mode, ORDER_ID));
    await logVerified('bug report', fullStackPage.reportText);
  });
}

// Negative: a correct order has no bug report
test('a correct order has no bug report', { tag: '@negative', annotation: tc('TC-FST-014') }, async ({ fullStackPage, guard }) => {
  // Open the page
  fakeOrderApi(guard);
  await fullStackPage.goto();

  // Decide "Database" for a correct order
  await fullStackPage.fillOrder(ORDER);
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('Database');

  // Check that there is a table, but no report
  await expect(fullStackPage.verdict).toContainText('Not quite.');
  await expect(fullStackPage.comparison).toBeVisible();
  await expect(fullStackPage.report).toBeHidden();
  await logVerified('decision', fullStackPage.verdict);
});

// Positive: a user can copy the bug report, and a new order removes it
test('the bug report is copied, and a new order removes it', { tag: '@functional', annotation: tc('TC-FST-015') }, async ({ fullStackPage, page, guard }) => {
  // Open the page and find Bug 1
  fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
  await fakeClipboard(page);
  await fullStackPage.goto();
  await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('Database');
  await expect(fullStackPage.copyResult).toBeEmpty();

  // Copy the bug report
  await fullStackPage.copyReport.click();

  // Check the message and the copied text
  await expect(fullStackPage.copyResult).toHaveText('Bug report copied.');
  expect(await copiedTexts(page)).toEqual([bugReport('Bug 1', ORDER_ID)]);

  // Start a new order
  await fullStackPage.startNewOrder.click();

  // Check that the report is gone
  await expect(fullStackPage.report).toBeHidden();
  await expect(fullStackPage.customer).toBeFocused();
  await logVerified('customer after a new order', fullStackPage.customer);
});

// Negative: the page says when the browser does not allow copying
test('the page says when the browser does not allow copying', { tag: '@negative', annotation: tc('TC-FST-016') }, async ({ fullStackPage, page, guard }) => {
  // Open the page and find Bug 1. The browser refuses to copy
  fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
  await fakeClipboard(page, { refuse: true });
  await fullStackPage.goto();
  await fullStackPage.fillOrder({ ...ORDER, mode: 'Bug 1' });
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('Database');

  // Copy the bug report; the browser refuses
  await fullStackPage.copyReport.click();

  // Check the message. The report stays on the page
  await expect(fullStackPage.copyResult).toHaveText('The browser does not allow copying.');
  await expect(fullStackPage.reportText).toBeVisible();
  await logVerified('message', fullStackPage.copyResult);
});

// Positive: with "Surprise me" the report names the bug that was used
test('with "Surprise me" the bug report names the bug that was used', { tag: '@functional', annotation: tc('TC-FST-017') }, async ({ fullStackPage, page, guard }) => {
  // The fake API has Bug 1
  fakeOrderApi(guard, { query: '?practiceBug=total-zero', dbTotal: 0 });
  // The page picks one of four modes. 0.3 always gives Bug 1
  await page.addInitScript(() => {
    Math.random = () => 0.3;
  });
  await fullStackPage.goto();

  // Create an order with "Surprise me" and do the steps
  await fullStackPage.fillOrder({ ...ORDER, mode: 'Surprise me' });
  await fullStackPage.createOrder.click();
  await fullStackPage.readApiAndDatabase();
  await fullStackPage.decide('Database');

  // Check the decision and the report
  await expect(fullStackPage.verdict).toContainText('Correct.');
  await expect(fullStackPage.mode('Surprise me')).toBeChecked();
  await expect(fullStackPage.reportText).toHaveText(bugReport('Bug 1', ORDER_ID));
  await logVerified('bug report', fullStackPage.reportText);
});
