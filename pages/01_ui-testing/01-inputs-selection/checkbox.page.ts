import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/checkbox/ — parent "select all" checkbox with three children. */
export class CheckboxPage {
  static readonly path = '/ui-testing/checkbox/';
  readonly heading: Locator;
  readonly selectAll: Locator;
  readonly state: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Checkboxes');
    const demo = page.getByTestId('checkbox-demo');
    this.selectAll = demo.getByLabel('Select all squads');
    this.state = demo.getByTestId('chk-state');
  }

  child(label: 'Identity' | 'Wallet' | 'Admin'): Locator {
    return this.page.getByTestId('checkbox-demo').getByLabel(label, { exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: CheckboxPage.path, heading: this.heading, ready: this.selectAll });
  }
}
