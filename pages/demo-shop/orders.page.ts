import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/orders/ lists the orders of the customer, 5 on a page. */
export class OrdersPage {
  readonly search: Locator;
  readonly status: Locator;
  readonly exportButton: Locator;
  /** "12 orders · Page 1 of 3". */
  readonly count: Locator;
  readonly table: Locator;
  readonly rows: Locator;
  readonly noOrders: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.search = app.getByLabel('Search orders', { exact: true });
    this.status = app.getByRole('combobox', { name: 'Status', exact: true });
    this.exportButton = app.getByRole('button', { name: 'Export to CSV', exact: true });
    this.count = app.getByRole('status').filter({ hasText: /orders? · Page/ });
    this.table = app.getByRole('region', { name: 'Orders table' }).getByRole('table');
    this.rows = this.table.locator('tbody').getByRole('row');
    this.noOrders = app.getByText('No orders found.', { exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('orders/', { ...options, signedIn: true });
  }
}
