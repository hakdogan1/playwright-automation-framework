import type { Locator, Page } from '@playwright/test';
import type { SyntheticFile } from '../../data/synthetic-files';
import { moduleHeading, openModule } from '../../utils/module';

/**
 * /ui-testing/file-upload/ — avatar upload that is validated and previewed in the browser only
 * (type `image/*`, size ≤ 1 MiB, preview via URL.createObjectURL; no network request).
 * Files are synthetic buffers (data/synthetic-files.ts); setInputFiles does not apply the input's
 * `accept` filter, so the app's own JavaScript validation is what gets tested.
 */
export class FileUploadPage {
  static readonly path = '/ui-testing/file-upload/';
  readonly heading: Locator;
  readonly widget: Locator;
  readonly input: Locator;
  /** The file name the app shows next to "Choose File" ("No file chosen" initially). */
  readonly fileName: Locator;
  readonly error: Locator;
  readonly preview: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'File Upload');
    this.widget = page.getByTestId('upload-widget');
    this.input = this.widget.getByTestId('upload-input');
    // The name has no test id; it is the text right after the "Choose File" label.
    this.fileName = this.widget.locator('label[for="upload-input"] + span');
    this.error = this.widget.getByTestId('upload-error');
    this.preview = this.widget.getByTestId('upload-preview');
  }

  async choose(file: SyntheticFile): Promise<void> {
    await this.input.setInputFiles(file);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: FileUploadPage.path, heading: this.heading, ready: this.input });
  }
}
