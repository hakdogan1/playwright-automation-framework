import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/shop/ is a small shop: search, cart and one order. The big shop is in pages/demo-shop/. */
export class ShopPage {
  static readonly path = '/ui-testing/shop/';

  readonly heading: Locator;
  readonly search: Locator;
  readonly cartButton: Locator;
  readonly cartCount: Locator;
  readonly orderSuccess: Locator;
  /** The cart opens in a dialog. */
  readonly cart: Locator;
  readonly email: Locator;
  readonly emailError: Locator;
  readonly placeOrder: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'E-commerce E2E Lab');
    this.search = page.getByLabel('Search products', { exact: true });
    this.cartButton = page.getByTestId('cart-button');
    this.cartCount = page.getByTestId('cart-count');
    this.orderSuccess = page.getByTestId('order-success');
    this.cart = page.getByRole('dialog', { name: 'Your cart' });
    this.email = this.cart.getByLabel('Checkout email', { exact: true });
    this.emailError = this.cart.getByRole('alert');
    this.placeOrder = this.cart.getByRole('button', { name: 'Place order', exact: true });
  }

  addButton(product: string): Locator {
    return this.page.getByRole('button', { name: `Add ${product} to cart`, exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: ShopPage.path, heading: this.heading, ready: this.cartButton });
  }
}
