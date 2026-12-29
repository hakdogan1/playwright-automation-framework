// https://qapractice.hakdogan.com/ui-testing/file-download/

import { test, expect, tc } from '../../../fixtures';
import { CSV_HEADER, DOWNLOADS, TXT_CONTENT } from '../../../data/01_ui-testing/06-files-images/file-download.data';
import { logVerified } from '../../../utils/log';

// Open the File Download page before each test
test.beforeEach(async ({ fileDownloadPage }) => {
  await fileDownloadPage.goto();
});

// Positive: a user can download the text file
test('user can download the text file', { tag: '@smoke', annotation: tc('TC-DWN-001') }, async ({ fileDownloadPage }) => {
  // Click "Download TXT"
  const file = await fileDownloadPage.download('txt');

  // Check the name and the text of the file
  expect(file.name).toBe(DOWNLOADS.txt);
  expect(file.bytes.toString('utf8')).toBe(TXT_CONTENT);
  await expect(fileDownloadPage.result).toContainText(DOWNLOADS.txt);
  await logVerified('message', fileDownloadPage.result);
});

// Positive: a user can download the CSV file
test('user can download the CSV file', { tag: '@functional', annotation: tc('TC-DWN-002') }, async ({ fileDownloadPage }) => {
  // Click "Download CSV"
  const file = await fileDownloadPage.download('csv');
  const [header] = file.bytes.toString('utf8').split('\n');

  // Check the name and the first line. The other line has an email, so the test does not print it
  expect(file.name).toBe(DOWNLOADS.csv);
  expect(header).toBe(CSV_HEADER);
  await expect(fileDownloadPage.result).toContainText(DOWNLOADS.csv);
  await logVerified('message', fileDownloadPage.result);
});

// Positive: a user can download the PDF file
test('user can download the PDF file', { tag: '@functional', annotation: tc('TC-DWN-003') }, async ({ fileDownloadPage }) => {
  // Click "Download PDF"
  const file = await fileDownloadPage.download('pdf');

  // Check the name, and that the file starts like a PDF
  expect(file.name).toBe(DOWNLOADS.pdf);
  expect(file.bytes.toString('latin1')).toMatch(/^%PDF-/);
  await expect(fileDownloadPage.result).toContainText(DOWNLOADS.pdf);
  await logVerified('message', fileDownloadPage.result);
});
