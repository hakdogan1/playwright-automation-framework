// https://qapractice.hakdogan.com/ui-testing/file-upload/

import { test, expect, tc } from '../../../fixtures';
import { UPLOAD_CAP_BYTES, UPLOAD_TEXT } from '../../../data/01_ui-testing/06-files-images/file-upload.data';
import { pdfFile, pngFile, pngOfSize } from '../../../data/synthetic-files';
import { logVerified } from '../../../utils/log';

// Open the File Upload page before each test
test.beforeEach(async ({ fileUploadPage }) => {
  await fileUploadPage.goto();
});

// Positive: a user can choose a PNG picture
test('user can choose a PNG picture', { tag: '@smoke', annotation: tc('TC-UPL-001') }, async ({ fileUploadPage }) => {
  // Choose a PNG picture
  await fileUploadPage.choose(pngFile());

  // Check the file name and the picture
  await expect(fileUploadPage.fileName).toHaveText('qa-avatar.png');
  await expect(fileUploadPage.preview).toBeVisible();
  await expect(fileUploadPage.error).toHaveCount(0);
  await logVerified('file name', fileUploadPage.fileName);
});

// Negative: a user cannot choose a PDF file
test('user cannot choose a PDF file', { tag: '@negative', annotation: tc('TC-UPL-003') }, async ({ fileUploadPage }) => {
  // Choose a PDF file
  await fileUploadPage.choose(pdfFile());

  // Check the error, and that there is no picture
  await expect(fileUploadPage.error).toHaveText(UPLOAD_TEXT.unsupportedType);
  await expect(fileUploadPage.preview).toHaveCount(0);
  await logVerified('error', fileUploadPage.error);
});

// Negative: a user cannot choose a picture that is too big
test('user cannot choose a picture that is too big', { tag: '@negative', annotation: tc('TC-UPL-005') }, async ({ fileUploadPage }) => {
  // Choose a picture that is one byte over 1 MB
  await fileUploadPage.choose(pngOfSize(UPLOAD_CAP_BYTES + 1));

  // Check the error, and that there is no picture
  await expect(fileUploadPage.error).toHaveText(UPLOAD_TEXT.tooLarge);
  await expect(fileUploadPage.preview).toHaveCount(0);
  await logVerified('error', fileUploadPage.error);
});
