import type { Locator, Page } from '@playwright/test';
import { ContextMenu } from '../../components/context-menu.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/right-click/ — right-click a target to open a custom menu. */
export class RightClickPage {
  static readonly path = '/ui-testing/right-click/';
  readonly heading: Locator;
  readonly target: Locator;
  readonly selection: Locator;
  readonly menu: ContextMenu;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Right Click');
    this.target = page.getByText('Right-click anywhere in this panel');
    this.selection = page.getByTestId('ctx-selection');
    this.menu = new ContextMenu(page);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: RightClickPage.path, heading: this.heading, ready: this.target });
  }
}
