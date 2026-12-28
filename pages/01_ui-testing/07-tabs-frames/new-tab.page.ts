import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/new-tab/ — a target="_blank" link to a destination page. */
export class NewTabPage {
  static readonly path = '/ui-testing/new-tab/';
  static readonly destinationPath = '/ui-testing/new-tab/destination/';
  readonly heading: Locator;
  readonly link: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'New Tab / Window');
    this.link = page.getByTestId('new-tab-demo').getByRole('link', { name: 'Open destination ↗', exact: true });
  }

  /** Clicks the link and returns the new tab once its document has loaded. */
  async openDestination(): Promise<Page> {
    const popup = this.page.waitForEvent('popup');
    await this.link.click();
    const tab = await popup;
    await tab.waitForLoadState();
    return tab;
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: NewTabPage.path, heading: this.heading, ready: this.link });
  }
}
