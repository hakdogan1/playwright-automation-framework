// https://qapractice.hakdogan.com/ui-testing/pdf-download/

import { test, expect, tc } from '../../../fixtures';
import { PDF_DOWNLOAD } from '../../../data/01_ui-testing/06-files-images/pdf-download.data';
import { logVerified } from '../../../utils/log';

// Open the PDF Download page before each test
test.beforeEach(async ({ pdfDownloadPage }) => {
  await pdfDownloadPage.goto();
});

// Positive: a user can download the PDF
test('user can download the PDF', { tag: '@smoke', annotation: tc('TC-PDF-001') }, async ({ pdfDownloadPage }) => {
  // Click "Download sample PDF"
  const file = await pdfDownloadPage.download();

  // Check the name and the content of the file
  expect(file.name).toBe(PDF_DOWNLOAD.name);
  expect(file.bytes.toString('latin1')).toBe(PDF_DOWNLOAD.content);
  await expect(pdfDownloadPage.result).toContainText(PDF_DOWNLOAD.name);
  await logVerified('message', pdfDownloadPage.result);
});
