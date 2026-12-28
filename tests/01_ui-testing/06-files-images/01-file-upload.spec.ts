// https://qapractice.hakdogan.com/ui-testing/file-upload/

import { test, expect, tc } from '../../../fixtures';
import { UPLOAD_CAP_BYTES, UPLOAD_TEXT } from '../../../data/01_ui-testing/06-files-images/file-upload.data';
import { SYNTHETIC_IMAGES, jpegFile, otherPngFile, pdfFile, pngFile, pngOfSize, textFile } from '../../../data/synthetic-files';
import { logVerified } from '../../../utils/log';

// Open the File Upload page before each test
test.beforeEach(async ({ fileUploadPage }) => {
  await fileUploadPage.goto();
});

// Positive: a user can choose a PNG picture, and it stays in the browser
test('a valid PNG is accepted and previewed without being sent anywhere', { tag: '@smoke', annotation: tc('TC-UPL-001') }, async ({ fileUploadPage, page }) => {
  // Collect every request that sends data. Reading files (GET) does not count
  const sent: string[] = [];
  page.on('request', (request) => {
    if (!['GET', 'HEAD'].includes(request.method()) || request.postDataBuffer()) sent.push(`${request.method()} ${request.url()}`);
  });

  // Check that there is no file yet
  await expect(fileUploadPage.fileName).toHaveText(UPLOAD_TEXT.noFile);
  await expect(fileUploadPage.preview).toHaveCount(0);

  // Choose a 1×1 PNG
  await fileUploadPage.choose(pngFile());

  // Check the file name and the picture
  await expect(fileUploadPage.fileName).toHaveText('qa-avatar.png');
  await expect(fileUploadPage.error).toHaveCount(0);
  await expect(fileUploadPage.preview).toHaveAttribute('src', /^blob:/);
  await expect(fileUploadPage.preview).toHaveAttribute('alt', UPLOAD_TEXT.previewAlt);
  await expect(fileUploadPage.previewReady).toBeVisible();
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.png1x1);

  // Check that nothing was sent to a server
  expect(sent, 'no request writes or carries a body: the file stays in the browser').toEqual([]);
  await logVerified('file name', fileUploadPage.fileName);
});

// Positive: a user can choose a JPEG picture
test('a valid JPEG is accepted and previewed', { tag: '@functional', annotation: tc('TC-UPL-002') }, async ({ fileUploadPage }) => {
  // Choose a 3×2 JPEG
  await fileUploadPage.choose(jpegFile());

  // Check the file name and the picture
  await expect(fileUploadPage.fileName).toHaveText('qa-avatar.jpg');
  await expect(fileUploadPage.error).toHaveCount(0);
  await expect(fileUploadPage.preview).toHaveAttribute('src', /^blob:/);
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.jpeg3x2);
  await logVerified('file name', fileUploadPage.fileName);
});

for (const [row, file] of [textFile(), pdfFile()].entries()) {
  // Negative: a user cannot choose a text or PDF file
  test(`unsupported type #${row + 1} (${file.mimeType}) is rejected without a preview`, { tag: '@negative', annotation: tc('TC-UPL-003') }, async ({ fileUploadPage }) => {
    // Choose the file
    await fileUploadPage.choose(file);

    // Check the error, and that there is no picture
    await expect(fileUploadPage.error).toHaveText(UPLOAD_TEXT.unsupportedType);
    await expect(fileUploadPage.fileName).toHaveText(file.name);
    await expect(fileUploadPage.preview).toHaveCount(0);
    await expect(fileUploadPage.previewReady).toHaveCount(0);
    await logVerified('error', fileUploadPage.error);
  });
}

// Edge case: a picture of exactly 1 MB is not too big
test('an image of exactly 1,048,576 bytes is accepted', { tag: '@edge', annotation: tc('TC-UPL-004') }, async ({ fileUploadPage }) => {
  const file = pngOfSize(UPLOAD_CAP_BYTES);

  // Choose the picture
  await fileUploadPage.choose(file);

  // Check that the picture shows and there is no error
  expect((await fileUploadPage.selectedFile())?.size).toBe(UPLOAD_CAP_BYTES);
  await expect(fileUploadPage.error).toHaveCount(0);
  await expect(fileUploadPage.preview).toHaveAttribute('src', /^blob:/);
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.png1x1);
  await logVerified('file name', fileUploadPage.fileName);
});

// Negative: a picture that is one byte over 1 MB is too big
test('an image of 1,048,577 bytes is rejected as too large', { tag: '@negative', annotation: tc('TC-UPL-005') }, async ({ fileUploadPage }) => {
  const file = pngOfSize(UPLOAD_CAP_BYTES + 1);

  // Choose the picture
  await fileUploadPage.choose(file);

  // Check the error, and that there is no picture
  expect((await fileUploadPage.selectedFile())?.size).toBe(UPLOAD_CAP_BYTES + 1);
  await expect(fileUploadPage.error).toHaveText(UPLOAD_TEXT.tooLarge);
  await expect(fileUploadPage.fileName).toHaveText(file.name);
  await expect(fileUploadPage.preview).toHaveCount(0);
  await logVerified('error', fileUploadPage.error);
});

// Positive: a user can choose a correct file after a wrong one
test('choosing a valid file after a rejected one clears the error and shows the preview', { tag: '@functional', annotation: tc('TC-UPL-006') }, async ({ fileUploadPage }) => {
  // Choose a text file
  await fileUploadPage.choose(textFile());

  // Check the error
  await expect(fileUploadPage.error).toHaveText(UPLOAD_TEXT.unsupportedType);

  // Choose a valid PNG
  await fileUploadPage.choose(pngFile());

  // Check that the error is gone and the picture shows
  await expect(fileUploadPage.error).toHaveCount(0);
  await expect(fileUploadPage.fileName).toHaveText('qa-avatar.png');
  await expect(fileUploadPage.previewReady).toBeVisible();
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.png1x1);
  await logVerified('file name', fileUploadPage.fileName);
});

// Edge case: a new picture replaces the old one
test('choosing another image replaces the preview', { tag: '@edge', annotation: tc('TC-UPL-007') }, async ({ fileUploadPage }) => {
  // Choose a 1×1 PNG
  await fileUploadPage.choose(pngFile());

  // Check the picture and remember its address
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.png1x1);
  const firstSrc = await fileUploadPage.preview.getAttribute('src');

  // Choose a 2×2 PNG
  await fileUploadPage.choose(otherPngFile());

  // Check that only the new picture shows
  await expect(fileUploadPage.fileName).toHaveText('qa-avatar-2.png');
  await expect(fileUploadPage.preview).not.toHaveAttribute('src', firstSrc ?? '');
  expect(await fileUploadPage.previewSize()).toEqual(SYNTHETIC_IMAGES.png2x2);
  await expect(fileUploadPage.preview).toHaveCount(1);
  await expect(fileUploadPage.error).toHaveCount(0);
  await logVerified('file name', fileUploadPage.fileName);
});

// The files and the result we expect (an empty list means no error)
const RESULT_ROWS = [
  { key: 'png', file: pngFile(), errors: [], previews: 1 },
  { key: 'jpeg', file: jpegFile(), errors: [], previews: 1 },
  { key: 'txt', file: textFile(), errors: [UPLOAD_TEXT.unsupportedType], previews: 0 },
  { key: 'pdf', file: pdfFile(), errors: [UPLOAD_TEXT.unsupportedType], previews: 0 },
  { key: 'oversize', file: pngOfSize(UPLOAD_CAP_BYTES + 1), errors: [UPLOAD_TEXT.tooLarge], previews: 0 },
];

for (const row of RESULT_ROWS) {
  // Positive and negative: the page gets the right name, type and size of every file
  test(`row ${row.key}: the app receives the exact name, MIME type and size and reports the right result`, { tag: '@functional', annotation: tc('TC-UPL-008') }, async ({ fileUploadPage }) => {
    // Choose the file
    await fileUploadPage.choose(row.file);

    // Check the file, the errors (an empty list means no error) and the picture
    expect(await fileUploadPage.selectedFile()).toEqual({ name: row.file.name, type: row.file.mimeType, size: row.file.buffer.length });
    await expect(fileUploadPage.fileName).toHaveText(row.file.name);
    await expect(fileUploadPage.error).toHaveText(row.errors);
    await expect(fileUploadPage.preview).toHaveCount(row.previews);
    await logVerified('file name', fileUploadPage.fileName);
  });
}
