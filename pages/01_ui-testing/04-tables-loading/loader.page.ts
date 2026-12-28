import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openWithPausedClock } from '../../../utils/module';

/** /ui-testing/loader/ — "Load metrics" shows a spinner for 1.6 s, then three metric cards. */
export class LoaderPage {
  static readonly path = '/ui-testing/loader/';
  readonly heading: Locator;
  readonly trigger: Locator;
  readonly forceError: Locator;
  readonly spinner: Locator;
  readonly card: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Loader / Spinner');
    const widget = page.getByTestId('loader-widget');
    this.trigger = widget.getByTestId('loader-trigger');
    this.forceError = widget.getByRole('button', { name: 'Force error', exact: true });
    this.spinner = widget.getByRole('status');
    this.card = widget.getByTestId('loader-card');
    this.error = widget.getByText(/^Service unavailable · /);
  }

  /** The value shown under a metric label. */
  metric(label: string): Locator {
    return this.card.locator('div').filter({ has: this.page.getByText(label, { exact: true }) }).locator('p').nth(1);
  }

  async goto(): Promise<void> {
    await openWithPausedClock(this.page, { path: LoaderPage.path, heading: this.heading, ready: this.trigger });
  }

  async advance(ms: number): Promise<void> {
    await this.page.clock.runFor(ms);
  }
}
