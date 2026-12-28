import type { Locator, Page } from '@playwright/test';
import { captureDownload, objectUrlLog, recordObjectUrls, type CapturedDownload } from '../../../utils/downloads';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/generate-text-file/ — a textarea whose content is downloaded as a .txt Blob (no network). */
export class GenerateTextFilePage {
  static readonly path = '/ui-testing/generate-text-file/';
  readonly heading: Locator;
  readonly text: Locator;
  readonly button: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Generate Text File');
    const demo = page.getByTestId('generate-text-demo');
    this.text = demo.getByLabel('Text content', { exact: true });
    this.button = demo.getByRole('button', { name: 'Generate file', exact: true });
    this.result = demo.getByTestId('generated-text-result');
  }

  download(): Promise<CapturedDownload> {
    return captureDownload(this.page, () => this.button.click());
  }

  objectUrls() {
    return objectUrlLog(this.page);
  }

  async goto(): Promise<void> {
    await recordObjectUrls(this.page);
    await openModule(this.page, { path: GenerateTextFilePage.path, heading: this.heading, ready: this.button });
  }
}
