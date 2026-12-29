// https://qapractice.hakdogan.com/ui-testing/loader/

import { test, expect, tc } from '../../../fixtures';
import { LOADER } from '../../../data/01_ui-testing/04-tables-loading/loader.data';
import { logVerified } from '../../../utils/log';

// Open the Loader / Spinner page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ loaderPage }) => {
  await loaderPage.goto();
});

// Positive: a user sees the numbers after loading
test('user sees the numbers after loading', { tag: '@smoke', annotation: tc('TC-LDR-002') }, async ({ loaderPage }) => {
  // Click "Load metrics" and check that the page is loading
  await loaderPage.trigger.click();
  await expect(loaderPage.trigger).toBeDisabled();
  await expect(loaderPage.spinner).toHaveText(LOADER.spinner);

  // Move the clock to the end of the loading
  await loaderPage.advance(LOADER.delayMs);

  // Check that the numbers show and the loading text is gone
  for (const metric of LOADER.metrics) await expect(loaderPage.metric(metric.label)).toHaveText(metric.value);
  await expect(loaderPage.spinner).toHaveCount(0);
  await expect(loaderPage.trigger).toBeEnabled();
  await logVerified('MTTR', loaderPage.metric('MTTR'));
});

// Negative: a user sees an error when the service does not answer
test('user sees an error when the service does not answer', { tag: '@negative', annotation: tc('TC-LDR-004') }, async ({ loaderPage }) => {
  // Click "Force error"
  await loaderPage.forceError.click();

  // Check that the error shows and there are no numbers
  await expect(loaderPage.error).toHaveText(LOADER.error);
  await expect(loaderPage.card).toHaveCount(0);
  await logVerified('error', loaderPage.error);
});
