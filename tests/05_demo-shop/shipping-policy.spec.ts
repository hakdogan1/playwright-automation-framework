// https://qapractice.hakdogan.com/demo-shop/shipping-policy/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: the link in the footer opens the page
test('the shipping policy opens and shows the prices', { tag: '@functional', annotation: tc('TC-DSH-020') }, async ({ catalogPage, demoShop, shippingPolicyPage }) => {
  // Open the shop and click "Shipping policy"
  await catalogPage.goto({ mode: 'standard' });
  await demoShop.shippingPolicy.click();

  // Check the title and the prices
  await expect(shippingPolicyPage.heading).toBeVisible();
  await expect(shippingPolicyPage.text).toContainText('costs $4.95');
  await expect(shippingPolicyPage.text).toContainText('costs $12.95');
  await logVerified('title', shippingPolicyPage.heading);
});
