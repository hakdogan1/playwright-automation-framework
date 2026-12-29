// https://qapractice.hakdogan.com/ui-testing/frames/

import { test, expect, tc } from '../../../fixtures';
import { FRAME_SCENARIOS } from '../../../data/01_ui-testing/07-tabs-frames/frames.data';
import { logVerified } from '../../../utils/log';

// Open the Frames page before each test
test.beforeEach(async ({ framesPage }) => {
  await framesPage.goto();
});

// Positive: a user can click a button inside a frame
test('user can click a button inside a frame', { tag: '@smoke', annotation: tc('TC-FRS-002') }, async ({ framesPage }) => {
  // Open the scenario and click "Send" inside the frame
  await framesPage.openScenario(FRAME_SCENARIOS.simpleFrame);
  await framesPage.simpleSend.click();

  // Check the text in the frame and the text on the page
  await expect(framesPage.simpleStatus).toHaveText('Message sent');
  await expect(framesPage.result(FRAME_SCENARIOS.simpleFrame)).toHaveText('Parent received: Message sent');
  await logVerified('result', framesPage.result(FRAME_SCENARIOS.simpleFrame));
});

// Positive: a user can send a form that is in a frame inside another frame
test('user can send a form that is in a frame inside another frame', { tag: '@functional', annotation: tc('TC-FRS-003') }, async ({ framesPage }) => {
  // Open the scenario, type a message and send it
  await framesPage.openScenario(FRAME_SCENARIOS.nestedFrames);
  await framesPage.nestedMessage.fill('Hello from the inner frame');
  await framesPage.nestedSubmit.click();

  // Check that the page got the message once
  await expect(framesPage.nestedCounter).toHaveText('Messages received: 1');
  await expect(framesPage.nestedLast).toContainText('Hello from the inner frame');
  await logVerified('message', framesPage.nestedLast);
});

// Positive: a user can click a button inside a shadow root
test('user can click a button inside a shadow root', { tag: '@functional', annotation: tc('TC-FRS-004') }, async ({ framesPage }) => {
  // Open the scenario and click "Increment"
  await framesPage.openScenario(FRAME_SCENARIOS.openShadow);
  await framesPage.shadowIncrement.click();

  // Check the counter
  await expect(framesPage.shadowCount).toHaveText('count: 1');
  await logVerified('counter', framesPage.shadowCount);
});
