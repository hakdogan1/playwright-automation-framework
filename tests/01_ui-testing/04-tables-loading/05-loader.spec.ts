// https://qapractice.hakdogan.com/ui-testing/loader/

import { test, expect, tc } from '../../../fixtures';
import { LOADER } from '../../../data/01_ui-testing/04-tables-loading/loader.data';
import { logVerified } from '../../../utils/log';

// Open the Loader page before each test. The clock is stopped, so the test controls the time
test.beforeEach(async ({ loaderPage }) => {
  await loaderPage.goto();
});

// Positive: the page shows that it is loading
test('"Load metrics" shows a busy, disabled button and a status spinner', { tag: '@smoke', annotation: tc('TC-LDR-001') }, async ({ loaderPage }) => {
  // Check that nothing is loading yet
  await expect(loaderPage.trigger).toHaveText(LOADER.idle);
  await expect(loaderPage.trigger).toBeEnabled();
  await expect(loaderPage.spinner).toHaveCount(0);
  await expect(loaderPage.card).toHaveCount(0);

  // Press "Load metrics"
  await loaderPage.trigger.click();

  // Check that the button is off and the page says that it is loading
  await expect(loaderPage.trigger).toHaveText(LOADER.busy);
  await expect(loaderPage.trigger).toBeDisabled();
  await expect(loaderPage.spinner).toHaveText(LOADER.spinner);
  await expect(loaderPage.spinner).toHaveAttribute('aria-live', 'polite');
  await expect(loaderPage.card).toHaveCount(0);
  await logVerified('message', loaderPage.spinner);
});

// Positive: the result shows after 1.6 seconds
test('the metrics appear exactly after 1600 ms', { tag: '@functional', annotation: tc('TC-LDR-002') }, async ({ loaderPage }) => {
  // Press "Load metrics"
  await loaderPage.trigger.click();

  // Move the clock to just before the result
  await loaderPage.advance(LOADER.delayMs - 1);

  // Check that the page is still loading
  await expect(loaderPage.spinner).toBeVisible();
  await expect(loaderPage.card).toHaveCount(0);

  // Move the clock a little more
  await loaderPage.advance(1);

  // Check that every number shows and the button is on again
  await expect(loaderPage.card).toBeVisible();
  for (const m of LOADER.metrics) await expect(loaderPage.metric(m.label), m.label).toHaveText(m.value);
  await expect(loaderPage.spinner).toHaveCount(0);
  await expect(loaderPage.trigger).toHaveText(LOADER.idle);
  await expect(loaderPage.trigger).toBeEnabled();
  await logVerified('result', loaderPage.card);
});

// Positive: a user can load the result again
test('loading again replaces the metrics with the spinner until the new result', { tag: '@functional', annotation: tc('TC-LDR-003') }, async ({ loaderPage }) => {
  // Load the result
  await loaderPage.trigger.click();
  await loaderPage.advance(LOADER.delayMs);
  await expect(loaderPage.card).toBeVisible();

  // Press "Load metrics" again
  await loaderPage.trigger.click();

  // Check that the old result is gone and the page is loading
  await expect(loaderPage.card).toHaveCount(0);
  await expect(loaderPage.spinner).toBeVisible();

  // Move the clock forward
  await loaderPage.advance(LOADER.delayMs);

  // Check that the new result shows
  await expect(loaderPage.card).toBeVisible();
  await expect(loaderPage.spinner).toHaveCount(0);
  await logVerified('result', loaderPage.card);
});

// Negative: the page shows an error when the service does not answer
test('"Force error" shows the service error without metrics or spinner', { tag: '@negative', annotation: tc('TC-LDR-004') }, async ({ loaderPage }) => {
  // Press "Force error"
  await loaderPage.forceError.click();

  // Check that only the error shows
  await expect(loaderPage.error).toHaveText(LOADER.error);
  await expect(loaderPage.card).toHaveCount(0);
  await expect(loaderPage.spinner).toHaveCount(0);
  await expect(loaderPage.trigger).toBeEnabled();
  await logVerified('error', loaderPage.error);
});

// Negative: a user can load the result after an error
test('loading after an error clears the error and shows the metrics', { tag: '@negative', annotation: tc('TC-LDR-005') }, async ({ loaderPage }) => {
  // Press "Force error"
  await loaderPage.forceError.click();
  await expect(loaderPage.error).toBeVisible();

  // Press "Load metrics"
  await loaderPage.trigger.click();

  // Check that the error is gone and the page is loading
  await expect(loaderPage.error).toHaveCount(0);
  await expect(loaderPage.spinner).toBeVisible();

  // Move the clock forward
  await loaderPage.advance(LOADER.delayMs);

  // Check that the result shows
  await expect(loaderPage.card).toBeVisible();
  await expect(loaderPage.error).toHaveCount(0);
  await logVerified('result', loaderPage.card);
});

// Edge case: an error replaces the old result
test('"Force error" after loaded metrics replaces them with the error', { tag: '@edge', annotation: tc('TC-LDR-006') }, async ({ loaderPage }) => {
  // Load the result
  await loaderPage.trigger.click();
  await loaderPage.advance(LOADER.delayMs);
  await expect(loaderPage.card).toBeVisible();

  // Press "Force error"
  await loaderPage.forceError.click();

  // Check that only the error shows
  await expect(loaderPage.card).toHaveCount(0);
  await expect(loaderPage.error).toHaveText(LOADER.error);
  await logVerified('error', loaderPage.error);
});
