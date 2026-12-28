import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/double-click/ — double-click a label to edit it inline. */
export class DoubleClickPage {
  static readonly path = '/ui-testing/double-click/';
  readonly heading: Locator;
  readonly label: Locator;
  readonly editor: Locator;
  readonly save: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Double Click');
    const panel = page.getByTestId('dbl-panel');
    this.label = panel.getByTestId('dbl-label');
    // The inline editor has no label in the app; its test id is the stable hook.
    this.editor = panel.getByTestId('dbl-input');
    this.save = panel.getByRole('button', { name: 'Save', exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: DoubleClickPage.path, heading: this.heading, ready: this.label });
  }
}
