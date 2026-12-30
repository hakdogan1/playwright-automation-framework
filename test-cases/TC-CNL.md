# Cancel Order — test cases

Module: `/full-stack-testing/cancel-order/` · Automated in `tests/04_fullstack/cancel-order.spec.ts` and `cancel-order.local.spec.ts`
Source of expected values: QA Practice `cancel-order.ts` and `cancel-order-test.tsx` at revision 47fdfbd.

> **Fake answers.** The online database is shared, so the tests answer the calls of the page themselves (`fakeCancelApi`). No order is created. Only TC-CNL-004 cancels a real order, on this computer.

## TC-CNL-001 — User can cancel an order
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** The page is open; the API answers are fake.

**Acceptance criteria**
- After a cancel the money and the stock come back.

**Steps**
1. Create an order for two courses. Click "Cancel order".
2. Send the request and run the query.
3. Decide "No bug".

**Expected result**
- "Order cancelled" with the refund $298.00. API and DB: cancelled and refunded. The stock is 120 again. "Correct.", PASS, 5 passed, 0 failed.

## TC-CNL-002 — User cannot cancel without an order
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The page is open; no order was created.

**Acceptance criteria**
- Without an order there is nothing to cancel.

**Steps**
1. Look at step 1 of the page.

**Expected result**
- The button is off and says "Create an order first". There is no button "Cancel order" and no result.

## TC-CNL-003 — User can find each hidden bug
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The page is open; the API answers are fake and have the bug.

**Acceptance criteria**
- The page says "Order cancelled" each time, but the wrong value can be found.

**Steps**
1. Create an order for two courses with Bug 1, Bug 2 or Bug 3. Click "Cancel order".
2. Send the request and run the query.
3. Choose the place with the wrong value. Bug 2 has two right answers: API and Database.

**Expected result**
- Bug 1: the stock in the database is 118, not 120. Bug 2: the payment is still authorized in the API and the database. Bug 3: the API shows the status created.
- Each time: "Correct.", FAIL, 4 passed, 1 failed, and a bug report with the right title.

## TC-CNL-004 — A cancelled order is the same in UI, API and DB (real data)
- **Type:** End to end · local only
- **Priority:** P1
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- A cancel on the page is really saved.

**Steps**
1. Create an order for two courses on the page and cancel it.
2. Read the order with the API and with SQL from the database, without the page.
3. Do the steps on the page and decide "No bug".

**Expected result**
- The status is cancelled and $298.00 is refunded in all three places. Two courses came back to the stock. The page says PASS.
