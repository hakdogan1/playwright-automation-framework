import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/alerts/ — one button that opens a native confirm; a chip shows the answer. */
export class AlertsPage {
  static readonly path = '/ui-testing/alerts/';
  readonly heading: Locator;
  readonly fire: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Alerts');
    const demo = page.getByTestId('alert-demo');
    this.fire = demo.getByRole('button', { name: 'Fire confirm', exact: true });
    this.result = demo.getByTestId('alert-result');
  }

  /** Fires the confirm and answers it; returns the dialog type and message. */
  async answerConfirm(accept: boolean): Promise<{ type: string; message: string }> {
    const dialog = this.page.waitForEvent('dialog').then(async (d) => {
      const seen = { type: d.type(), message: d.message() };
      if (accept) await d.accept();
      else await d.dismiss();
      return seen;
    });
    await this.fire.click();
    return dialog;
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: AlertsPage.path, heading: this.heading, ready: this.fire });
  }
}
