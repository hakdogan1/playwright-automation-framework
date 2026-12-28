// https://qapractice.hakdogan.com/ui-testing/shadow-dom/

import { test, expect, tc } from '../../../fixtures';
import { SHADOW } from '../../../data/01_ui-testing/07-tabs-frames/shadow-dom.data';
import { logVerified } from '../../../utils/log';

// Open the Shadow DOM page before each test
test.beforeEach(async ({ shadowDomPage }) => {
  await shadowDomPage.goto();
});

// Positive: a test can find the button inside the shadow DOM
test('the button and the counter inside the shadow root are reachable', { tag: '@smoke', annotation: tc('TC-SHD-001') }, async ({ shadowDomPage }) => {
  // Check the button and the counter
  await expect(shadowDomPage.button).toBeVisible();
  await expect(shadowDomPage.button).toBeEnabled();
  await expect(shadowDomPage.counter).toHaveText(SHADOW.counter(0));
  await logVerified('counter', shadowDomPage.counter);
});

// Positive: every click adds one to the counter
test('each click increments the counter', { tag: '@functional', annotation: tc('TC-SHD-002') }, async ({ shadowDomPage }) => {
  for (const n of [1, 2, 3]) {
    // Click three times: the counter goes up each time
    await shadowDomPage.button.click();

    await expect(shadowDomPage.counter).toHaveText(SHADOW.counter(n));
  }
  await logVerified('counter', shadowDomPage.counter);
});

// Positive: a user can press the button with the keyboard
test('the keyboard activates the shadow button too', { tag: '@functional', annotation: tc('TC-SHD-003') }, async ({ shadowDomPage }) => {
  // Focus the button and press Enter, then Space
  await shadowDomPage.button.focus();
  await shadowDomPage.button.press('Enter');
  await shadowDomPage.button.press(' ');

  // Check that the counter is 2
  await expect(shadowDomPage.counter).toHaveText(SHADOW.counter(2));
  await logVerified('counter', shadowDomPage.counter);
});

// Edge case: the button is only inside the shadow DOM
test('the elements live only in one open shadow root, not in the light DOM', { tag: '@edge', annotation: tc('TC-SHD-004') }, async ({ shadowDomPage, page }) => {
  // Check that the normal page does not have the button
  expect(await page.evaluate(() => document.querySelectorAll('[data-testid="shadow-button"], [data-testid="shadow-counter"]').length), 'light DOM matches').toBe(0);
  expect(await shadowDomPage.host.evaluate((el) => el.shadowRoot?.mode), 'shadow root mode').toBe('open');
  expect(await shadowDomPage.host.evaluate((el) => el.shadowRoot?.querySelectorAll('button').length), 'buttons in the shadow root').toBe(1);
  await expect(shadowDomPage.button).toHaveCount(1);
  await logVerified('counter', shadowDomPage.counter);
});
