// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { DEMO_SHOP_PATH, product, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';
import { logVerified } from '../../utils/log';

// Each bug has these tests:
// reproduce = the bug is there, control = the part next to it works,
// expected = how it should work (test.fail: it fails on purpose until the bug is fixed)
// Short messages of the shop close after 3 seconds. freezeTimers stops the clock, so the test can read them

const MUG = product('steel-mug');
const HAMMOCK = product('hammock');
const BACKPACK = product('hiking-backpack');

// BUG-BP-08 shipping policy link does nothing
// Reproduce: a click on the link opens nothing
test('reproduce: clicking it neither navigates nor opens anything', reproduce(tc('TC-BUG-008'), bug('BUG-BP-08')), async ({ demoShopPage, page, context }) => {
  // Open the shop and collect every dialog and page that opens
  await demoShopPage.goto();
  const opened: string[] = [];
  page.on('dialog', (d) => {
    opened.push(`dialog:${d.type()}`);
    void d.dismiss();
  });
  context.on('page', (p) => opened.push(`page:${p.url()}`));

  // Click "Shipping policy"
  await demoShopPage.shippingPolicy.click();

  // Check that the address is the same and nothing opened
  await expect(page).toHaveURL(new RegExp(`${DEMO_SHOP_PATH}\\?mode=bug-hunt$`));
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(opened, 'dialogs or pages opened').toEqual([]);
  await logVerified('link', demoShopPage.shippingPolicy);
});

// Expected: a click opens the shipping policy
test.fail('expected: the link opens the shipping policy', expected(tc('TC-BUG-008'), bug('BUG-BP-08')), async ({ demoShopPage, page, context }) => {
  // Open the shop
  await demoShopPage.goto();
  const before = page.url();

  // Click "Shipping policy"
  await demoShopPage.shippingPolicy.click();

  // Check that a page or a dialog opened
  await expect
    .poll(async () => page.url() !== before || context.pages().length > 1 || (await page.getByRole('dialog').count()) > 0, { timeout: SETTLED_MS })
    .toBe(true);
});

// BUG-BP-09 empty promo code reports success
// Reproduce: an empty code says "applied"
test('reproduce: Apply with no code says "applied", but the total stays the same', reproduce(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage }) => {
  // Open the shop and the cart with one product
  await demoShopPage.goto();
  await demoShopPage.openCartWith(MUG.name);
  await expect(demoShopPage.cart.promoInput).toHaveValue('');
  await expect(demoShopPage.cart.total).toHaveText('$16.45');

  // Press "Apply" with an empty code
  await demoShopPage.cart.promoApply.click();

  // Check the message. The total is the same
  await expect(demoShopPage.cart.promoMessage).toHaveText('Promo code applied ✓');
  await expect(demoShopPage.cart.total).toHaveText('$16.45');
  await logVerified('message', demoShopPage.cart.promoMessage);
});

// Control: a wrong code gives an error
test('control: an unknown non-empty code is rejected', control(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage }) => {
  // Open the shop and the cart with one product
  await demoShopPage.goto();
  await demoShopPage.openCartWith(MUG.name);

  // Enter "SAVE10" and press "Apply"
  await demoShopPage.cart.promoInput.fill('SAVE10');
  await demoShopPage.cart.promoApply.click();

  // Check the error
  await expect(demoShopPage.cart.promoMessage).toHaveText('This code is not valid.');
  await logVerified('message', demoShopPage.cart.promoMessage);
});

// Expected: an empty code does not say "applied"
test.fail('expected: an empty code shows no success message', expected(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage }) => {
  // Open the shop and the cart with one product
  await demoShopPage.goto();
  await demoShopPage.openCartWith(MUG.name);

  // Press "Apply" with an empty code
  await demoShopPage.cart.promoApply.click();

  // Check the message
  await expect(demoShopPage.cart.promoMessage).not.toHaveText(/applied/i, { timeout: SETTLED_MS });
});

// BUG-BP-11 compare does nothing useful
// Reproduce: Compare clears the list and shows no comparison
test('reproduce: Compare reports "Compare list cleared" and shows no comparison', reproduce(tc('TC-BUG-011'), bug('BUG-BP-11')), async ({ demoShopPage }) => {
  // Open the product page
  await demoShopPage.gotoProduct(BACKPACK.id, { freezeTimers: true });

  // Press "Compare"
  await demoShopPage.product.compare.click();

  // Check the message, and that there is no comparison
  await expect(demoShopPage.toast).toHaveText('Compare list cleared');
  await expect(demoShopPage.product.compare).toHaveAttribute('aria-pressed', 'false');
  await expect(demoShopPage.product.openComparison).toHaveCount(0);
  await logVerified('message', demoShopPage.toast);
});

// Expected: the product shows in a comparison
test.fail('expected: the product appears in a comparison', expected(tc('TC-BUG-011'), bug('BUG-BP-11')), async ({ demoShopPage }) => {
  // Open the product page
  await demoShopPage.gotoProduct(BACKPACK.id, { freezeTimers: true });

  // Press "Compare"
  await demoShopPage.product.compare.click();

  // Check that the comparison link shows
  await expect(demoShopPage.product.openComparison).toBeVisible({ timeout: SETTLED_MS });
});

// BUG-BP-12 wishlist reports a save that does not happen
// Reproduce: the message says "saved", but the heart stays empty
test('reproduce: "Saved to wishlist" but the heart stays empty, also after reload', reproduce(tc('TC-BUG-012'), bug('BUG-BP-12')), async ({ demoShopPage, page }) => {
  // Open the shop
  await demoShopPage.goto({ freezeTimers: true });
  const heart = demoShopPage.catalog.wishlistButton(HAMMOCK.name);

  // Press the heart of the product
  await heart.click();

  // Check that the message says saved, but the heart is empty
  await expect(demoShopPage.toast).toHaveText('Saved to wishlist');
  await expect(heart).toHaveAttribute('aria-pressed', 'false');
  await logVerified('message', demoShopPage.toast);

  // Reload the page
  await page.reload();

  // Check that the heart is still empty
  await demoShopPage.waitUntilReady();
  await expect(heart).toHaveAttribute('aria-pressed', 'false');
});

// Expected: the heart shows that the product is saved
test.fail('expected: the heart shows that the product is saved', expected(tc('TC-BUG-012'), bug('BUG-BP-12')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();
  const heart = demoShopPage.catalog.wishlistButton(HAMMOCK.name);

  // Press the heart of the product
  await heart.click();

  // Check the heart
  await expect(heart).toHaveAttribute('aria-pressed', 'true', { timeout: SETTLED_MS });
});

// BUG-BP-15 chat shows online while agents are offline
// Reproduce: the dot is green, but all agents are offline
test('reproduce: green presence dot while the panel says all agents are offline', reproduce(tc('TC-BUG-015'), bug('BUG-BP-15')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Open "Live chat"
  await demoShopPage.chatToggle.click();

  // Check the text and the dot. data-online gives the dot its colour
  await expect(demoShopPage.chatPanel).toContainText('All agents are offline');
  await expect(demoShopPage.chatStatusDot).toHaveAttribute('data-online', 'true');
  await logVerified('chat', demoShopPage.chatPanel);
});

// Expected: the dot shows that the agents are offline
test.fail('expected: the presence dot matches the offline status', expected(tc('TC-BUG-015'), bug('BUG-BP-15')), async ({ demoShopPage }) => {
  // Open the shop
  await demoShopPage.goto();

  // Open "Live chat"
  await demoShopPage.chatToggle.click();

  // Check the text and the dot
  await expect(demoShopPage.chatPanel).toContainText('All agents are offline');
  await expect(demoShopPage.chatStatusDot).toHaveAttribute('data-online', 'false', { timeout: SETTLED_MS });
});
