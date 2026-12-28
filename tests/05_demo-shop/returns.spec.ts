// https://qapractice.hakdogan.com/demo-shop/returns/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: the link in the footer opens the page
test('the returns page opens and shows the time', { tag: '@functional', annotation: tc('TC-DSH-021') }, async ({ catalogPage, demoShop, returnsPage }) => {
  // Open the shop and click "Returns"
  await catalogPage.goto({ mode: 'standard' });
  await demoShop.returns.click();

  // Check the title and the text
  await expect(returnsPage.heading).toBeVisible();
  await expect(returnsPage.text).toContainText('You can send a product back for 30 days.');
  await logVerified('title', returnsPage.heading);
});
