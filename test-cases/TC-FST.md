# Full Stack Testing — test cases

Module: `/full-stack-testing/` · Automated in `tests/04_fullstack/`
Source of expected values: QA Practice deployed revision 93c099d (`data/04_fullstack/fullstack.data.ts`).

- `fullstack.spec.ts` (TC-FST-001 to 010 and 013 to 017) uses the real page and fake API answers. It creates no order, so it also runs against production.
- `fullstack.local.spec.ts` (TC-FST-011, 012 and 018) creates real orders. It runs only on this computer, with the project
  `qa-practice-fullstack-local`; the production guard refuses it online.

## TC-FST-001 — The page starts without an order and shows the expected total
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Nothing can be checked before an order exists.

**Steps**
1. Open the page.

**Expected result**
- "No bug" is chosen; expected total $149.00; the buttons of step 2 and 3 say "Create an order first" and are disabled; there is no decision form.

## TC-FST-002 — The expected total is price × quantity
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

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
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- Without a customer no order is created.

**Steps**
1. Click "Create order" without a customer.

**Expected result**
- Message "Choose a customer."; the customer field has the focus; no order.

## TC-FST-004 — The quantity must be a whole number from 1 to 10
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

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

## TC-FST-007 — A wrong decision is explained
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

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

## TC-FST-009 — The page says when a reset deleted the order
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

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
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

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

## TC-FST-013 — The bug report has the values of the order
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- The report describes this order, and it does not give the answer away before the decision.

**Steps**
1. Create an order for two courses with Bug 1, Bug 2 or Bug 3.
2. Do step 2 and 3.
3. Choose the place with the wrong value.

**Expected result**
- Before the decision there is no report. After it, the whole text is right: title, severity, page, order ID, four steps with the chosen bug, expected result and actual result.

## TC-FST-014 — A correct order has no bug report
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake.

**Acceptance criteria**
- A report is only there for a real bug.

**Steps**
1. Create a correct order and do the steps.
2. Decide "Database".

**Expected result**
- "Not quite." and the table are there; there is no bug report.

## TC-FST-015 — The bug report is copied, and a new order removes it
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake; the clipboard is fake, because parallel tests share the real one.

**Acceptance criteria**
- The copied text is the text on the page.

**Steps**
1. Create an order with Bug 1, do the steps and decide "Database".
2. Click "Copy bug report".
3. Click "Start a new order".

**Expected result**
- Message "Bug report copied."; the whole report is copied once. After step 3 the report is gone and the customer field has the focus.

## TC-FST-016 — The page says when the browser does not allow copying
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake; the fake clipboard refuses.

**Acceptance criteria**
- The user is not told that the text was copied when it was not.

**Steps**
1. Create an order with Bug 1, do the steps and decide "Database".
2. Click "Copy bug report".

**Expected result**
- Message "The browser does not allow copying."; the report stays on the page.

## TC-FST-017 — With "Surprise me" the bug report names the bug that was used
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/full-stack-testing/` is open; fresh browser context; the API answers are fake; the random choice is fixed to Bug 1.

**Acceptance criteria**
- Another tester can repeat the bug with the steps of the report.

**Steps**
1. Create an order with "Surprise me" and do the steps.
2. Decide "Database".

**Expected result**
- "Correct."; step 2 of the report says "Bug 1", not "Surprise me".

## TC-FST-018 — The bug report has the number and the values of a real order (real data)
- **Type:** End to end · local only
- **Priority:** P2
- **Preconditions:** The site, the practice API and PostgreSQL run on this computer.

**Acceptance criteria**
- The report describes the order that is really in the database.

**Steps**
1. Create an order for two courses with Bug 1 on the page.
2. Do the steps and decide "Database".

**Expected result**
- The report has the real order ID and says UI $298.00, API $298.00, DB $0.00.
