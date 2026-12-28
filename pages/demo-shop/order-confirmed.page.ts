import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/order-confirmed/ shows the last order. */
export class OrderConfirmedPage {
  readonly heading: Locator;
  readonly orderNumber: Locator;
  /** Products, date and total of the order. */
  readonly details: Locator;
  readonly noOrder: Locator;
  readonly allOrders: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.heading = app.getByRole('heading', { level: 1, name: 'Order confirmed', exact: true });
    this.orderNumber = app.getByTestId('order-number');
    this.details = app.getByRole('definition');
    this.noOrder = app.getByText('There is no new order yet.', { exact: true });
    this.allOrders = app.getByRole('link', { name: 'See all orders', exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('order-confirmed/', options);
  }
}
