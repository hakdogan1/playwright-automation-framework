import type { Locator, Page } from '@playwright/test';
import { Accordion } from '../../components/accordion.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/accordions/ — single-open accordion. */
export class AccordionsPage {
  static readonly path = '/ui-testing/accordions/';
  readonly heading: Locator;
  readonly accordion: Accordion;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Accordions');
    this.accordion = new Accordion(page.getByTestId('accordion-demo'));
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: AccordionsPage.path, heading: this.heading, ready: this.accordion.header('Account') });
  }
}
