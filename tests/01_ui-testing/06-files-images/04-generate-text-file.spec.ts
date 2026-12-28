// https://qapractice.hakdogan.com/ui-testing/generate-text-file/

import { test, expect, tc } from '../../../fixtures';
import { TEXT_FILE } from '../../../data/01_ui-testing/06-files-images/generate-text-file.data';
import { logVerified } from '../../../utils/log';

// Open the Generate Text File page before each test
test.beforeEach(async ({ generateTextFilePage }) => {
  await generateTextFilePage.goto();
});

// Positive: a user can download the text on the page
test('the default text is downloaded exactly and the UI reports its size', { tag: '@smoke', annotation: tc('TC-TXT-001') }, async ({ generateTextFilePage }) => {
  // Check the text, and that nothing was downloaded yet
  await expect(generateTextFilePage.text).toHaveValue(TEXT_FILE.defaultText);
  await expect(generateTextFilePage.result).toHaveText(TEXT_FILE.idle);

  // Press "Generate file"
  const file = await generateTextFilePage.download();

  // Check the name, the text and the size
  expect(file.name).toBe(TEXT_FILE.name);
  expect(file.bytes.toString('utf8')).toBe(TEXT_FILE.defaultText);
  await expect(generateTextFilePage.result).toHaveText(TEXT_FILE.result(TEXT_FILE.name, Buffer.byteLength(TEXT_FILE.defaultText)));
  await logVerified('message', generateTextFilePage.result);
});

// Positive: a user can change the text before the download
test('edited multi-line text is downloaded exactly', { tag: '@functional', annotation: tc('TC-TXT-002') }, async ({ generateTextFilePage }) => {
  const text = 'Regression run 42\n- 3 failures\n\n  indented line\nno trailing newline';
  await generateTextFilePage.text.fill(text);

  // Type a text with several lines and download it
  const file = await generateTextFilePage.download();

  // Check that the file has the same text
  expect(file.bytes.toString('utf8')).toBe(text);
  await expect(generateTextFilePage.result).toHaveText(TEXT_FILE.result(TEXT_FILE.name, Buffer.byteLength(text)));
  await logVerified('message', generateTextFilePage.result);
});

// Edge case: special characters stay the same in the file
test('non-ASCII text is UTF-8 encoded and its size is counted in bytes', { tag: '@edge', annotation: tc('TC-TXT-003') }, async ({ generateTextFilePage }) => {
  // Type a text with special characters and download it
  await generateTextFilePage.text.fill(TEXT_FILE.unicode);

  const file = await generateTextFilePage.download();
  const bytes = Buffer.byteLength(TEXT_FILE.unicode, 'utf8');

  // Check the text and the size in bytes
  expect(bytes, 'the sample has more bytes than characters').toBeGreaterThan(TEXT_FILE.unicode.length);
  expect(file.bytes.toString('utf8')).toBe(TEXT_FILE.unicode);
  expect(file.bytes).toHaveLength(bytes);
  await expect(generateTextFilePage.result).toHaveText(TEXT_FILE.result(TEXT_FILE.name, bytes));
  await logVerified('message', generateTextFilePage.result);
});

// Positive: the file has the right type, and the browser deletes the download address after it
test('the Blob is text/plain, comes from a blob: URL and is revoked', { tag: '@functional', annotation: tc('TC-TXT-004') }, async ({ generateTextFilePage }) => {
  // Download the file
  const file = await generateTextFilePage.download();
  const { created } = await generateTextFilePage.objectUrls();

  // Check the type and the size, then wait until the address is deleted
  expect(file.download.url()).toMatch(/^blob:/);
  expect(created).toHaveLength(1);
  expect(created[0]!.type).toBe(TEXT_FILE.mimeType);
  expect(created[0]!.size).toBe(file.bytes.length);
  await expect.poll(async () => (await generateTextFilePage.objectUrls()).revoked, { timeout: 2_000 }).toEqual([created[0]!.url]);
  await logVerified('message', generateTextFilePage.result);
});

// Edge case: every download has the text of that moment
test('each press downloads the current text as a new file', { tag: '@edge', annotation: tc('TC-TXT-005') }, async ({ generateTextFilePage }) => {
  // Type a text and download it
  await generateTextFilePage.text.fill('first version');
  const first = await generateTextFilePage.download();

  // Change the text and generate again
  await generateTextFilePage.text.fill('second version');

  const second = await generateTextFilePage.download();

  // Check that there are two different files
  expect(first.bytes.toString('utf8')).toBe('first version');
  expect(second.bytes.toString('utf8')).toBe('second version');
  expect(await first.download.path()).not.toBe(await second.download.path());
  await expect(generateTextFilePage.result).toHaveText(TEXT_FILE.result(TEXT_FILE.name, Buffer.byteLength('second version')));
  await logVerified('message', generateTextFilePage.result);
});
