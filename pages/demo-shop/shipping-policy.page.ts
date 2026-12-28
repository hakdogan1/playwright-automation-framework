import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/shipping-policy/ is a page with text. */
export class ShippingPolicyPage {
  readonly heading: Locator;
  readonly text: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.heading = app.getByRole('heading', { level: 1, name: 'Shipping policy', exact: true });
    this.text = app.getByRole('article');
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('shipping-policy/', options);
  }
}
