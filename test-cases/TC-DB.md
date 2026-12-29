# Database — test cases

Module: `/db-testing/` · Automated in `tests/03_db-testing/`
Source of expected values: `db/schema.sql`, `db/seed.sql` and `db/grants.sql` of the practice API at revision a2a01da.

> **Local database only.** The tests run with `npm run test:db` against PostgreSQL on this computer. They never open the online database. Changes made with the writer are always taken back.

## TC-DB-001 — An order is saved with its product and payment
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- One order makes the right rows in `orders`, `order_items` and `payments`.

**Steps**
1. Create an order with 2 pieces of QA-COURSE-02 ($109.00) in the API.
2. Read the order from the three tables with one JOIN.

**Expected result**
- Exactly one row: status created, total 218.00, quantity 2, price 109.00.
- The payment is 218.00 with visa, status authorized.

## TC-DB-002 — An order lowers the stock and a cancel brings it back
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- The stock follows the order.

**Steps**
1. Read the stock of QA-COURSE-03.
2. Order 4 pieces in the API and read the stock.
3. Cancel the order and read the stock.

**Expected result**
- The stock is 4 lower after the order.
- The stock is the same as before after the cancel.

## TC-DB-003 — A refused order leaves nothing in the database
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- No half order is saved.

**Steps**
1. Read the orders of user 1010 and the stock of DB-03.
2. Order 1 piece of DB-03 and 10 pieces of BK-07, which has only 3.

**Expected result**
- The API answers 409.
- The orders of the user and the stock of DB-03 are the same.

## TC-DB-004 — The same email cannot be saved twice
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- The database allows an email only once.

**Steps**
1. Save a user with the email of Mia Schmidt.

**Expected result**
- Error 23505, rule `users_email_key`.

## TC-DB-005 — An order without a customer cannot be saved
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- Every order belongs to a user.

**Steps**
1. Save an order for user 999999, who does not exist.

**Expected result**
- Error 23503, rule `orders_user_id_fkey`.

## TC-DB-006 — The addresses are deleted with the user
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- No address stays without its user.

**Steps**
1. Save a user with one address.
2. Delete the user.

**Expected result**
- The address is there first, and gone after the delete.

## TC-DB-007 — Every order total is the sum of its products
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- The total of an order is right.

**Steps**
1. For the 200 default orders, add up quantity x price of the products.
2. Compare the sum with the total of the order.

**Expected result**
- 200 orders, and no order with a different total.

## TC-DB-008 — The read-only user cannot change data
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** The API and the database are running with the default data.

**Acceptance criteria**
- The read-only user can only read.

**Steps**
1. Send an `UPDATE` as the read-only user.

**Expected result**
- Error 42501: no permission.
