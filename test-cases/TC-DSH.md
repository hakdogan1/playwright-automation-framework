# Demo Shop — test cases of the pages

Module: `/demo-shop/` · Automated in `tests/05_demo-shop/`, one file for each page.
Source of expected values: QA Practice `src/data/demo-shop.ts`, `src/data/shop-orders.ts` and `src/components/demo-shop/` at revision 4787aac.

> **Two files.** These cases check how the shop should work. The 15 bugs of the Bug Hunt mode are in TC-BUG.md.

## TC-DSH-001 — A customer can buy a product
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `checkout.spec.ts`.

**Acceptance criteria**
- A customer can buy a product.

**Steps**
1. Add "Steel mug" to the cart and go to the checkout.
2. Enter the address and click "Place order".

**Expected result**
- "Order confirmed" with the number WF-1013 and the total $16.45.

## TC-DSH-002 — A wrong postcode stops the order
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `checkout.spec.ts`.

**Acceptance criteria**
- A wrong postcode stops the order.

**Steps**
1. Go to the checkout with one product.
2. Enter the postcode "123" and click "Place order".

**Expected result**
- "Enter a postcode with 5 digits." There is no order.

## TC-DSH-003 — The wallet cannot pay an order that is too expensive
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `checkout.spec.ts`.

**Acceptance criteria**
- The wallet cannot pay an order that is too expensive.

**Steps**
1. Go to the checkout with "Two-person tent" ($129.00).
2. Choose "Demo wallet" ($50.00) and click "Place order".

**Expected result**
- "There is not enough money in your wallet."

## TC-DSH-004 — The new order is in the list of orders
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `order-confirmed.spec.ts`.

**Acceptance criteria**
- The new order is in the list of orders.

**Steps**
1. Buy "Steel mug".
2. Click "See all orders".

**Expected result**
- The first order is WF-1013 with "Steel mug".

## TC-DSH-005 — The page without an order says that there is no new order
- **Type:** Edge
- **Priority:** P3
- **Preconditions:** Standard mode; fresh browser context. Automated in `order-confirmed.spec.ts`.

**Acceptance criteria**
- The page without an order says that there is no new order.

**Steps**
1. Open the page without an order.

**Expected result**
- "There is no new order yet."

## TC-DSH-006 — A customer can sign in with email and password
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `sign-in.spec.ts`.

**Acceptance criteria**
- A customer can sign in with email and password.

**Steps**
1. Enter the email and the password of the first demo account.
2. Click "Sign in".

**Expected result**
- The account page opens. "Demo Customer" is at the top.

## TC-DSH-007 — A customer can sign in with a code
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `sign-in.spec.ts`.

**Acceptance criteria**
- A customer can sign in with a code.

**Steps**
1. Enter the email and the password of the second demo account.
2. Enter the code that the page shows and click "Verify".

**Expected result**
- The account page opens.

## TC-DSH-008 — A wrong password gives an error
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `sign-in.spec.ts`.

**Acceptance criteria**
- A wrong password gives an error.

**Steps**
1. Enter an email and a wrong password.
2. Click "Sign in".

**Expected result**
- "The email or the password is wrong." The top still says "Sign in".

## TC-DSH-009 — The page shows 12 orders, 5 on a page
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `orders.spec.ts`.

**Acceptance criteria**
- The page shows 12 orders, 5 on a page.

**Steps**
1. Open the page.

**Expected result**
- "12 orders · Page 1 of 3" and 5 rows.

## TC-DSH-010 — The filter "Cancelled" shows three orders
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `orders.spec.ts`.

**Acceptance criteria**
- The filter "Cancelled" shows three orders.

**Steps**
1. Choose the status "Cancelled".

**Expected result**
- WF-1008, WF-1004 and WF-1002.

## TC-DSH-011 — A search without a result shows a message
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `orders.spec.ts`.

**Acceptance criteria**
- A search without a result shows a message.

**Steps**
1. Search for "Canoe".

**Expected result**
- "No orders found."

## TC-DSH-012 — The orders can be saved as a CSV file
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `orders.spec.ts`.

**Acceptance criteria**
- The orders can be saved as a CSV file.

**Steps**
1. Click "Export to CSV".

**Expected result**
- The file `white-falcon-orders.csv` has the titles and 12 orders.

## TC-DSH-013 — A customer can add money
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `wallet.spec.ts`.

**Acceptance criteria**
- A customer can add money.

**Steps**
1. Enter "25.50" and click "Add money".

**Expected result**
- The balance changes from $50.00 to $75.50. The history has one line.

## TC-DSH-014 — The amount zero gives an error
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `wallet.spec.ts`.

**Acceptance criteria**
- The amount zero gives an error.

**Steps**
1. Enter "0" and click "Add money".

**Expected result**
- "Enter an amount above 0." The balance is $50.00.

## TC-DSH-015 — An amount above the limit gives an error
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `wallet.spec.ts`.

**Acceptance criteria**
- An amount above the limit gives an error.

**Steps**
1. Enter "500.01" and click "Add money".

**Expected result**
- "You can add $500.00 at a time." The balance is $50.00.

## TC-DSH-016 — A saved product is on the wishlist
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `wishlist.spec.ts`.

**Acceptance criteria**
- A saved product is on the wishlist.

**Steps**
1. Click the heart of "Hammock".
2. Open the wishlist.

**Expected result**
- The wishlist has only "Hammock".

## TC-DSH-017 — The wishlist is empty after the last product is removed
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `wishlist.spec.ts`.

**Acceptance criteria**
- The wishlist is empty after the last product is removed.

**Steps**
1. Save "Hammock" and open the wishlist.
2. Click the heart again.

**Expected result**
- "Your wishlist is empty."

## TC-DSH-018 — Two products are next to each other
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Standard mode; fresh browser context. Automated in `compare.spec.ts`.

**Acceptance criteria**
- Two products are next to each other.

**Steps**
1. Click "Compare" on the pages of "Compass" and "Binoculars".
2. Click "Open the comparison".

**Expected result**
- Both products with their prices $64.00 and $18.00.

## TC-DSH-019 — The comparison is empty after the last product is removed
- **Type:** Edge
- **Priority:** P3
- **Preconditions:** Standard mode; fresh browser context. Automated in `compare.spec.ts`.

**Acceptance criteria**
- The comparison is empty after the last product is removed.

**Steps**
1. Compare "Compass".
2. Click "Remove".

**Expected result**
- "Open a product and click Compare. You can compare 3 products."

## TC-DSH-020 — The shipping policy opens and shows the prices
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `shipping-policy.spec.ts`.

**Acceptance criteria**
- The shipping policy opens and shows the prices.

**Steps**
1. Click "Shipping policy" in the footer.

**Expected result**
- The page shows $4.95 for standard and $12.95 for express delivery.

## TC-DSH-021 — The returns page opens and shows the time
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** Standard mode; fresh browser context. Automated in `returns.spec.ts`.

**Acceptance criteria**
- The returns page opens and shows the time.

**Steps**
1. Click "Returns" in the footer.

**Expected result**
- "You can send a product back for 30 days."

## TC-DSH-022 — A bug that the visitor saw can be reported
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Bug Hunt mode; fresh browser context. Automated in `bug-reports.spec.ts`.

**Acceptance criteria**
- A bug that the visitor saw can be reported.

**Steps**
1. In Bug Hunt mode, search for "water bottle".
2. Report "Search" and "Small letters find nothing".

**Expected result**
- "Correct! You found BUG-2".

## TC-DSH-023 — A bug that the visitor did not see cannot be reported
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** Bug Hunt mode; fresh browser context. Automated in `bug-reports.spec.ts`.

**Acceptance criteria**
- A bug that the visitor did not see cannot be reported.

**Steps**
1. Report "Search" and "Small letters find nothing" without a search.

**Expected result**
- "Try it in the shop first. Then report it."

## TC-DSH-024 — Standard mode shows the 15 reports but no form
- **Type:** Edge
- **Priority:** P3
- **Preconditions:** Standard mode; fresh browser context. Automated in `bug-reports.spec.ts`.

**Acceptance criteria**
- Standard mode shows the 15 reports but no form.

**Steps**
1. Open the page in Standard mode.

**Expected result**
- 15 reports and the button "Go to Bug Hunt". There is no form.
