import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';
import type { Product } from '../../data/05_demo-shop/demo-shop.data';

/** /demo-shop/product/<id>/ is the page of one product. */
export class ProductDetailsPage {
  /** The products under "You may also like" have an "Add to cart" button too; the product's own one has an id. */
  readonly addButton: Locator;
  readonly compare: Locator;
  /** Link to the comparison; it exists only when a product is in it. */
  readonly openComparison: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.addButton = app.locator('#add-to-cart');
    this.compare = app.getByRole('button', { name: 'Compare', exact: true });
    this.openComparison = app.getByRole('link', { name: /^Open the comparison/ });
  }

  async goto(id: Product['id'], options: OpenOptions = {}): Promise<void> {
    await this.shop.open(`product/${id}/`, options);
  }
}
