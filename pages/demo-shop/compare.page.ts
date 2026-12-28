import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/compare/ shows up to three products next to each other. */
export class ComparePage {
  readonly table: Locator;
  readonly names: Locator;
  readonly empty: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.table = app.getByRole('region', { name: 'Comparison table' }).getByRole('table');
    this.names = this.table.getByRole('columnheader').getByRole('link');
    this.empty = app.getByText(/^Open a product and click Compare\./);
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('compare/', options);
  }

  /** Values of one row, for example "Price". */
  values(row: string): Locator {
    return this.table.getByRole('row').filter({ has: this.table.page().getByRole('rowheader', { name: row, exact: true }) }).getByRole('cell');
  }

  removeButton(product: string): Locator {
    return this.table.getByRole('button', { name: `Remove ${product}`, exact: true });
  }
}
