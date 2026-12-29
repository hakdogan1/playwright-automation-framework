import type { Page } from '@playwright/test';
import { DynamicTablePage } from './dynamic-table.page';

/** /ui-testing/tables/ shows the same table as /ui-testing/dynamic-table/, so it uses the same locators. */
export class TablesPage extends DynamicTablePage {
  static override readonly path = '/ui-testing/tables/';

  constructor(page: Page) {
    super(page, TablesPage.path, 'Tables');
  }
}
