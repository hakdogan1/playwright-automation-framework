import type { Locator, Page } from '@playwright/test';
import { DataTable } from '../components/data-table.component';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/dynamic-table/ — searchable, filterable, sortable, editable users table (4 rows per page). */
export class DynamicTablePage {
  static readonly path: string = '/ui-testing/dynamic-table/';
  readonly heading: Locator;
  readonly search: Locator;
  readonly statusFilter: Locator;
  readonly matchCount: Locator;
  readonly table: DataTable;
  readonly sortByName: Locator;
  readonly emptyState: Locator;
  /** "Save" and "Cancel" show only in the row that is being edited. */
  readonly save: Locator;
  readonly cancel: Locator;
  readonly lastAction: Locator;

  constructor(
    private readonly page: Page,
    private readonly path = DynamicTablePage.path,
    title = 'Dynamic Table',
  ) {
    this.heading = moduleHeading(page, title);
    const demo = page.getByTestId('dynamic-table-demo');
    // The search box has no label in the app; its placeholder is the visible hint.
    this.search = demo.getByPlaceholder('Search users…');
    this.statusFilter = demo.getByLabel('Status filter');
    this.matchCount = demo.getByTestId('dynamic-row-count');
    this.table = new DataTable(demo.getByRole('table'));
    this.sortByName = demo.getByRole('button', { name: /^Name/ });
    this.emptyState = demo.getByText('No rows match this filter.');
    this.save = demo.getByRole('button', { name: 'Save', exact: true });
    this.cancel = demo.getByRole('button', { name: 'Cancel', exact: true });
    this.lastAction = demo.getByTestId('dynamic-action-result');
  }

  /** Names of the visible rows, in display order (first cell of each row). */
  names(): Locator {
    return this.table.rows.locator('td:first-child');
  }

  button(row: Locator, name: 'Edit' | 'Delete'): Locator {
    return row.getByRole('button', { name, exact: true });
  }

  /** The "Role" field of the row that is being edited. */
  roleField(userId: string): Locator {
    return this.page.getByLabel(`Role for ${userId}`, { exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: this.path, heading: this.heading, ready: this.sortByName });
  }
}
