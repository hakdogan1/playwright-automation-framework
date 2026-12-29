// https://qapractice.hakdogan.com/demo-shop/wishlist/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: a customer can save a product
test('a saved product is on the wishlist', { tag: '@functional', annotation: tc('TC-DSH-016') }, async ({ catalogPage, wishlistPage }) => {
  // Open the shop and click the heart of the hammock
  await catalogPage.goto({ mode: 'standard' });
  await catalogPage.wishlistButton('Hammock').click();

  // Open the wishlist and check the product
  await wishlistPage.goto({ mode: 'standard' });
  await expect(wishlistPage.names).toHaveText(['Hammock']);
  await logVerified('saved product', wishlistPage.names);
});

// Edge case: a customer removes the only product
test('the wishlist is empty after the last product is removed', { tag: '@edge', annotation: tc('TC-DSH-017') }, async ({ catalogPage, wishlistPage }) => {
  // Save the hammock and open the wishlist
  await catalogPage.goto({ mode: 'standard' });
  await catalogPage.wishlistButton('Hammock').click();
  await wishlistPage.goto({ mode: 'standard' });

  // Click the heart again
  await wishlistPage.heart('Hammock').click();

  // Check the message
  await expect(wishlistPage.empty).toBeVisible();
  await logVerified('message', wishlistPage.empty);
});
