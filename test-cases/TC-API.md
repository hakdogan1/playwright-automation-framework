# Practice API — test cases

Module: `/api-testing/` · Automated in `tests/02_api-testing/`
Source of expected values: the OpenAPI file and the code of the practice API at revision a2a01da.

> **Local API.** Tests that change data, sign in or start a report run only against the API on this computer (`npm run test:api`). The product tests only read, so they also run against the online API.

## TC-API-001 — User can sign in
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The token of a sign-in works.

**Steps**
1. Send `POST /sessions` with the email and password of Mia Schmidt.
2. Read the profile of Mia with the new token.

**Expected result**
- 201 and a token for u-1002.
- The profile opens: 200.

## TC-API-002 — User cannot sign in with a wrong password
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A wrong password gives no token.

**Steps**
1. Send `POST /sessions` with a wrong password.

**Expected result**
- 401 `unauthorized`. No token in the answer.

## TC-API-003 — Admin can add, change and delete a user
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- An admin can add, change and delete a user.

**Steps**
1. Add a user with a new email.
2. Change the last name and read the user again.
3. Delete the user and read the user again.

**Expected result**
- 201, and the new user is an active customer.
- 200, and only the last name is different.
- 204, then 404.

## TC-API-004 — Admin cannot add a user with an email that exists
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Two users cannot have the same email.

**Steps**
1. Add a user with the email of Mia Schmidt.

**Expected result**
- 409 `conflict`.

## TC-API-005 — Customer cannot see the list of users
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Only the team can read all users.

**Steps**
1. Sign in as Mia Schmidt, a customer.
2. Ask for `GET /users`.

**Expected result**
- 403 `forbidden`. No user in the answer.

## TC-API-006 — User can filter the products
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The filter shows only the right products.

**Steps**
1. Ask for `GET /products` with category Books and maximum price 40.

**Expected result**
- 200 and at least one product.
- Every product is a book and costs $40 or less.

## TC-API-007 — User cannot open a product that does not exist
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- An unknown product gives a clear error.

**Steps**
1. Ask for a product with an unknown SKU.

**Expected result**
- 404 `not_found`, "Product was not found".

## TC-API-008 — User can create an order
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- An order has the right price and payment and is saved.

**Steps**
1. Order 2 pieces of DB-02 ($69.00).
2. Read the order again.

**Expected result**
- 201, status created, total 138.
- The payment is 138 with Visa, status authorized.
- The second answer is the same.

## TC-API-009 — User cannot order more than the stock
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The shop cannot sell more than it has.

**Steps**
1. Read the stock of BK-07.
2. Order 10 pieces.

**Expected result**
- 409 `conflict` with the number of available pieces.
- The stock is the same as before.

## TC-API-010 — User can cancel an order
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- After a cancel the money and the stock come back.

**Steps**
1. Read the stock of UI-01 and order 3 pieces.
2. Cancel the order.
3. Read the order again.

**Expected result**
- The stock is 3 lower after the order.
- 200, status cancelled, payment refunded.
- The stock is the same as before the order.

## TC-API-011 — User can download a report
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A report can be downloaded when it is ready.

**Steps**
1. Start a CSV report.
2. Wait until the status is ready.
3. Download the file.

**Expected result**
- 202 with a job number.
- A CSV file with the header and at least one order.

## TC-API-012 — User cannot download a report that is not ready
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A file that is not ready gives a clear error.

**Steps**
1. Start a CSV report.
2. Download the file at once.

**Expected result**
- 409 `conflict`, "The export is not ready yet".
