import { expect, type Locator, type Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/cart/ is the cart: products with plus and minus buttons, promo code and totals. */
export class CartPage {
  readonly lines: Locator;
  readonly subtotal: Locator;
  readonly total: Locator;
  /** Order summary with the promo code and its message. */
  readonly summary: Locator;
  readonly promoInput: Locator;
  readonly promoApply: Locator;
  /** Message below the promo code. */
  readonly promoMessage: Locator;
  readonly checkout: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.lines = app.getByRole('list', { name: 'Products in the cart' }).getByRole('listitem');
    this.subtotal = app.getByTestId('cart-subtotal');
    this.total = app.getByTestId('cart-total');
    this.summary = app.getByRole('region', { name: 'Order summary' });
    this.promoInput = this.summary.getByLabel('Promo code', { exact: true });
    this.promoApply = this.summary.getByRole('button', { name: 'Apply', exact: true });
    this.promoMessage = this.summary.getByRole('status');
    this.checkout = this.summary.getByRole('link', { name: 'Go to checkout', exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('cart/', options);
  }

  /** Opens the cart with the button at the top. The products stay in it. */
  async openFromHeader(): Promise<void> {
    await this.shop.cartLink.click();
    await expect(this.summary).toBeVisible();
  }

  line(name: string): Locator {
    return this.lines.filter({ hasText: name });
  }

  quantity(name: string): Locator {
    return this.line(name).getByRole('status');
  }

  increase(name: string): Locator {
    return this.line(name).getByRole('button', { name: `Increase quantity of ${name}`, exact: true });
  }

  decrease(name: string): Locator {
    return this.line(name).getByRole('button', { name: `Decrease quantity of ${name}`, exact: true });
  }
}
