import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/radio/ — "Plan tier" radio group. */
export class RadioPage {
  static readonly path = '/ui-testing/radio/';
  readonly heading: Locator;
  readonly group: Locator;
  readonly selected: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Radio Buttons');
    this.group = page.getByRole('group', { name: 'Plan tier' });
    this.selected = page.getByTestId('radio-selected');
  }

  option(label: 'Starter' | 'Pro' | 'Enterprise'): Locator {
    return this.group.getByRole('radio', { name: label, exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: RadioPage.path, heading: this.heading, ready: this.option('Starter') });
  }
}
