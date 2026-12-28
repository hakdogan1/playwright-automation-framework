# Full Stack Test — test cases

Module: `/fullstack/` · Automated in `apps/qa-practice/tests/fullstack/`
Source of expected values: QA Practice deployed revision b6420cf (`apps/qa-practice/data/fullstack.data.ts`).

- `fullstack.spec.ts` (TC-FST-001 to 010) uses the real page and fake API answers. It creates no order, so it also runs against production.
- `fullstack.local.spec.ts` (TC-FST-011 and 012) creates real orders. It runs only on this computer, with the project
  `qa-practice-fullstack-local`; the production guard refuses it online.

## TC-FST-001 — The page starts without an order and shows the expected total
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Nothing can be checked before an order exists.

**Steps**
1. Open the page.

**Expected result**
- "No bug" is chosen; expected total $149.00; the buttons of step 2 and 3 say "Create an order first" and are disabled; there is no decision form.

## TC-FST-002 — The expected total is price × quantity
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- The expected total is known before the order is created.

**Steps**
1. Enter quantity 2 for the Playwright Course ($149.00).
2. Choose "Agile Testing Stories" ($24.00) and enter quantity 10.

**Expected result**
- The expected total is $298.00, then $240.00.

## TC-FST-003 — An order needs a customer
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Without a customer no order is created.

**Steps**
1. Click "Create order" without a customer.

**Expected result**
- Message "Choose a customer."; the customer field has the focus; no order.

## TC-FST-004 — The quantity must be a whole number from 1 to 10
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Values outside the limits are refused.

**Steps**
1. Choose a customer.
2. Enter an empty value, 0, 11 or 1.5.
3. Click "Create order".

**Expected result**
- Message "Enter a whole number from 1 to 10."; no order.

## TC-FST-005 — A correct order passes, and the table comes only after the decision
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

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
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Bug 1 and Bug 2 are seen in the database, Bug 3 on the screen.

**Steps**
1. Create an order for two courses with Bug 1, Bug 2 or Bug 3.
2. Do step 2 and 3.
3. Choose the place with the wrong value.

**Expected result**
- Bug 1: the database has 0.00. Bug 2: the database has two orders. Bug 3: the screen shows 447.00. Each time: "Correct.", FAIL, 5 passed, 1 failed. Only the box of the wrong place is not "Correct".

## TC-FST-007 — A wrong decision is explained
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- The learner sees what was wrong.

**Steps**
1. Create an order with Bug 1 and do the steps.
2. Decide "No bug".

**Expected result**
- "Not quite." and "Total: the database has 0.00. Expected: 298.00."

## TC-FST-008 — A late answer for the last order is not shown for the new order
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Results of two orders are never mixed.

**Steps**
1. Create an order and send the request; the answer is held back.
2. Create a new order.
3. Let the old answer arrive.
4. Run the query.

**Expected result**
- The answer of the API stays empty for the new order; there is no decision form.

## TC-FST-009 — The page says when a reset deleted the order
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- A lost order is not shown as a bug.

**Steps**
1. Create an order.
2. The API answers 404 for this order.
3. Send the request and run the query.

**Expected result**
- Both steps say "This order is gone. Someone reset the data. Create a new order."; there is no decision form.

## TC-FST-010 — New test data clears the old results
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/fullstack/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Old results never stand next to new test data.

**Steps**
1. Create an order and do the steps.
2. Change the quantity.

**Expected result**
- All three results and the decision form are gone.

## TC-FST-011 — An order is the same in UI, API and DB (real data)
- **Type:** End to end · local only
- **Priority:** P1
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- The order on the screen is the order in the database.

**Steps**
1. Create an order for two courses on the page.
2. Read the order with the API and its rows from the database, without the page.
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
2. Read the order with the API and its rows from the database, without the page.
3. Do the steps on the page and choose the place.

**Expected result**
- Bug 1: one row with total 0. Bug 2: two rows with 298. Bug 3: one row with 298 while the screen shows $447.00. The page says "Correct."
