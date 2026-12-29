// https://qapractice.hakdogan.com/ui-testing/lazy-load/

import { test, expect, tc } from '../../../fixtures';
import { LAZY } from '../../../data/01_ui-testing/04-tables-loading/lazy-load.data';
import { logVerified } from '../../../utils/log';

// Open the Lazy Loaded Elements page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ lazyLoadPage }) => {
  await lazyLoadPage.goto();
});

// Positive: a user sees the panel after loading
test('user sees the panel after loading', { tag: '@smoke', annotation: tc('TC-LZY-002') }, async ({ lazyLoadPage }) => {
  // Click "Mount lazy panel" and check that there is no panel yet
  await lazyLoadPage.trigger.click();
  await expect(lazyLoadPage.trigger).toHaveText(LAZY.busy);
  await expect(lazyLoadPage.panel).toHaveCount(0);

  // Move the clock to the end of the loading
  await lazyLoadPage.advance(LAZY.delayMs);

  // Check that the panel shows
  await expect(lazyLoadPage.panel).toBeVisible();
  await expect(lazyLoadPage.panel).toContainText(LAZY.title);
  await logVerified('panel', lazyLoadPage.panel);
});
