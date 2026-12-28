// https://qapractice.hakdogan.com/ui-testing/lazy-load/

import { test, expect, tc } from '../../../fixtures';
import { LAZY } from '../../../data/01_ui-testing/04-tables-loading/lazy-load.data';
import { logVerified } from '../../../utils/log';

// Open the Lazy Load page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ lazyLoadPage }) => {
  await lazyLoadPage.goto();
});

// Positive: the page shows that it is loading
test('the trigger switches to "Loading…" and nothing is mounted yet', { tag: '@smoke', annotation: tc('TC-LZY-001') }, async ({ lazyLoadPage }) => {
  // Check that there is no panel yet
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.idle);
  await expect(lazyLoadPage.panel).toHaveCount(0);

  // Press "Mount lazy panel"
  await lazyLoadPage.trigger.click();

  // Check that the button says "Loading…" and there is still no panel
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.busy);
  await expect(lazyLoadPage.panel).toHaveCount(0);
  await logVerified('button', lazyLoadPage.trigger);
});

// Positive: the panel shows after 1.2 seconds
test('the panel is mounted exactly after 1200 ms', { tag: '@functional', annotation: tc('TC-LZY-002') }, async ({ lazyLoadPage }) => {
  // Press "Mount lazy panel"
  await lazyLoadPage.trigger.click();

  // Move the clock to just before the panel
  await lazyLoadPage.advance(LAZY.delayMs - 1);

  // Check that there is no panel yet
  await expect(lazyLoadPage.panel).toHaveCount(0);
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.busy);

  // Move the clock a little more
  await lazyLoadPage.advance(1);

  // Check that the panel shows
  await expect(lazyLoadPage.panel).toBeVisible();
  await expect(lazyLoadPage.panel.getByText(LAZY.title, { exact: true })).toBeVisible();
  await expect(lazyLoadPage.panel).toContainText('Mounted after a ~1.2s delay.');
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.idle);
  await logVerified('panel', lazyLoadPage.panel);
});

// Edge case: a second click shows the panel only once
test('triggering again after the panel is shown mounts it again, once', { tag: '@edge', annotation: tc('TC-LZY-003') }, async ({ lazyLoadPage }) => {
  // Load the panel
  await lazyLoadPage.trigger.click();
  await lazyLoadPage.advance(LAZY.delayMs);
  await expect(lazyLoadPage.panel).toBeVisible();

  // Press the trigger again
  await lazyLoadPage.trigger.click();

  // Check that the page is loading again
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.busy);

  // Move the clock forward and let the animations finish
  await lazyLoadPage.advance(LAZY.delayMs);
  await lazyLoadPage.resumeRealTime();

  // Check that there is only one panel
  await expect(lazyLoadPage.panel).toHaveCount(1);
  await expect(lazyLoadPage.panel).toBeVisible();
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.idle);
  await logVerified('panel', lazyLoadPage.panel);
});
