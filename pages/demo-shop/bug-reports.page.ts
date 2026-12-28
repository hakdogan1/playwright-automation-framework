import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/bug-reports/ has the 15 bug reports. In Bug Hunt mode a visitor can report a bug. */
export class BugReportsPage {
  readonly reports: Locator;
  readonly area: Locator;
  readonly answer: Locator;
  readonly reportButton: Locator;
  readonly result: Locator;
  /** Only in Standard mode. */
  readonly goToBugHunt: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.reports = app.getByRole('navigation', { name: 'Bug reports' }).getByRole('link');
    this.area = app.getByRole('combobox', { name: 'Where is the bug?', exact: true });
    this.answer = app.getByRole('combobox', { name: 'What is wrong?', exact: true });
    this.reportButton = app.getByRole('button', { name: 'Report bug', exact: true });
    this.result = app.getByRole('form', { name: 'Report a bug' }).getByRole('status');
    this.goToBugHunt = app.getByRole('button', { name: 'Go to Bug Hunt', exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('bug-reports/', options);
  }

  async report(area: string, answer: string): Promise<void> {
    await this.area.selectOption(area);
    await this.answer.selectOption(answer);
    await this.reportButton.click();
  }
}
