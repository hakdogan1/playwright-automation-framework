import type { Locator, Page } from '@playwright/test';
import { FULLSTACK_PATH, type Answer, type Mode } from '../../data/04_fullstack/fullstack.data';
import { moduleHeading, openModule } from '../../utils/module';

/** One of the three steps. The result region is empty until the step is done. */
class Step {
  readonly result: Locator;
  readonly error: Locator;

  constructor(root: Locator, resultName: string) {
    this.result = root.getByRole('status', { name: resultName, exact: true });
    this.error = root.getByRole('alert');
  }

  /** All values with this label: one per saved order. */
  value(label: string): Locator {
    return this.result.locator('dl > div').filter({ has: this.result.page().getByText(label, { exact: true }) }).getByRole('definition');
  }
}

/** /full-stack-testing/ — one order, checked on the screen, in the API and in the database. */
export class FullStackPage {
  readonly customer: Locator;
  readonly customerError: Locator;
  readonly product: Locator;
  readonly quantity: Locator;
  readonly quantityError: Locator;
  readonly expectedTotal: Locator;
  readonly createOrder: Locator;
  readonly orderId: Locator;
  readonly ui: Step;
  readonly api: Step;
  readonly db: Step;
  readonly sendRequest: Locator;
  readonly runQuery: Locator;
  /** Shown on the buttons of step 2 and 3 while there is no order. */
  readonly createFirst: Locator;
  readonly decision: Locator;
  readonly verdict: Locator;
  readonly comparison: Locator;
  /** The boxes UI, API and DB above the table, each with its total and a short result. */
  readonly totals: Locator;
  /** Only there after the decision, and only when the order is wrong. */
  readonly report: Locator;
  readonly reportText: Locator;
  readonly copyReport: Locator;
  readonly copyResult: Locator;
  readonly startNewOrder: Locator;

  constructor(private readonly page: Page) {
    const step = (heading: string) => page.getByRole('listitem').filter({ has: page.getByRole('heading', { level: 2, name: heading, exact: true }) });
    const button = (name: string) => page.getByRole('button', { name, exact: true });
    this.customer = page.getByLabel('Customer', { exact: true });
    this.customerError = page.locator('#customer-error');
    this.product = page.getByLabel('Product', { exact: true });
    this.quantity = page.getByLabel('Quantity', { exact: true });
    this.quantityError = page.locator('#quantity-error');
    this.expectedTotal = page.locator('output');
    this.createOrder = button('Create order');
    this.orderId = page.locator('#order-id');
    this.ui = new Step(step('1. Screen (UI)'), 'Order result');
    this.api = new Step(step('2. Answer (API)'), 'API response');
    this.db = new Step(step('3. Saved data (DB)'), 'Query result');
    this.sendRequest = button('Send request');
    this.runQuery = button('Run query');
    this.createFirst = button('Create an order first');
    this.decision = page.getByRole('group', { name: 'Is there a bug? Where do you see the wrong value?', exact: true });
    this.verdict = page.getByRole('status', { name: 'Comparison result', exact: true });
    this.comparison = page.getByRole('table', { name: 'The expected order and the order in UI, API and DB', exact: true });
    this.totals = page.getByRole('region', { name: 'Your decision', exact: true }).locator('dl > div');
    this.report = page.getByRole('region', { name: 'Bug report', exact: true });
    this.reportText = this.report.getByText('Steps to reproduce:');
    this.copyReport = this.report.getByRole('button', { name: 'Copy bug report', exact: true });
    this.copyResult = this.report.getByRole('status', { name: 'Copy result', exact: true });
    this.startNewOrder = button('Start a new order');
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: FULLSTACK_PATH, heading: moduleHeading(this.page, 'Full Stack Testing'), ready: this.customer });
  }

  mode(name: Mode): Locator {
    return this.page.getByRole('group', { name: 'Add a hidden bug?', exact: true }).getByLabel(name, { exact: true });
  }

  async fillOrder(order: { customer: string; product: string; quantity: number; mode?: Mode }): Promise<void> {
    await this.customer.selectOption({ label: order.customer });
    await this.product.selectOption({ label: order.product });
    await this.quantity.fill(String(order.quantity));
    await this.mode(order.mode ?? 'No bug').check();
  }

  /** Steps 2 and 3. */
  async readApiAndDatabase(): Promise<void> {
    await this.sendRequest.click();
    await this.runQuery.click();
  }

  async decide(answer: Answer): Promise<void> {
    await this.decision.getByLabel(answer, { exact: true }).check();
    await this.page.getByRole('button', { name: 'Check my answer', exact: true }).click();
  }

  /** Expected, UI, API, DB and result of one check. */
  cells(check: string): Locator {
    return this.comparison
      .getByRole('row')
      .filter({ has: this.page.getByRole('rowheader', { name: check, exact: true }) })
      .getByRole('cell');
  }
}
