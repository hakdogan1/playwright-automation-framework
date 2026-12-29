import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/iframes/ has a support form inside a frame. The page counts the messages from this form. */
export class IframesPage {
  static readonly path = '/ui-testing/iframes/';
  readonly heading: Locator;
  /** The page (not the frame) shows this line. */
  readonly counter: Locator;
  /** These two are inside the frame. */
  readonly messageInput: Locator;
  readonly sendButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Iframes');
    const form = page.getByTestId('nested-frame').contentFrame();
    this.counter = page.getByTestId('frame-counter');
    this.messageInput = form.getByLabel('Message', { exact: true });
    this.sendButton = form.getByRole('button', { name: 'Send message', exact: true });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: IframesPage.path, heading: this.heading, ready: this.counter });
  }
}
