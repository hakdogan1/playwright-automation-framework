import type { Locator, Page } from '@playwright/test';
import { DataTable } from '../../components/data-table.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/static-table/ — fixed users table with a View action per row. */
export class StaticTablePage {
  static readonly path = '/ui-testing/static-table/';
  readonly heading: Locator;
  readonly table: DataTable;
  readonly lastAction: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Static Table');
    const demo = page.getByTestId('static-table-demo');
    this.table = new DataTable(demo.getByRole('table'));
    this.lastAction = demo.getByTestId('static-table-action-result');
  }

  viewButton(row: Locator): Locator {
    return row.getByRole('button', { name: 'View', exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: StaticTablePage.path, heading: this.heading, ready: this.table.rows.first().getByRole('button') });
  }
}
