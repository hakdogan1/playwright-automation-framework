import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/wishlist/ shows the saved products. */
export class WishlistPage {
  readonly names: Locator;
  readonly empty: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.names = app.getByRole('list', { name: 'Saved products' }).getByRole('heading');
    this.empty = app.getByText(/^Your wishlist is empty\./);
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('wishlist/', options);
  }

  /** The heart on the card of a saved product. */
  heart(name: string): Locator {
    return this.shop.app.getByRole('button', { name: `Wishlist ${name}`, exact: true });
  }
}
