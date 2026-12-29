// https://qapractice.hakdogan.com/ui-testing/iframes/

import { test, expect, tc } from '../../../fixtures';
import { FRAME_COUNTER } from '../../../data/01_ui-testing/07-tabs-frames/iframes.data';
import { logVerified } from '../../../utils/log';

// Open the Iframes page before each test
test.beforeEach(async ({ iframesPage }) => {
  await iframesPage.goto();
});

// Positive: a user can send a message from a frame
test('user can send a message from a frame', { tag: '@smoke', annotation: tc('TC-IFR-004') }, async ({ iframesPage }) => {
  // Check that there is no message yet
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(0));

  // Type a message in the frame and click "Send message"
  await iframesPage.messageInput.fill('Checkout page shows a blank total');
  await iframesPage.sendButton.click();

  // Check that the page got one message
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));
  await logVerified('counter', iframesPage.counter);
});

// Negative: Enter does not send the message
test('Enter does not send the message', { tag: '@negative', annotation: tc('TC-IFR-006') }, async ({ iframesPage }) => {
  // Type a message in the frame and press Enter
  await iframesPage.messageInput.fill('Checkout page shows a blank total');
  await iframesPage.messageInput.press('Enter');

  // Check that the page got no message
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(0));

  // Click "Send message": the page got one message, not two
  await iframesPage.sendButton.click();
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));
  await logVerified('counter', iframesPage.counter);
});
