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

## TC-API-013 — User can sign out
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- After a sign-out the token does not work any more.

**Steps**
1. Sign in as Mia Schmidt and open the profile.
2. Send `DELETE /sessions/current`.
3. Open the profile again with the same token.

**Expected result**
- The profile opens before the sign-out: 200.
- The sign-out answers 204.
- The profile does not open any more: 401 `unauthorized`.

## TC-API-014 — User cannot see orders without a token
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Orders are private.

**Steps**
1. Send `GET /orders` without a token.

**Expected result**
- 401 `unauthorized` and no list.

## TC-API-015 — Admin can change the role of a user
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Only the role changes, and the answer says who changed it.

**Steps**
1. Add a customer.
2. Send `PUT /users/{id}` with the role qa.
3. Read the user again.
4. Delete the user.

**Expected result**
- 200 with the new role and the email of the admin.
- The saved role is qa. The name and the email are the same.
- 204.

## TC-API-016 — Admin cannot delete a user with orders
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A customer with orders stays in the shop.

**Steps**
1. Delete u-1014, a customer with orders.
2. Read the user again.

**Expected result**
- 409 `conflict`, "This user has orders or reviews and cannot be deleted".
- The user is still there: 200.

## TC-API-017 — User can open the second page of products
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The pages together show every product once.

**Steps**
1. Ask for all products of Stationery.
2. Ask for page 1 and page 2 with 5 products on a page.

**Expected result**
- Page 1 has the first 5 products, page 2 has the others, in the same order.
- The answer has the page 2, the limit 5 and the total number of products.

## TC-API-018 — User cannot ask for more than 100 products
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- One page has at most 100 products.

**Steps**
1. Send `GET /products?limit=101`.

**Expected result**
- 400 `bad_request`. The error names the field `limit`.
- No list.

## TC-API-019 — Categories show the right number of products
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The number at a category is the number of its products.

**Steps**
1. Read the categories.
2. Ask for the products of Books.

**Expected result**
- `productCount` of Books is the total of the product list.

## TC-API-020 — Customer sees only their own orders
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A customer gets all own orders and no order of other people.

**Steps**
1. Sign in as Mia Schmidt and ask for the orders.
2. Ask for the orders of Mia as the admin.

**Expected result**
- 200. Every order belongs to u-1002.
- The admin sees the same orders.

## TC-API-021 — Customer cannot open the order of another user
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The API does not say that the order exists.

**Steps**
1. Sign in as Mia Schmidt and open ord-7001.
2. Open the same order as the admin.

**Expected result**
- 404, "Order was not found".
- The admin can open it: 200.

## TC-API-022 — Admin can deliver an order
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- An order goes from created to paid, shipped and delivered.

**Steps**
1. Order 1 piece of DK-05.
2. Change the status to paid, shipped and delivered.
3. Read the order again.

**Expected result**
- Each step answers 200 with the new status.
- The order is delivered and the payment is captured.

## TC-API-023 — An order cannot skip a step
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- An order that is not paid cannot be shipped.

**Steps**
1. Order 1 piece of ST-07.
2. Change the status to shipped.
3. Read the order again.

**Expected result**
- 409 `conflict`, "An order cannot go from created to shipped".
- The order is still created and the payment authorized.

## TC-API-024 — Admin can add, change and delete a product
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- The whole life of a product works.

**Steps**
1. Add a product to Gift Cards.
2. Change the price from 19.90 to 24.50.
3. Read the product again.
4. Delete the product.

**Expected result**
- 201 with the values of the product.
- 200. Only the price is different.
- 204. After that the product is not found: 404.

## TC-API-025 — QA cannot add a product
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Only an admin may change the shop.

**Steps**
1. Add a product with the token of a tester.
2. Ask for the product.

**Expected result**
- 403 `forbidden`.
- The product was not saved: 404.

## TC-API-026 — Customer can add and delete an address
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A customer can change the own addresses.

**Steps**
1. Sign in as Mia Schmidt and add an address.
2. Read the addresses.
3. Delete the address and read the addresses again.

**Expected result**
- 201 with the values of the address. It is in the list.
- 204. It is not in the list any more.

## TC-API-027 — Customer cannot add an address for another user
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A customer may change only the own data.

**Steps**
1. Read the addresses of u-1003 as the admin.
2. Sign in as Mia Schmidt and add an address for u-1003.
3. Read the addresses of u-1003 again.

**Expected result**
- 403 `forbidden`.
- The addresses of u-1003 are the same.

## TC-API-028 — Customer can review a delivered product
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- A customer can review a product after the delivery.

**Steps**
1. Add a new customer, sign in and order ST-05.
2. Deliver the order as the admin.
3. Write a review with 5 stars as the customer.
4. Read the reviews of the product.

**Expected result**
- 201 with the values of the review.
- The review is in the list with the first name of the customer.
- The average rating is right.

## TC-API-029 — Customer cannot review a product without an order
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Only buyers can write a review.

**Steps**
1. Add a new customer and sign in.
2. Write a review for ST-05.
3. Delete the customer.

**Expected result**
- 403 `forbidden`, "Only a delivered product can be reviewed".
- 204: no review was saved, so the customer can be deleted.

## TC-API-030 — Admin can see who added a user
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Every change leaves a line in the change log.

**Steps**
1. Add a user as the admin.
2. Read the change log for `user.created`.
3. Delete the user.

**Expected result**
- 200. One line has the email and the number of the new user, and the email of the admin.
- 204.

## TC-API-031 — QA cannot see the change log
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** The API is running with its default data.

**Acceptance criteria**
- Only an admin may read the change log.

**Steps**
1. Send `GET /audit-log` with the token of a tester.

**Expected result**
- 403 `forbidden` and no list.
