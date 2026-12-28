import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/multi-select/ — toggle buttons that add removable chips. */
export class MultiSelectPage {
  static readonly path = '/ui-testing/multi-select/';
  readonly heading: Locator;
  readonly picker: Locator;
  readonly options: Locator;
  /** Selected chips in display order. */
  readonly chips: Locator;
  readonly emptyState: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Multi Select');
    this.picker = page.getByTestId('skills-picker');
    this.options = this.picker.getByRole('button').filter({ hasNotText: '×' });
    this.chips = this.picker.getByTestId(/^ms-chip-/);
    this.emptyState = this.picker.getByText('No skills picked yet.');
  }

  option(label: string): Locator {
    return this.picker.getByRole('button', { name: label, exact: true });
  }

  /** The × button inside a chip; its accessible name uses the skill id. */
  removeButton(skillId: string): Locator {
    return this.picker.getByRole('button', { name: `Remove ${skillId}`, exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: MultiSelectPage.path, heading: this.heading, ready: this.option('Playwright') });
  }
}
