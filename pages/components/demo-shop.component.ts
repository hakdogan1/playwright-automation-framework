import type { Locator, Page } from '@playwright/test';
import { DEMO_SESSION_STORAGE, DEMO_SHOP_PATH, type ShopMode } from '../../data/05_demo-shop/demo-shop.data';
import { pauseClock } from '../../utils/clock';
import { waitForShop } from '../../utils/ready';

export interface OpenOptions {
  /** Bug Hunt has the 15 seeded defects, Standard has none. */
  mode?: ShopMode;
  freezeTimers?: boolean;
  signedIn?: boolean;
}

/**
 * What every page of the Demo Shop has around it: header, footer, chat, short messages and the panel
 * "Added to cart". The pages are in pages/demo-shop/, one file for each page.
 */
export class DemoShop {
  readonly app: Locator;
  /** Number on the Cart button at the top. */
  readonly cartCount: Locator;
  readonly cartLink: Locator;
  /** Name of the customer at the top, or "Sign in". */
  readonly customer: Locator;
  readonly toast: Locator;
  readonly chatToggle: Locator;
  readonly chatPanel: Locator;
  /** Presence dot inside the chat button; it has no text. */
  readonly chatStatusDot: Locator;
  /** Links in the footer. */
  readonly shippingPolicy: Locator;
  readonly returns: Locator;
  /** Panel that opens after "Add to cart". */
  readonly addedPanel: Locator;
  readonly goToCart: Locator;
  readonly continueShopping: Locator;

  constructor(private readonly page: Page) {
    // The shop sits inside the site, next to the menu. It says itself when it is ready.
    this.app = page.locator('[data-shop-ready]');
    this.cartCount = this.app.getByTestId('cart-count');
    this.cartLink = this.app.getByRole('link', { name: /^Your order Cart/ });
    this.customer = this.app.getByTestId('customer-name');
    // Several role="status" regions exist (chat, promo code, profile); this one has a stable test id.
    this.toast = this.app.getByTestId('shop-message');
    this.chatToggle = this.app.getByRole('button', { name: 'Live chat', exact: true });
    this.chatPanel = this.app.getByRole('status').filter({ hasText: 'Live chat' });
    this.chatStatusDot = this.app.getByTestId('chat-dot');
    this.shippingPolicy = this.app.getByRole('link', { name: 'Shipping policy', exact: true });
    this.returns = this.app.getByRole('link', { name: 'Returns', exact: true });
    this.addedPanel = this.app.getByRole('dialog', { name: 'Added to cart' });
    this.goToCart = this.addedPanel.getByRole('link', { name: 'Go to cart' });
    this.continueShopping = this.addedPanel.getByRole('button', { name: 'Continue shopping' });
  }

  /**
   * Opens a page of the shop. With `signedIn` the shop's own session flag is set first, so no credentials are needed.
   * With `freezeTimers`, Playwright's clock is installed and paused, so the 3 s messages stay visible
   * (install() alone kept following real time and a message could expire before the check).
   */
  async open(path: string, { mode = 'bug-hunt', freezeTimers, signedIn }: OpenOptions): Promise<void> {
    if (signedIn) {
      // Only set the flag on the first load, so a logout within the test is not undone by a reload.
      await this.page.addInitScript(({ key, value }) => {
        if (!window.sessionStorage.getItem('pqf-demo-seeded')) {
          window.localStorage.setItem(key, value);
          window.sessionStorage.setItem('pqf-demo-seeded', '1');
        }
      }, DEMO_SESSION_STORAGE);
    }
    if (freezeTimers) await this.page.clock.install();
    await this.page.goto(`${DEMO_SHOP_PATH}${path}?mode=${mode}`);
    await this.waitUntilReady();
    if (freezeTimers) await pauseClock(this.page);
  }

  async waitUntilReady(): Promise<void> {
    await waitForShop(this.app);
  }

  /** Value of the app's demo-session flag in localStorage (null when signed out). */
  async demoSessionFlag(): Promise<string | null> {
    return this.page.evaluate((key) => window.localStorage.getItem(key), DEMO_SESSION_STORAGE.key);
  }
}
