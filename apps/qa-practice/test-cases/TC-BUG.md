# Demo Shop — seeded defect test cases

Module: `/demo-shop/?mode=bug-hunt` (15 seeded defects; the Standard mode of the shop has none). The account tests (004, 007, 010) set the
shop's own demo session flag, so no credentials are used.
Automated in `apps/qa-practice/tests/demo-shop/`. Each TC has a **reproduction** test (passes while the defect exists)
and an **expected-behaviour** test declared with `test.fail()` (fails while the defect exists). Bug reports: `docs/bug-reports/`.

## TC-BUG-001 — A double click adds the product two times
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-01 (`dup-add-cart`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-01.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open the product “Steel mug”.
3. Double-click “Add to cart”.
4. Look at the quantity in the cart.

**Expected result**
- The quantity is 1.

## TC-BUG-002 — The search finds nothing when the name is written in small letters
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-02 (`search-case-sensitive`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-02.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Enter “water bottle” in the search.
3. Press Enter.

**Expected result**
- The Water bottle is shown.

## TC-BUG-003 — The total of the cart is not rounded to two decimals
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-03 (`cart-total-float-precision`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-03.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Water bottle ($12.34) to the cart.
3. Add the Wool socks ($7.65, size M) to the cart.
4. Open the cart and look at the subtotal.

**Expected result**
- The subtotal is $19.99.

## TC-BUG-004 — The new profile name is not shown at the top of the shop
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P1 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-04 (`profile-name-not-updated`)
- **Preconditions:** Signed in (demo session).

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-04.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.
- Control: “Log out” ends the session.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account”.
3. Enter “Alex Morgan” as the display name.
4. Click “Save”.
5. Look at the name at the top of the shop.

**Expected result**
- The top of the shop shows Alex Morgan.

## TC-BUG-005 — The number of products is wrong after a category change
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-05 (`category-count-stale`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-05.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Click the category “Cooking”.
3. Count the products in the list.
4. Compare them with the number above the list.

**Expected result**
- The page says 4 products.

## TC-BUG-006 — The quantity in the cart can go below 1
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P1 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-06 (`cart-negative-quantity`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-06.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Steel mug to the cart.
3. Open the cart.
4. Click the minus button two times.

**Expected result**
- The quantity never goes below 1, or the product leaves the cart.

## TC-BUG-007 — The profile accepts a name made of spaces
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-07 (`profile-name-whitespace-only`)
- **Preconditions:** Signed in (demo session).

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-07.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.
- Control: an empty name is rejected.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account”.
3. Delete the display name and enter three spaces.
4. Click “Save”.

**Expected result**
- The message is “Enter your name.” and nothing is saved.

## TC-BUG-008 — The shipping policy link does nothing
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-08 (`shipping-policy-dead-link`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-08.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Go to the end of the page.
3. Click “Shipping policy”.

**Expected result**
- The shipping policy opens.

## TC-BUG-009 — An empty promo code is accepted
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-09 (`promo-empty-still-applies`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-09.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.
- Control: an unknown code is rejected.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add a product to the cart and open the cart.
3. Leave the promo code empty.
4. Click “Apply”.

**Expected result**
- The message is “Enter a promo code.”

## TC-BUG-010 — The newsletter is already selected
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-10 (`newsletter-prechecked-dark-pattern`)
- **Preconditions:** Signed in (demo session).

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-10.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open “Account” for the first time.
3. Look at the checkbox “Send me news and offers”.

**Expected result**
- The checkbox is empty until the customer selects it.

## TC-BUG-011 — Compare does not compare products
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-11 (`compare-button-noop`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-11.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Open the product “Hiking backpack”.
3. Click “Compare”.

**Expected result**
- The product is added to a comparison.

## TC-BUG-012 — The wishlist does not save the product
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-12 (`wishlist-button-noop`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-12.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Click the heart on the Hammock.
3. Look at the heart again.

**Expected result**
- The heart is filled and the product is saved.

## TC-BUG-013 — Sort does not change the order of the products
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-13 (`sort-dropdown-ignored`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-13.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.
- Control: Standard mode sorts by price; the names, prices and categories of all 24 products are as defined.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Choose “Price: high to low” in the sort list.
3. Compare the order of the products with their prices.

**Expected result**
- The products go from the highest price to the lowest; the Mountain bike ($649.00) is first.

## TC-BUG-014 — The number on the Cart button is wrong after a quantity change
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P2 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-14 (`cart-count-not-updated`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-14.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Add the Steel mug to the cart.
3. Open the cart.
4. Click the plus button.
5. Look at the Cart button at the top.

**Expected result**
- The Cart button shows 2.

## TC-BUG-015 — The chat looks online, but nobody is there
- **Type:** Defect reproduction + expected behaviour
- **Priority:** P3 (test priority; bug priority is a human decision)
- **Bug:** BUG-BP-15 (`chat-widget-shows-online-offline`)
- **Preconditions:** Bug Hunt mode; the cart is empty.

**Acceptance criteria**
- The reproduction test observes exactly the defective behaviour described in BUG-BP-15.
- The expected-behaviour test asserts the correct behaviour and is marked `test.fail()` until the defect is fixed.

**Steps**
1. Open `/demo-shop/?mode=bug-hunt`.
2. Look at the dot on “Live chat”.
3. Click “Live chat”.

**Expected result**
- The dot is grey when nobody is there.
