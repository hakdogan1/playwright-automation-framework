# Full Stack Testing — test cases

Module: `/full-stack-testing/` · Automated in `tests/04_fullstack/`
Source of expected values: QA Practice deployed revision 93c099d (`data/04_fullstack/fullstack.data.ts`).

- `fullstack.spec.ts` (TC-FST-003, 005, 006 and 008) uses the real page and fake API answers. It creates no order, so it also runs against production.
- `fullstack.local.spec.ts` (TC-FST-011 and 012) creates real orders. It runs only on this computer, with the project
  `qa-practice-fullstack-local`; the production guard refuses it online.

## TC-FST-003 — An order needs a customer
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Without a customer no order is created.

**Steps**
1. Click "Create order" without a customer.

**Expected result**
- Message "Choose a customer."; the customer field has the focus; no order.

## TC-FST-005 — A correct order passes, and the table comes only after the decision
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- The page does not give the answer away.

**Steps**
1. Create an order for two courses.
2. Send the request and run the query.
3. Decide "No bug".

**Expected result**
- Before the decision there is no result, no total box and no table. After it: "Correct.", PASS, 6 passed, 0 failed; the total is 298.00 everywhere.

## TC-FST-006 — Every hidden bug is found in the right place
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Bug 1 and Bug 2 are seen in the database, Bug 3 on the screen.

**Steps**
1. Create an order for two courses with Bug 1, Bug 2 or Bug 3.
2. Do step 2 and 3.
3. Choose the place with the wrong value.

**Expected result**
- Bug 1: the database has 0.00. Bug 2: the database has two orders. Bug 3: the screen shows 447.00. Each time: "Correct.", FAIL, 5 passed, 1 failed. Only the box of the wrong place is not "Correct".
- The bug report comes only after the decision and has the number and values of the order.

## TC-FST-008 — A late answer for the last order is not shown for the new order
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Results of two orders are never mixed.

**Steps**
1. Create an order and send the request; the answer is held back.
2. Create a new order.
3. Let the old answer arrive.
4. Run the query.

**Expected result**
- The answer of the API stays empty for the new order; there is no decision form.

## TC-FST-011 — An order is the same in UI, API and DB (real data)
- **Type:** End to end · local only
- **Priority:** P1
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- The order on the screen is the order in the database.

**Steps**
1. Create an order for two courses on the page.
2. Read the order with the API and with SQL from the database, without the page.
3. Do the steps on the page and decide "No bug".

**Expected result**
- Order ID, customer, product, quantity 2, total 298 and status "created" are the same; there is one row; the page says PASS.

## TC-FST-012 — The hidden bugs are really in the data (real data)
- **Type:** End to end · local only
- **Priority:** P1
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- The bug on the page is the bug in the database.

**Steps**
1. Create an order with Bug 1, Bug 2 or Bug 3 on the page.
2. Read the order with the API and with SQL from the database, without the page.
3. Do the steps on the page and choose the place.

**Expected result**
- Bug 1: one row with total 0. Bug 2: two rows with 298. Bug 3: one row with 298 while the screen shows $447.00. The page says "Correct."
