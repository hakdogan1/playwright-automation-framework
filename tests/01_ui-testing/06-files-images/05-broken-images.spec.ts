// https://qapractice.hakdogan.com/ui-testing/broken-images/

import { test, expect, tc } from '../../../fixtures';
import { ALL_IMAGE_BUGS_OFF, IMAGES, LAYOUT, SLOW_DELAY_MS, WRONG_ALT } from '../../../data/01_ui-testing/06-files-images/broken-images.data';
import { logVerified } from '../../../utils/log';

// Positive: a good picture shows
test('good picture shows', { tag: '@smoke', annotation: tc('TC-IMG-002') }, async ({ brokenImagesPage }) => {
  // Open the page and turn every planted bug off
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

  // Load the good picture again
  await brokenImagesPage.retryLoad(IMAGES.working.id);

  // Check that the picture shows with its text
  await expect(brokenImagesPage.status(IMAGES.working.id)).toHaveText('loaded');
  await expect(brokenImagesPage.image(IMAGES.working.id)).toBeVisible();
  await expect(brokenImagesPage.image(IMAGES.working.id)).toHaveAttribute('alt', IMAGES.working.alt);
  await logVerified('status', brokenImagesPage.status(IMAGES.working.id));
});

// Negative: a broken picture shows a message
test('broken picture shows a message', { tag: '@negative', annotation: tc('TC-IMG-003') }, async ({ brokenImagesPage }) => {
  // Open the page and turn every planted bug off
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

  // Load each broken picture again and check its message
  for (const image of [IMAGES.broken, IMAGES.unauthorized, IMAGES.corrupted]) {
    await brokenImagesPage.retryLoad(image.id);
    await expect(brokenImagesPage.status(image.id)).toHaveText('error');
    await expect(brokenImagesPage.fallback(image.id)).toContainText(image.fallback);
    await logVerified('message', brokenImagesPage.fallback(image.id));
  }
});

// Edge case: with the bug "missing fallback" a broken picture shows no message
test('with the bug "missing fallback" a broken picture shows no message', { tag: '@edge', annotation: tc('TC-IMG-005') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on and load the broken picture
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, missingFallback: true });
  await brokenImagesPage.retryLoad(IMAGES.broken.id);

  // Check that there is an error, but no message
  await expect(brokenImagesPage.status(IMAGES.broken.id)).toHaveText('error');
  await expect(brokenImagesPage.fallback(IMAGES.broken.id)).toHaveCount(0);

  // Turn the bug off: the message shows
  await brokenImagesPage.setBugs({ missingFallback: false });
  await expect(brokenImagesPage.fallback(IMAGES.broken.id)).toContainText(IMAGES.broken.fallback);
  await logVerified('message', brokenImagesPage.fallback(IMAGES.broken.id));
});

// Edge case: with the bug "wrong alt" a picture has a wrong text
test('with the bug "wrong alt" a picture has a wrong text', { tag: '@edge', annotation: tc('TC-IMG-006') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on and load the broken picture
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, wrongAlt: true });
  await brokenImagesPage.retryLoad(IMAGES.broken.id);

  // Check that the text is wrong
  await expect(brokenImagesPage.altText(IMAGES.broken.id)).toHaveText(`Alt text: ${WRONG_ALT}`);

  // Turn the bug off: the text is right
  await brokenImagesPage.setBugs({ wrongAlt: false });
  await expect(brokenImagesPage.altText(IMAGES.broken.id)).toHaveText(`Alt text: ${IMAGES.broken.alt}`);
  await logVerified('text', brokenImagesPage.altText(IMAGES.broken.id));
});

// Edge case: with the bug "infinite spinner" the slow picture never loads
test('with the bug "infinite spinner" the slow picture never loads', { tag: '@edge', annotation: tc('TC-IMG-007') }, async ({ brokenImagesPage }) => {
  // Open the page with a stopped clock. Every planted bug is on
  await brokenImagesPage.goto({ freezeTimers: true });

  // Move the clock 10 seconds forward: the picture is still loading
  await brokenImagesPage.advance(10_000);
  await expect(brokenImagesPage.status(IMAGES.slow.id)).toHaveText('loading');

  // Turn the bug off and move the clock to the end of the loading: the picture shows
  await brokenImagesPage.setBugs({ infiniteSpinner: false });
  await brokenImagesPage.advance(SLOW_DELAY_MS);
  await expect(brokenImagesPage.status(IMAGES.slow.id)).toHaveText('loaded');
  await expect(brokenImagesPage.image(IMAGES.slow.id)).toBeVisible();
  await logVerified('status', brokenImagesPage.status(IMAGES.slow.id));
});

// Edge case: with the bug "layout shift" the page shows a warning
test('with the bug "layout shift" the page shows a warning', { tag: '@edge', annotation: tc('TC-IMG-008') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on and check the warning
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, layoutShift: true });
  await expect(brokenImagesPage.layoutStatus).toHaveText(LAYOUT.risk);

  // Turn the bug off: the warning is gone
  await brokenImagesPage.setBugs({ layoutShift: false });
  await expect(brokenImagesPage.layoutStatus).toHaveText(LAYOUT.stable);
  await logVerified('layout', brokenImagesPage.layoutStatus);
});
