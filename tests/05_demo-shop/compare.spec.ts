// https://qapractice.hakdogan.com/demo-shop/compare/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: a customer can compare two products
test('two products are next to each other', { tag: '@functional', annotation: tc('TC-DSH-018') }, async ({ productDetailsPage, comparePage }) => {
  // Click "Compare" on two product pages
  await productDetailsPage.goto('compass', { mode: 'standard' });
  await productDetailsPage.compare.click();
  await productDetailsPage.goto('binoculars', { mode: 'standard' });
  await productDetailsPage.compare.click();

  // Open the comparison and check the products and prices
  await productDetailsPage.openComparison.click();
  await expect(comparePage.names).toHaveText(['Binoculars', 'Compass']);
  await expect(comparePage.values('Price')).toHaveText(['$64.00', '$18.00']);
  await logVerified('first product', comparePage.names.first());
});

// Edge case: a customer removes the only product
test('the comparison is empty after the last product is removed', { tag: '@edge', annotation: tc('TC-DSH-019') }, async ({ productDetailsPage, comparePage }) => {
  // Add the compass and open the comparison
  await productDetailsPage.goto('compass', { mode: 'standard' });
  await productDetailsPage.compare.click();
  await productDetailsPage.openComparison.click();

  // Remove the compass
  await comparePage.removeButton('Compass').click();

  // Check the message
  await expect(comparePage.empty).toBeVisible();
  await logVerified('message', comparePage.empty);
});
