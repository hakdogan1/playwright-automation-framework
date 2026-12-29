// https://qapractice.hakdogan.com/ui-testing/shadow-dom/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Shadow DOM page before each test
test.beforeEach(async ({ shadowDomPage }) => {
  await shadowDomPage.goto();
});

// Positive: every click adds one to the counter
test('every click adds one to the counter', { tag: '@smoke', annotation: tc('TC-SHD-002') }, async ({ shadowDomPage }) => {
  // Check that the counter is 0
  await expect(shadowDomPage.counter).toHaveText('count: 0');

  // Click the button inside the shadow DOM two times
  await shadowDomPage.button.click();
  await shadowDomPage.button.click();

  // Check that the counter is 2
  await expect(shadowDomPage.counter).toHaveText('count: 2');
  await logVerified('counter', shadowDomPage.counter);
});
