// https://qapractice.hakdogan.com/ui-testing/iframes/

import type { Request } from '@playwright/test';
import { test, expect, tc } from '../../../fixtures';
import { FRAMES, FRAME_COUNTER, MESSAGES, SITE_CONTENT, SUPPORT_FORM } from '../../../data/01_ui-testing/07-tabs-frames/iframes.data';
import { logVerified } from '../../../utils/log';

// Open the Iframes page before each test
test.beforeEach(async ({ iframesPage }) => {
  await iframesPage.goto();
});

// Positive: both frames show their content
test('both frames render their documents and the parent counter starts at 0', { tag: '@smoke', annotation: tc('TC-IFR-001') }, async ({ iframesPage }) => {
  // Check the two frames, and that the counter is 0
  await expect(iframesPage.siteFrameElement).toHaveAttribute('title', FRAMES.site.title);
  await expect(iframesPage.supportFrameElement).toHaveAttribute('title', FRAMES.support.title);
  await expect(iframesPage.site.getByRole('heading', { level: 1, name: SITE_CONTENT.heading, exact: true })).toBeVisible();
  await expect(iframesPage.support.getByText(SUPPORT_FORM.intro, { exact: true })).toBeVisible();
  await expect(iframesPage.messageInput).toBeEditable();
  await expect(iframesPage.sendButton).toBeEnabled();
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(0));
  await logVerified('counter', iframesPage.counter);
});

// Positive: a test finds the content of a frame only inside this frame
test('frame content is reachable only through its frame, not from the parent document', { tag: '@functional', annotation: tc('TC-IFR-002') }, async ({ iframesPage, page }) => {
  // Check that the content is in its frame
  await expect(iframesPage.site.getByText(SITE_CONTENT.heading, { exact: true })).toHaveCount(1);
  await expect(iframesPage.support.getByTestId('frame-input')).toHaveCount(1);

  // Check that the page and the other frame do not have it
  await expect(page.getByText(SITE_CONTENT.heading, { exact: true }), 'site heading from the parent').toHaveCount(0);
  await expect(page.getByTestId('frame-input'), 'support input from the parent').toHaveCount(0);
  await expect(page.getByRole('button', { name: SUPPORT_FORM.send }), 'send button from the parent').toHaveCount(0);
  await expect(iframesPage.support.getByTestId('frame-counter'), 'parent counter from inside the frame').toHaveCount(0);
  await expect(iframesPage.site.getByTestId('frame-input'), 'support input from the site frame').toHaveCount(0);
  await logVerified('heading in the frame', iframesPage.site.getByText(SITE_CONTENT.heading, { exact: true }));
});

// Positive: the first frame shows a small web site
test('the embedded site shows its navigation, practice areas and call to action', { tag: '@functional', annotation: tc('TC-IFR-003') }, async ({ iframesPage }) => {
  // Check the menu, the cards and the button
  for (const item of SITE_CONTENT.nav) await expect(iframesPage.site.locator('nav').getByText(item, { exact: true })).toBeVisible();
  await expect(iframesPage.site.getByRole('heading', { level: 2, name: SITE_CONTENT.sectionHeading, exact: true })).toBeVisible();
  await expect(iframesPage.site.locator('.card b')).toHaveText([...SITE_CONTENT.cards]);
  await expect(iframesPage.site.getByText(SITE_CONTENT.cta, { exact: true })).toBeVisible();
  await logVerified('heading in the frame', iframesPage.site.getByRole('heading', { level: 2, name: SITE_CONTENT.sectionHeading, exact: true }));
});

// Positive: a message from the frame reaches the page
test('sending a message from the support frame increments the parent counter', { tag: '@smoke', annotation: tc('TC-IFR-004') }, async ({ iframesPage }) => {
  // Check the empty field, then listen for messages
  await expect(iframesPage.messageInput).toHaveAttribute('placeholder', SUPPORT_FORM.placeholder);
  await iframesPage.recordMessages();

  // Type a message and press "Send message"
  await iframesPage.send(MESSAGES.plain);

  // Check the counter and the message
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));
  await expect(iframesPage.messageInput, 'the frame keeps the typed text').toHaveValue(MESSAGES.plain);
  expect(await iframesPage.messages(), 'one message carrying the typed text').toEqual([MESSAGES.plain]);
  await logVerified('counter', iframesPage.counter);
});

// Positive: the page counts every message once
test('each submission is counted once', { tag: '@functional', annotation: tc('TC-IFR-005') }, async ({ iframesPage }) => {
  // Listen for messages
  await iframesPage.recordMessages();

  for (const n of [1, 2, 3]) {
    // Send three messages: the counter goes up each time
    await iframesPage.send(`${MESSAGES.plain} #${n}`);

    await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(n));
  }

  // Check that every message arrived
  expect(await iframesPage.messages()).toEqual([1, 2, 3].map((n) => `${MESSAGES.plain} #${n}`));
  await logVerified('counter', iframesPage.counter);
});

// Negative: Enter does not send the message
test('typing or pressing Enter does not send; only the button does', { tag: '@negative', annotation: tc('TC-IFR-006') }, async ({ iframesPage }) => {
  // Listen for messages
  await iframesPage.recordMessages();

  // Type a message and press Enter
  await iframesPage.messageInput.fill('typed only');
  await iframesPage.messageInput.press('Enter');

  // Change the text and press "Send message"
  await iframesPage.send('sent');

  // Check that only the second text was sent
  await expect.poll(() => iframesPage.messages()).toContain('sent');
  expect(await iframesPage.messages(), 'only the button press was sent').toEqual(['sent']);
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));
  await logVerified('counter', iframesPage.counter);
});

// Edge case: the frames do not load anything from a server
test('both frames are inline documents and load nothing over the network', { tag: '@edge', annotation: tc('TC-IFR-007') }, async ({ iframesPage, page }) => {
  // Collect every request of the page
  const requests: Request[] = [];
  const onRequest = (r: Request) => requests.push(r);
  page.on('request', onRequest);

  // Reload the page and send a message
  await iframesPage.goto();
  await iframesPage.send(MESSAGES.plain);
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));

  // Check that both frames are part of the page
  for (const element of [iframesPage.siteFrameElement, iframesPage.supportFrameElement]) {
    await expect(element).not.toHaveAttribute('src', /./);
    await expect(element).toHaveAttribute('srcdoc', /^<!doctype html>/);
    expect((await iframesPage.frameOf(element)).url()).toBe('about:srcdoc');
  }
  expect(page.frames(), 'the main frame and two child frames').toHaveLength(3);

  // Check that the frames made no request
  const frameRequests = requests.filter((r) => r.frame() !== page.mainFrame()).map((r) => r.url());
  expect(frameRequests, 'requests made by the frames').toEqual([]);
  page.off('request', onRequest);
  await logVerified('counter', iframesPage.counter);
});

// Edge case: the page reads HTML in a message as normal text
test('markup and special characters are sent as plain text', { tag: '@edge', annotation: tc('TC-IFR-008') }, async ({ iframesPage, page }) => {
  // Listen for messages
  await iframesPage.recordMessages();

  // Send a message containing markup, quotes and non-ASCII characters
  await iframesPage.send(MESSAGES.markup);

  // Check that the text is the same and no HTML was added
  await expect(iframesPage.counter).toHaveText(FRAME_COUNTER(1));
  expect(await iframesPage.messages(), 'the parent receives the exact text').toEqual([MESSAGES.markup]);
  await expect(iframesPage.messageInput).toHaveValue(MESSAGES.markup);
  for (const scope of [page, iframesPage.site, iframesPage.support]) await expect(scope.locator('#injected')).toHaveCount(0);
  await logVerified('message', iframesPage.messageInput);
});
