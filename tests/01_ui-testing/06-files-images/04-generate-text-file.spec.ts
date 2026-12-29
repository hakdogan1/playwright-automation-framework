// https://qapractice.hakdogan.com/ui-testing/generate-text-file/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Generate Text File page before each test
test.beforeEach(async ({ generateTextFilePage }) => {
  await generateTextFilePage.goto();
});

// Positive: a user can write a text and download it
test('user can write a text and download it', { tag: '@smoke', annotation: tc('TC-TXT-002') }, async ({ generateTextFilePage }) => {
  // Write a text and click "Generate file"
  await generateTextFilePage.text.fill('Regression run 42\n- 3 failures');
  const file = await generateTextFilePage.download();

  // Check that the file has the same text
  expect(file.name).toBe('generated-qa-notes.txt');
  expect(file.bytes.toString('utf8')).toBe('Regression run 42\n- 3 failures');
  await expect(generateTextFilePage.result).toContainText('generated-qa-notes.txt');
  await logVerified('message', generateTextFilePage.result);
});
