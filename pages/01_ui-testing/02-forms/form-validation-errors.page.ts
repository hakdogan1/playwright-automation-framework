import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/form-validation-errors/ — nine buttons that each show one canned negative result. */
export class ValidationErrorsPage {
  static readonly path = '/ui-testing/form-validation-errors/';
  readonly heading: Locator;
  readonly root: Locator;
  readonly result: Locator;
  readonly message: Locator;
  readonly errors: Locator;
  readonly toast: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Validation Errors');
    this.root = page.getByTestId('form-validation-errors-form');
    this.result = this.root.getByTestId('form-validation-errors-result');
    this.message = this.result.locator('p').nth(1);
    this.errors = this.result.getByRole('list', { name: 'Validation errors' }).getByRole('listitem').locator('span:not([aria-hidden])');
    this.toast = this.result.getByTestId('form-validation-errors-toast');
  }

  trigger(id: string): Locator {
    return this.root.getByTestId(`form-validation-errors-${id}`);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: ValidationErrorsPage.path, heading: this.heading, ready: this.trigger('empty-submit') });
  }
}
