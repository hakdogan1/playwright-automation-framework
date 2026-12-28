// https://qapractice.hakdogan.com/ui-testing/pdf-download/

import { readFileSync } from 'node:fs';
import { test, expect, tc } from '../../../fixtures';
import { PDF_DOWNLOAD } from '../../../data/01_ui-testing/06-files-images/pdf-download.data';
import { logVerified } from '../../../utils/log';

// Open the PDF Download page before each test
test.beforeEach(async ({ pdfDownloadPage }) => {
  await pdfDownloadPage.goto();
});

// Positive: a user can download the PDF
test('the PDF has the exact name and content, and the UI reports its size', { tag: '@smoke', annotation: tc('TC-PDF-001') }, async ({ pdfDownloadPage }) => {
  // Check that nothing was downloaded yet
  await expect(pdfDownloadPage.result).toHaveText(PDF_DOWNLOAD.idle);

  // Press "Download sample PDF"
  const file = await pdfDownloadPage.download();

  // Check the name, the content and the size
  expect(file.name).toBe(PDF_DOWNLOAD.name);
  expect(file.bytes.toString('latin1')).toBe(PDF_DOWNLOAD.content);
  await expect(pdfDownloadPage.result).toHaveText(PDF_DOWNLOAD.result(PDF_DOWNLOAD.name, Buffer.byteLength(PDF_DOWNLOAD.content)));
  await logVerified('message', pdfDownloadPage.result);
});

// Positive: the file has the right type, and the browser deletes the download address after it
test('the Blob is application/pdf, matches the file and its URL is revoked', { tag: '@functional', annotation: tc('TC-PDF-002') }, async ({ pdfDownloadPage }) => {
  // Download the PDF
  const file = await pdfDownloadPage.download();
  const { created } = await pdfDownloadPage.objectUrls();

  // Check the type and the size
  expect(created).toHaveLength(1);
  expect(created[0]!.type).toBe(PDF_DOWNLOAD.mimeType);
  expect(created[0]!.size).toBe(file.bytes.length);
  expect(file.download.url()).toBe(created[0]!.url);

  // Wait until the address is deleted, then check that the file is still complete
  await expect.poll(async () => (await pdfDownloadPage.objectUrls()).revoked, { timeout: 2_000 }).toEqual([created[0]!.url]);
  expect(readFileSync(await file.download.path())).toHaveLength(created[0]!.size);
  await logVerified('message', pdfDownloadPage.result);
});

// Edge case: a user can download the PDF twice
test('downloading twice gives two independent, identical files', { tag: '@edge', annotation: tc('TC-PDF-003') }, async ({ pdfDownloadPage }) => {
  // Download the PDF two times
  const first = await pdfDownloadPage.download();
  const second = await pdfDownloadPage.download();
  const { created } = await pdfDownloadPage.objectUrls();

  // Check that there are two files with the same content
  expect(first.bytes.equals(second.bytes)).toBe(true);
  expect(await first.download.path()).not.toBe(await second.download.path());
  expect(created.map((c) => c.url)).toHaveLength(2);
  expect(created[0]!.url).not.toBe(created[1]!.url);
  await logVerified('message', pdfDownloadPage.result);
});

// Negative: the PDF does not come from a server
test('the file comes from a blob: URL, not from the server', { tag: '@negative', annotation: tc('TC-PDF-004') }, async ({ pdfDownloadPage, page }) => {
  // Collect every request of the page
  const pdfRequests: string[] = [];
  page.on('request', (r) => {
    pdfRequests.push(r.url());
  });

  // Download the PDF
  const file = await pdfDownloadPage.download();

  // Check that the browser made the file
  expect(file.download.url()).toMatch(/^blob:/);
  expect(pdfRequests.filter((u) => /\.pdf(\?|$)/i.test(u)), 'requests for a .pdf').toEqual([]);
  await logVerified('message', pdfDownloadPage.result);
});
