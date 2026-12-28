// https://qapractice.hakdogan.com/ui-testing/file-download/

import { readFileSync } from 'node:fs';
import { test, expect, tc } from '../../../fixtures';
import { CSV_SHAPE, DOWNLOADS, DOWNLOAD_TEXT, PDF_SHAPE, REVOKE_AFTER_MS, TXT_CONTENT, type DownloadKind } from '../../../data/01_ui-testing/06-files-images/file-download.data';
import { logVerified } from '../../../utils/log';

const EMAIL_FORMAT = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/;

// Open the File Download page before each test
test.beforeEach(async ({ fileDownloadPage }) => {
  await fileDownloadPage.goto();
});

// Positive: a user can download the text file
test('the TXT download has the exact name and content', { tag: '@smoke', annotation: tc('TC-DWN-001') }, async ({ fileDownloadPage }) => {
  // Check that nothing was downloaded yet
  await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.idle);

  // Press "Download TXT"
  const file = await fileDownloadPage.download('txt');

  // Check the name, the text and the size
  expect(file.name).toBe(DOWNLOADS.txt.name);
  expect(file.bytes.toString('utf8')).toBe(TXT_CONTENT);
  await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.result(DOWNLOADS.txt.name, Buffer.byteLength(TXT_CONTENT)));
  await logVerified('message', fileDownloadPage.result);
});

// Positive: a user can download the CSV file
test('the CSV download has the expected header, one data row and four fields per row', { tag: '@functional', annotation: tc('TC-DWN-002') }, async ({ fileDownloadPage }) => {
  // Press "Download CSV"
  const file = await fileDownloadPage.download('csv');

  // Read the rows of the file
  const lines = file.bytes.toString('utf8').split('\n');
  const rows = lines.slice(1).filter((line) => line.length > 0).map((line) => line.split(','));
  const emailColumn = CSV_SHAPE.header.split(',').indexOf('email');

  // Check the name, the header and the row. The test never prints the email in the file
  expect(file.name).toBe(DOWNLOADS.csv.name);
  expect(lines[0], 'header row').toBe(CSV_SHAPE.header);
  // Not toHaveLength(): on failure it prints the received rows, which hold the address.
  // eslint-disable-next-line playwright/prefer-to-have-length
  expect(rows.length, 'number of data rows').toBe(CSV_SHAPE.dataRows);
  expect(rows.map((r) => r.length), 'fields per data row').toEqual([CSV_SHAPE.fields]);
  expect(rows.map((r) => EMAIL_FORMAT.test(r[emailColumn] ?? '')), 'email column holds a well-formed address').toEqual([true]);
  expect(file.bytes.toString('utf8').endsWith('\n'), 'file ends with a newline').toBe(true);
  await logVerified('message', fileDownloadPage.result);
});

// Positive: a user can download the PDF file
test('the PDF download starts with a PDF header, ends with %%EOF and holds the catalog and pages objects', { tag: '@functional', annotation: tc('TC-DWN-003') }, async ({ fileDownloadPage }) => {
  // Press "Download PDF"
  const file = await fileDownloadPage.download('pdf');
  const text = file.bytes.toString('latin1');

  // Check the name, and that the file is a real PDF
  expect(file.name).toBe(DOWNLOADS.pdf.name);
  expect(text.startsWith(PDF_SHAPE.header), 'PDF header').toBe(true);
  expect(text.endsWith(PDF_SHAPE.eof), 'end-of-file marker').toBe(true);
  for (const object of PDF_SHAPE.objects) expect(text, `object "${object}"`).toContain(object);
  await logVerified('message', fileDownloadPage.result);
});

for (const kind of ['txt', 'csv', 'pdf'] as const satisfies readonly DownloadKind[]) {
  // Positive: the file, the browser and the page show the same name, type and size
  test(`${kind}: name, size and MIME type agree between the download, the Blob and the UI`, { tag: '@functional', annotation: tc('TC-DWN-004') }, async ({ fileDownloadPage }) => {
    // Download the file
    const file = await fileDownloadPage.download(kind);
    const { created } = await fileDownloadPage.objectUrls();

    // Check the file
    expect(file.name).toBe(DOWNLOADS[kind].name);
    expect(created, 'one Blob was turned into a download URL').toHaveLength(1);
    expect(created[0]!.type, 'Blob MIME type').toBe(DOWNLOADS[kind].mimeType);
    expect(created[0]!.size, 'Blob size equals the downloaded bytes').toBe(file.bytes.length);
    expect(file.download.url()).toBe(created[0]!.url);
    await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.result(DOWNLOADS[kind].name, file.bytes.length));
    await logVerified('message', fileDownloadPage.result);
  });
}

// Positive: a user can download all three files
test('consecutive TXT, CSV and PDF downloads are separate files', { tag: '@functional', annotation: tc('TC-DWN-005') }, async ({ fileDownloadPage }) => {
  // Download TXT
  const txt = await fileDownloadPage.download('txt');

  // Download CSV
  const csv = await fileDownloadPage.download('csv');

  // Download PDF
  const pdf = await fileDownloadPage.download('pdf');
  const { created } = await fileDownloadPage.objectUrls();

  // Check that there are three different files
  expect([txt.name, csv.name, pdf.name]).toEqual([DOWNLOADS.txt.name, DOWNLOADS.csv.name, DOWNLOADS.pdf.name]);
  expect(txt.bytes.toString('utf8')).toBe(TXT_CONTENT);
  expect(csv.bytes.toString('utf8').split('\n')[0]).toBe(CSV_SHAPE.header);
  expect(pdf.bytes.toString('latin1').startsWith(PDF_SHAPE.header)).toBe(true);
  expect(new Set([await txt.download.path(), await csv.download.path(), await pdf.download.path()]).size, 'three distinct saved files').toBe(3);
  expect(created.map((c) => c.type)).toEqual([DOWNLOADS.txt.mimeType, DOWNLOADS.csv.mimeType, DOWNLOADS.pdf.mimeType]);
  await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.result(DOWNLOADS.pdf.name, pdf.bytes.length));
  await logVerified('message', fileDownloadPage.result);
});

// Edge case: a user can download the same file twice
test('downloading the same file twice gives two independent, identical files', { tag: '@edge', annotation: tc('TC-DWN-006') }, async ({ fileDownloadPage }) => {
  // Download TXT
  const first = await fileDownloadPage.download('txt');

  // Download TXT again
  const second = await fileDownloadPage.download('txt');
  const { created } = await fileDownloadPage.objectUrls();

  // Check that there are two files with the same text
  expect(first.bytes.equals(second.bytes), 'same content').toBe(true);
  expect(await first.download.path()).not.toBe(await second.download.path());
  expect(created, 'a new Blob URL per click').toHaveLength(2);
  expect(created[0]!.url).not.toBe(created[1]!.url);
  await logVerified('message', fileDownloadPage.result);
});

// Edge case: the file stays complete when the browser deletes the download address
test('the UI reports the download and the blob URL is revoked afterwards', { tag: '@edge', annotation: tc('TC-DWN-007') }, async ({ fileDownloadPage }) => {
  // Check that nothing was downloaded yet
  await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.idle);

  // Press "Download PDF"
  const file = await fileDownloadPage.download('pdf');

  // Check the message
  await expect(fileDownloadPage.result).toHaveText(DOWNLOAD_TEXT.result(DOWNLOADS.pdf.name, file.bytes.length));
  const { created } = await fileDownloadPage.objectUrls();

  // Wait until the address is deleted (after half a second), then check the file
  await expect.poll(async () => (await fileDownloadPage.objectUrls()).revoked, { timeout: REVOKE_AFTER_MS * 4 }).toEqual([created[0]!.url]);
  expect(readFileSync(await file.download.path()), 'the saved file is still complete after the revoke').toHaveLength(created[0]!.size);
  await logVerified('message', fileDownloadPage.result);
});
