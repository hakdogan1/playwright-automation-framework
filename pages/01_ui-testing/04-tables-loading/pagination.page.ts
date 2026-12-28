import type { Locator, Page } from '@playwright/test';
import { Paginator } from '../../components/paginator.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/pagination/ — 15 records, 5 per page. */
export class PaginationPage {
  static readonly path = '/ui-testing/pagination/';
  readonly heading: Locator;
  readonly records: Locator;
  readonly currentPage: Locator;
  readonly visibleRange: Locator;
  readonly paginator: Paginator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Pagination');
    const widget = page.getByTestId('pagination-widget');
    this.records = widget.getByRole('list', { name: 'Paginated test records' }).getByRole('listitem');
    this.currentPage = widget.getByTestId('pagination-current-page');
    this.visibleRange = widget.getByTestId('pagination-visible-range');
    this.paginator = new Paginator(widget);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: PaginationPage.path, heading: this.heading, ready: this.paginator.next });
  }
}
