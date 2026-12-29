// https://qapractice.hakdogan.com/ui-testing/infinite-scroll/

import { test, expect, tc } from '../../../fixtures';
import { INFINITE } from '../../../data/01_ui-testing/04-tables-loading/infinite-scroll.data';
import { logVerified } from '../../../utils/log';

// Open the Infinite Scroll page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ infiniteScrollPage }) => {
  await infiniteScrollPage.goto();
});

// Positive: a user gets 12 more items at the bottom of the list
test('user gets 12 more items at the bottom of the list', { tag: '@smoke', annotation: tc('TC-INF-002') }, async ({ infiniteScrollPage }) => {
  // Check that the list has 12 items
  await expect(infiniteScrollPage.items).toHaveCount(12);

  // Scroll to the bottom and move the clock to the end of the loading
  await infiniteScrollPage.scrollToGap(0);
  await expect(infiniteScrollPage.loader).toBeVisible();
  await infiniteScrollPage.advance(INFINITE.delayMs);

  // Check that the list has 24 items
  await expect(infiniteScrollPage.items).toHaveCount(24);
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await logVerified('last item', infiniteScrollPage.item(23));
});

// Negative: scrolling again while loading does not load twice
test('scrolling again while loading does not load twice', { tag: '@negative', annotation: tc('TC-INF-005') }, async ({ infiniteScrollPage }) => {
  // Scroll to the bottom
  await infiniteScrollPage.scrollToGap(0);
  await expect(infiniteScrollPage.loader).toBeVisible();

  // Scroll up and back to the bottom while the list is loading
  await infiniteScrollPage.scrollToGap(100);
  await infiniteScrollPage.scrollToGap(0);
  await infiniteScrollPage.advance(INFINITE.delayMs);

  // Check that the list has 24 items, not 36
  await expect(infiniteScrollPage.items).toHaveCount(24);
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await logVerified('last item', infiniteScrollPage.item(23));
});

// Edge case: the list ends after 60 items
test('list ends after 60 items', { tag: '@edge', annotation: tc('TC-INF-003') }, async ({ infiniteScrollPage }) => {
  // Scroll to the bottom four times: 12 more items each time
  for (const count of [24, 36, 48, 60]) {
    await infiniteScrollPage.scrollToGap(0);
    await infiniteScrollPage.advance(INFINITE.delayMs);
    await expect(infiniteScrollPage.items).toHaveCount(count);
  }

  // Check the end message
  await expect(infiniteScrollPage.end).toBeVisible();
  await logVerified('message', infiniteScrollPage.end);
});
