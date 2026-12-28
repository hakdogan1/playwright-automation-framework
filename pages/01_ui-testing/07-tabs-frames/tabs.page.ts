import type { Locator, Page } from '@playwright/test';
import { TabList } from '../../components/tablist.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/tabs/ — three tabs, active tab mirrored in the URL hash. */
export class TabsPage {
  static readonly path = '/ui-testing/tabs/';
  readonly heading: Locator;
  readonly tabs: TabList;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Tabs');
    this.tabs = new TabList(page.locator('body'), 'Project tabs');
  }

  /** Opens the page, optionally with a deep-link hash such as "#logs". */
  async goto(hash = ''): Promise<void> {
    await openModule(this.page, { path: `${TabsPage.path}${hash}`, heading: this.heading, ready: this.tabs.tab('Overview') });
  }
}
