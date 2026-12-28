import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/form-multi-step/ — a five-step wizard with per-step validation (no timers). */
export class MultiStepFormPage {
  static readonly path = '/ui-testing/form-multi-step/';
  readonly heading: Locator;
  readonly root: Locator;
  readonly progress: Locator;
  readonly back: Locator;
  readonly next: Locator;
  readonly submit: Locator;
  readonly result: Locator;
  readonly message: Locator;
  readonly errors: Locator;
  readonly firstName: Locator;
  readonly email: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly language: Locator;
  readonly newsletter: Locator;
  /** Review step summary "<first name> · <email> · <address>, <city>". */
  readonly reviewSummary: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Multi-Step Form');
    this.root = page.getByTestId('form-multi-step-form');
    const id = (suffix: string) => this.root.getByTestId(`form-multi-step-${suffix}`);
    this.progress = id('progress');
    this.back = id('back');
    this.next = id('next');
    this.submit = id('submit');
    this.result = id('result');
    this.message = this.result.locator('p').nth(1);
    this.errors = this.result.getByRole('list', { name: 'Validation errors' }).getByRole('listitem').locator('span:not([aria-hidden])');
    this.firstName = id('first-name');
    this.email = id('email');
    this.address = id('address');
    this.city = id('city');
    this.language = id('language');
    this.newsletter = id('newsletter');
    this.reviewSummary = this.root.getByText(/^.* · .* · .*, .*$/);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: MultiStepFormPage.path, heading: this.heading, ready: this.next });
  }
}
