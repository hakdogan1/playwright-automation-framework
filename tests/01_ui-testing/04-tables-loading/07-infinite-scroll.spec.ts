// https://qapractice.hakdogan.com/ui-testing/infinite-scroll/

import { test, expect, tc } from '../../../fixtures';
import { INFINITE } from '../../../data/01_ui-testing/04-tables-loading/infinite-scroll.data';
import { logVerified } from '../../../utils/log';

const { pageSize, total, delayMs, thresholdPx } = INFINITE;

// Open the Infinite Scroll page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ infiniteScrollPage }) => {
  await infiniteScrollPage.goto();
});

// Positive: a new page shows the first 12 items
test('the first page shows 12 items and no loader', { tag: '@smoke', annotation: tc('TC-INF-001') }, async ({ infiniteScrollPage }) => {
  // Check the first and the last item, and that nothing is loading
  await expect(infiniteScrollPage.items).toHaveCount(pageSize);
  await expect(infiniteScrollPage.item(0)).toHaveText(INFINITE.item(0));
  await expect(infiniteScrollPage.item(pageSize - 1)).toHaveText(INFINITE.item(pageSize - 1));
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await expect(infiniteScrollPage.end).toHaveCount(0);
  await logVerified('last item', infiniteScrollPage.items.last());
});

// Positive: scrolling to the bottom loads 12 more items
test('scrolling to the bottom shows the loader and appends the next 12 items after 350 ms', { tag: '@smoke', annotation: tc('TC-INF-002') }, async ({ infiniteScrollPage }) => {
  // Scroll to the bottom of the list
  await infiniteScrollPage.scrollToGap(0);

  // Check that the page says that it is loading
  await expect(infiniteScrollPage.loader).toHaveText(INFINITE.loader);

  // Move the clock to just before the new items
  await infiniteScrollPage.advance(delayMs - 1);

  // Check that there are still 12 items
  await expect(infiniteScrollPage.loader).toBeVisible();
  await expect(infiniteScrollPage.items).toHaveCount(pageSize);

  // Move the clock a little more
  await infiniteScrollPage.advance(1);

  // Check that there are 24 items
  await expect(infiniteScrollPage.items).toHaveCount(2 * pageSize);
  await expect(infiniteScrollPage.item(2 * pageSize - 1)).toHaveText(INFINITE.item(2 * pageSize - 1));
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await logVerified('last item', infiniteScrollPage.items.last());
});

// Positive: the list ends after 60 items
test('loading continues to 60 items and then shows "End of stream"', { tag: '@functional', annotation: tc('TC-INF-003') }, async ({ infiniteScrollPage }) => {
  for (let loaded = 2 * pageSize; loaded <= total; loaded += pageSize) {
    // Scroll to the bottom again and again: 12 more items each time
    await infiniteScrollPage.scrollToGap(0);
    await expect(infiniteScrollPage.loader).toBeVisible();
    await infiniteScrollPage.advance(delayMs);
    await expect(infiniteScrollPage.items).toHaveCount(loaded);
  }

  // Check the last item and the end message
  await expect(infiniteScrollPage.item(total - 1)).toHaveText(INFINITE.item(total - 1));
  await expect(infiniteScrollPage.end).toBeVisible();
  await logVerified('last item', infiniteScrollPage.items.last());
});

// Edge case: new items load at 24 px from the bottom, but not at 25 px
test('a load starts at 24 px from the bottom, not at 25 px', { tag: '@edge', annotation: tc('TC-INF-004') }, async ({ infiniteScrollPage }) => {
  // Scroll to 25 px from the bottom: nothing loads
  await infiniteScrollPage.scrollToGap(thresholdPx + 1);
  await infiniteScrollPage.advance(delayMs);

  // Scroll to 24 px from the bottom: the page is loading
  await infiniteScrollPage.scrollToGap(thresholdPx);

  // Check that only 12 items were added (36 items would mean that 25 px loaded too)
  await expect(infiniteScrollPage.loader).toBeVisible();
  await infiniteScrollPage.advance(delayMs);
  await expect(infiniteScrollPage.items).toHaveCount(2 * pageSize);
  await logVerified('last item', infiniteScrollPage.items.last());
});

// Negative: scrolling again while loading does not load twice
test('scrolling again while a page is loading does not load twice', { tag: '@negative', annotation: tc('TC-INF-005') }, async ({ infiniteScrollPage }) => {
  // Scroll to the bottom
  await infiniteScrollPage.scrollToGap(0);
  await expect(infiniteScrollPage.loader).toBeVisible();

  // Scroll up and back to the bottom while loading
  await infiniteScrollPage.scrollToGap(100);
  await infiniteScrollPage.scrollToGap(0);

  // Check that only 12 items were added
  await infiniteScrollPage.advance(delayMs);
  await expect(infiniteScrollPage.items).toHaveCount(2 * pageSize);
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await logVerified('last item', infiniteScrollPage.items.last());
});

// Edge case: nothing more loads after the end of the list
test('after the end of the stream, scrolling loads nothing more', { tag: '@edge', annotation: tc('TC-INF-006') }, async ({ infiniteScrollPage }) => {
  // Load all 60 items
  for (let loaded = 2 * pageSize; loaded <= total; loaded += pageSize) {
    await infiniteScrollPage.scrollToGap(0);
    await expect(infiniteScrollPage.loader).toBeVisible();
    await infiniteScrollPage.advance(delayMs);
    await expect(infiniteScrollPage.items).toHaveCount(loaded);
  }
  await expect(infiniteScrollPage.end).toBeVisible();

  // Scroll up and back to the bottom, then wait
  await infiniteScrollPage.scrollToGap(100);
  await infiniteScrollPage.scrollToGap(0);
  await infiniteScrollPage.advance(delayMs * 3);

  // Check that there are still 60 items
  await expect(infiniteScrollPage.loader).toHaveCount(0);
  await expect(infiniteScrollPage.items).toHaveCount(total);
  await expect(infiniteScrollPage.end).toBeVisible();
  await logVerified('last item', infiniteScrollPage.items.last());
});
