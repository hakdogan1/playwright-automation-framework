import { expect, type Locator, type Page } from '@playwright/test';
import { AddedPanel, ProductDetails, ProfileForm, StorefrontCart, StorefrontCatalog } from '../components/storefront.component';
import { DEMO_SESSION_STORAGE, DEMO_SHOP_PATH, type Product, type ShopMode } from '../../data/05_demo-shop/demo-shop.data';
import { pauseClock } from '../../utils/clock';

export interface OpenOptions {
  /** Bug Hunt has the 15 seeded defects, Standard has none. */
  mode?: ShopMode;
  freezeTimers?: boolean;
  signedIn?: boolean;
}

/** /demo-shop/ — the "White Falcon Outdoor" shop with 15 seeded defects in its Bug Hunt mode. */
export class DemoShopPage {
  readonly app: Locator;
  readonly catalog: StorefrontCatalog;
  readonly product: ProductDetails;
  readonly added: AddedPanel;
  readonly cart: StorefrontCart;
  readonly profile: ProfileForm;
  /** Number on the Cart button at the top. */
  readonly cartCount: Locator;
  /** Name of the customer at the top, or "Sign in". */
  readonly customer: Locator;
  readonly logout: Locator;
  readonly toast: Locator;
  readonly chatToggle: Locator;
  readonly chatPanel: Locator;
  /** Presence dot inside the chat button; it has no text. */
  readonly chatStatusDot: Locator;
  readonly shippingPolicy: Locator;
  /** Button of the sign-in form, shown to signed-out visitors. */
  readonly signIn: Locator;

  constructor(private readonly page: Page) {
    // The shop sits inside the site, next to the menu. It says itself when it is ready.
    this.app = page.locator('[data-shop-ready]');
    this.catalog = new StorefrontCatalog(this.app);
    this.product = new ProductDetails(this.app);
    this.added = new AddedPanel(this.app);
    this.cart = new StorefrontCart(this.app);
    this.profile = new ProfileForm(this.app);
    this.cartCount = this.app.getByTestId('cart-count');
    this.customer = this.app.getByTestId('customer-name');
    this.logout = this.app.getByRole('button', { name: 'Log out', exact: true });
    // Several role="status" regions exist (chat, promo code, profile); this one has a stable test id.
    this.toast = this.app.getByTestId('shop-message');
    this.chatToggle = this.app.getByRole('button', { name: 'Live chat', exact: true });
    this.chatPanel = this.app.getByRole('status').filter({ hasText: 'Live chat' });
    this.chatStatusDot = this.app.getByTestId('chat-dot');
    this.shippingPolicy = this.app.getByRole('link', { name: 'Shipping policy', exact: true });
    this.signIn = this.app.getByRole('button', { name: 'Sign in', exact: true });
  }

  /** Opens the product list. */
  async goto(options: OpenOptions = {}): Promise<void> {
    await this.open('', options);
  }

  async gotoProduct(id: Product['id'], options: OpenOptions = {}): Promise<void> {
    await this.open(`product/${id}/`, options);
  }

  /** Opens the account page. The shop's own session flag is set first, so no credentials are needed. */
  async gotoAccount(options: OpenOptions = {}): Promise<void> {
    await this.open('account/', { ...options, signedIn: true });
  }

  /**
   * With `freezeTimers`, Playwright's clock is installed and paused, so the 3 s messages stay visible
   * (install() alone kept following real time and a message could expire before the check).
   */
  private async open(path: string, { mode = 'bug-hunt', freezeTimers, signedIn }: OpenOptions): Promise<void> {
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

  /** The shop is ready when React has read the mode, the cart and the session from the browser storage. */
  async waitUntilReady(): Promise<void> {
    await expect(this.app).toHaveAttribute('data-shop-ready', 'true');
  }

  /** Adds a product from its card in the list and closes the "Added to cart" panel. */
  async addToCart(name: string, size?: string): Promise<void> {
    await this.catalog.addButton(name).click();
    if (size) await this.catalog.sizeButton(name, size).click();
    await expect(this.added.dialog).toContainText(name);
    await this.added.continueShopping.click();
    await expect(this.added.dialog).toBeHidden();
  }

  /** Adds a product from the list and opens the cart. */
  async openCartWith(name: string): Promise<void> {
    await this.catalog.addButton(name).click();
    await this.added.goToCart.click();
    await expect(this.cart.line(name)).toBeVisible();
  }

  async openCart(): Promise<void> {
    await this.app.getByRole('link', { name: /^Your order Cart/ }).click();
    await expect(this.cart.summary).toBeVisible();
  }

  /** Value of the app's demo-session flag in localStorage (null when signed out). */
  async demoSessionFlag(): Promise<string | null> {
    return this.page.evaluate((key) => window.localStorage.getItem(key), DEMO_SESSION_STORAGE.key);
  }
}
