import type { Locator, Page } from '@playwright/test';
import { CANCEL_ORDER_PATH } from '../../data/04_fullstack/cancel-order.data';
import { moduleHeading, openModule } from '../../utils/module';
import { FullStackPage } from './full-stack.page';

/** /full-stack-testing/cancel-order/ has the same form, steps and decision as Full Stack Testing. The order is cancelled in step 1. */
export class CancelOrderPage extends FullStackPage {
  readonly cancelOrder: Locator;
  /** The button of step 1 while there is no order. */
  readonly createOrderFirst: Locator;
  override readonly comparison: Locator;

  constructor(page: Page) {
    super(page);
    this.cancelOrder = page.getByRole('button', { name: 'Cancel order', exact: true });
    this.createOrderFirst = page.getByRole('button', { name: 'Create an order first', exact: true }).first();
    this.comparison = page.getByRole('table', { name: 'The expected values and the values in UI, API and DB after the cancel', exact: true });
  }

  override async goto(): Promise<void> {
    await openModule(this.page, { path: CANCEL_ORDER_PATH, heading: moduleHeading(this.page, 'Cancel Order'), ready: this.customer });
  }
}
