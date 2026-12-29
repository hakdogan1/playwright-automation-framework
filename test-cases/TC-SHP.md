# E-commerce E2E Lab — test cases

Module: `/ui-testing/shop/` · Automated in `tests/01_ui-testing/08-shop/01-shop.spec.ts`
Source of expected values: QA Practice `shop-practice.ts` (TC-SHOP-001 to 005) and `ecommerce-lab.tsx` at revision 9b88622.

## TC-SHP-001 — A user can search for a product and buy it
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/shop/` is open; fresh browser context.

**Acceptance criteria**
- A complete order works.

**Steps**
1. Search for "Keyboard" and add it to the cart.
2. Open the cart, enter an email and click "Place order".

**Expected result**
- "Order confirmed: 1 item, $49.99". The cart shows 0.

## TC-SHP-002 — The cart shows the total of more than one product
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/shop/` is open; fresh browser context.

**Acceptance criteria**
- The total is the sum of price × quantity.

**Steps**
1. Add Keyboard twice and Headset once.
2. Open the cart.

**Expected result**
- Quantity 2 and 1. "Total: $179.97".

## TC-SHP-003 — A search in the wrong category finds nothing
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** `/ui-testing/shop/` is open; fresh browser context.

**Acceptance criteria**
- Search and category work together.

**Steps**
1. Choose "Displays".
2. Search for "Keyboard".

**Expected result**
- "No products match the current filters." and no product.

## TC-SHP-004 — An order with a wrong email is not placed
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/shop/` is open; fresh browser context.

**Acceptance criteria**
- A wrong email stops the order.

**Steps**
1. Add Webcam and open the cart.
2. Enter `qa@` and click "Place order".

**Expected result**
- "Enter a valid email address before placing the order." The cart stays open. No confirmation.

## TC-SHP-005 — An empty cart cannot be ordered
- **Type:** Edge
- **Priority:** P2
- **Preconditions:** `/ui-testing/shop/` is open; fresh browser context.

**Acceptance criteria**
- An empty cart has no order.

**Steps**
1. Add Headset and open the cart.
2. Click "−" next to Headset.

**Expected result**
- "Your cart is empty." and "Place order" is disabled.
