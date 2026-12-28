import { expect, type Locator, type Page } from '@playwright/test';
import { Combobox } from '../../components/combobox.component';
import { waitForHydration } from '../../../utils/ready';

/** /ui-testing/searchable-select/ — custom country combobox. */
export class SearchableSelectPage {
  static readonly path = '/ui-testing/searchable-select/';

  readonly heading: Locator;
  readonly country: Combobox;
  readonly selected: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Searchable Select' });
    const root = page.getByTestId('country-combobox');
    this.country = new Combobox(root, { input: 'Country', clear: 'Clear country selection' });
    this.selected = root.getByTestId('country-selected');
  }

  async goto(): Promise<void> {
    await this.page.goto(SearchableSelectPage.path);
    await expect(this.heading).toBeVisible();
    await waitForHydration(this.country.input);
  }
}
