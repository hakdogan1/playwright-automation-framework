// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { DEMO_SHOP_PATH, product, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';

const MUG = product('steel-mug');
const HAMMOCK = product('hammock');
const BACKPACK = product('hiking-backpack');

// Short messages of the shop live for 3 s; tests that read them freeze timers with page.clock
// (DemoShopPage.goto({ freezeTimers: true }) installs and pauses it) so the check is deterministic.

test.describe('Demo Shop — misleading feedback defects', () => {
  test.describe('BUG-BP-08 shipping policy link does nothing', () => {
    test('reproduce: clicking it neither navigates nor opens anything', reproduce(tc('TC-BUG-008'), bug('BUG-BP-08')), async ({ demoShopPage: shop, page, context }) => {
      await shop.goto();
      const opened: string[] = [];
      page.on('dialog', (d) => {
        opened.push(`dialog:${d.type()}`);
        void d.dismiss();
      });
      context.on('page', (p) => opened.push(`page:${p.url()}`));

      await test.step('Click "Shipping policy"', () => shop.shippingPolicy.click());

      await expect(page).toHaveURL(new RegExp(`${DEMO_SHOP_PATH}\\?mode=bug-hunt$`));
      await expect(page.getByRole('dialog')).toHaveCount(0);
      expect(opened, 'dialogs or pages opened').toEqual([]);
    });

    test.fail('expected: the link opens the shipping policy', expected(tc('TC-BUG-008'), bug('BUG-BP-08')), async ({ demoShopPage: shop, page, context }) => {
      await shop.goto();
      const before = page.url();

      await test.step('Click "Shipping policy"', () => shop.shippingPolicy.click());

      await expect
        .poll(async () => page.url() !== before || context.pages().length > 1 || (await page.getByRole('dialog').count()) > 0, { timeout: SETTLED_MS })
        .toBe(true);
    });
  });

  test.describe('BUG-BP-09 empty promo code reports success', () => {
    test('reproduce: Apply with no code says "applied", but the total stays the same', reproduce(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      await shop.openCartWith(MUG.name);
      await expect(shop.cart.promoInput).toHaveValue('');
      await expect(shop.cart.total).toHaveText('$16.45');

      await test.step('Press "Apply" with an empty code', () => shop.cart.promoApply.click());

      await expect(shop.cart.promoMessage).toHaveText('Promo code applied ✓');
      await expect(shop.cart.total).toHaveText('$16.45');
    });

    test('control: an unknown non-empty code is rejected', control(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      await shop.openCartWith(MUG.name);

      await test.step('Enter "SAVE10" and press "Apply"', async () => {
        await shop.cart.promoInput.fill('SAVE10');
        await shop.cart.promoApply.click();
      });

      await expect(shop.cart.promoMessage).toHaveText('This code is not valid.');
    });

    test.fail('expected: an empty code shows no success message', expected(tc('TC-BUG-009'), bug('BUG-BP-09')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      await shop.openCartWith(MUG.name);

      await test.step('Press "Apply" with an empty code', () => shop.cart.promoApply.click());

      await expect(shop.cart.promoMessage).not.toHaveText(/applied/i, { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-11 compare does nothing useful', () => {
    test('reproduce: Compare reports "Compare list cleared" and shows no comparison', reproduce(tc('TC-BUG-011'), bug('BUG-BP-11')), async ({ demoShopPage: shop }) => {
      await shop.gotoProduct(BACKPACK.id, { freezeTimers: true });

      await test.step(`Press "Compare" for ${BACKPACK.name}`, () => shop.product.compare.click());

      await expect(shop.toast).toHaveText('Compare list cleared');
      await expect(shop.product.compare).toHaveAttribute('aria-pressed', 'false');
      await expect(shop.product.openComparison).toHaveCount(0);
    });

    test.fail('expected: the product appears in a comparison', expected(tc('TC-BUG-011'), bug('BUG-BP-11')), async ({ demoShopPage: shop }) => {
      await shop.gotoProduct(BACKPACK.id, { freezeTimers: true });

      await test.step(`Press "Compare" for ${BACKPACK.name}`, () => shop.product.compare.click());

      await expect(shop.product.openComparison).toBeVisible({ timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-12 wishlist reports a save that does not happen', () => {
    test('reproduce: "Saved to wishlist" but the heart stays empty, also after reload', reproduce(tc('TC-BUG-012'), bug('BUG-BP-12')), async ({ demoShopPage: shop, page }) => {
      await shop.goto({ freezeTimers: true });
      const heart = shop.catalog.wishlistButton(HAMMOCK.name);

      await test.step(`Press the heart for ${HAMMOCK.name}`, () => heart.click());

      await expect(shop.toast).toHaveText('Saved to wishlist');
      await expect(heart).toHaveAttribute('aria-pressed', 'false');

      await test.step('Reload the page', () => page.reload());

      await shop.waitUntilReady();
      await expect(heart).toHaveAttribute('aria-pressed', 'false');
    });

    test.fail('expected: the heart shows that the product is saved', expected(tc('TC-BUG-012'), bug('BUG-BP-12')), async ({ demoShopPage: shop }) => {
      await shop.goto();
      const heart = shop.catalog.wishlistButton(HAMMOCK.name);

      await test.step(`Press the heart for ${HAMMOCK.name}`, () => heart.click());

      await expect(heart).toHaveAttribute('aria-pressed', 'true', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-15 chat shows online while agents are offline', () => {
    // The presence dot has no text: data-online, which sets its colour, is the only signal.
    test('reproduce: green presence dot while the panel says all agents are offline', reproduce(tc('TC-BUG-015'), bug('BUG-BP-15')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step('Open "Live chat"', () => shop.chatToggle.click());

      await expect(shop.chatPanel).toContainText('All agents are offline');
      await expect(shop.chatStatusDot).toHaveAttribute('data-online', 'true');
    });

    test.fail('expected: the presence dot matches the offline status', expected(tc('TC-BUG-015'), bug('BUG-BP-15')), async ({ demoShopPage: shop }) => {
      await shop.goto();

      await test.step('Open "Live chat"', () => shop.chatToggle.click());

      await expect(shop.chatPanel).toContainText('All agents are offline');
      await expect(shop.chatStatusDot).toHaveAttribute('data-online', 'false', { timeout: SETTLED_MS });
    });
  });
});
