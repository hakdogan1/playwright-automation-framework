import type { Locator, Page } from '@playwright/test';
import { captureDownload, objectUrlLog, recordObjectUrls, type CapturedDownload } from '../../../utils/downloads';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/pdf-download/ — one button that downloads a fixed PDF built as a Blob (no network). */
export class PdfDownloadPage {
  static readonly path = '/ui-testing/pdf-download/';
  readonly heading: Locator;
  readonly button: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'PDF Download');
    const demo = page.getByTestId('pdf-download-demo');
    this.button = demo.getByRole('button', { name: 'Download sample PDF', exact: true });
    this.result = demo.getByTestId('pdf-download-result');
  }

  download(): Promise<CapturedDownload> {
    return captureDownload(this.page, () => this.button.click());
  }

  objectUrls() {
    return objectUrlLog(this.page);
  }

  async goto(): Promise<void> {
    await recordObjectUrls(this.page);
    await openModule(this.page, { path: PdfDownloadPage.path, heading: this.heading, ready: this.button });
  }
}
