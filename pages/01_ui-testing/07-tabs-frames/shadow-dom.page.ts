import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/**
 * /ui-testing/shadow-dom/ — a button and a counter inside an open shadow root attached by the app.
 * Playwright locators pierce open shadow roots, so they are used as for any other element.
 */
export class ShadowDomPage {
  static readonly path = '/ui-testing/shadow-dom/';
  readonly heading: Locator;
  readonly host: Locator;
  readonly button: Locator;
  readonly counter: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Shadow DOM');
    this.host = page.getByTestId('shadow-host');
    this.button = this.host.getByRole('button', { name: 'Increment (inside shadow)', exact: true });
    this.counter = this.host.getByTestId('shadow-counter');
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: ShadowDomPage.path, heading: this.heading, ready: this.host });
  }
}
