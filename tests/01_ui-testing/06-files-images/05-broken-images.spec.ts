// https://qapractice.hakdogan.com/ui-testing/broken-images/

import { test, expect, tc } from '../../../fixtures';
import { ALL_IMAGE_BUGS_OFF, COUNTS, IMAGES, LAYOUT, SLOW_DELAY_MS, WRONG_ALT } from '../../../data/01_ui-testing/06-files-images/broken-images.data';
import { logVerified } from '../../../utils/log';

const FAILING = [IMAGES.broken, IMAGES.unauthorized, IMAGES.corrupted] as const;

// Positive: a new page shows five pictures, and every planted bug is on
test('five image cases, four bug switches on by default', { tag: '@smoke', annotation: tc('TC-IMG-001') }, async ({ brokenImagesPage }) => {
  // Open the page
  await brokenImagesPage.goto();

  // Check the pictures and the switches
  for (const image of Object.values(IMAGES)) await expect(brokenImagesPage.card(image.id).getByRole('heading', { level: 4 })).toHaveText(image.title);
  for (const key of Object.keys(ALL_IMAGE_BUGS_OFF) as (keyof typeof ALL_IMAGE_BUGS_OFF)[]) await expect(brokenImagesPage.bugSwitch(key), key).toBeChecked();
  await expect(brokenImagesPage.layoutStatus).toHaveText(LAYOUT.risk);
  await expect(brokenImagesPage.reset).toBeEnabled();
  await logVerified('layout', brokenImagesPage.layoutStatus);
});

// Positive: the good picture loads
test('with the bugs off, the working image loads with its alt text and cannot be retried', { tag: '@functional', annotation: tc('TC-IMG-002') }, async ({ brokenImagesPage }) => {
  // Open the page and turn every planted bug off
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

  // Load the good picture again
  await brokenImagesPage.retryLoad(IMAGES.working.id);

  // Check that the picture shows with its text
  await expect(brokenImagesPage.status(IMAGES.working.id)).toHaveText('loaded');
  await expect(brokenImagesPage.image(IMAGES.working.id)).toBeVisible();
  await expect(brokenImagesPage.image(IMAGES.working.id)).toHaveAttribute('alt', IMAGES.working.alt);
  expect(await brokenImagesPage.image(IMAGES.working.id).evaluate((img: HTMLImageElement) => img.naturalWidth > 0), 'the image decoded').toBe(true);
  await expect(brokenImagesPage.retry(IMAGES.working.id)).toBeDisabled();
  await logVerified('status', brokenImagesPage.status(IMAGES.working.id));
});

for (const image of FAILING) {
  // Positive: a broken picture shows a text instead
  test(`with the bugs off, "${image.title}" fails with its fallback and real alt text`, { tag: '@functional', annotation: tc('TC-IMG-003') }, async ({ brokenImagesPage }) => {
    // Open the page and turn every planted bug off
    await brokenImagesPage.goto();
    await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

    // Load the picture again
    await brokenImagesPage.retryLoad(image.id);

    // Check the error and the text
    await expect(brokenImagesPage.status(image.id)).toHaveText('error');
    await expect(brokenImagesPage.fallback(image.id)).toContainText(image.fallback);
    await expect(brokenImagesPage.altText(image.id)).toHaveText(`Alt text: ${image.alt}`);
    await expect(brokenImagesPage.image(image.id)).toBeHidden();
    await expect(brokenImagesPage.retry(image.id), 'a failed image can be retried').toBeEnabled();
    await logVerified('status', brokenImagesPage.status(image.id));
  });
}

// Positive: the page counts the broken pictures
test('the failed counter counts every failed card', { tag: '@functional', annotation: tc('TC-IMG-004') }, async ({ brokenImagesPage }) => {
  // Open the page and turn every planted bug off
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

  for (const image of FAILING) {
    // Load every broken picture again
    await brokenImagesPage.retryLoad(image.id);

    await expect(brokenImagesPage.status(image.id)).toHaveText('error');
  }

  // Load the good picture: the counter does not count it
  await brokenImagesPage.retryLoad(IMAGES.working.id);

  await expect(brokenImagesPage.status(IMAGES.working.id)).toHaveText('loaded');
  await expect(brokenImagesPage.failedCount).toHaveText(COUNTS.failed(FAILING.length));
  await logVerified('counter', brokenImagesPage.failedCount);
});

// Positive: the bug "missing fallback" hides the text for a broken picture
test('bug "missing fallback": the 404 image fails without fallback, off restores it', { tag: '@functional', annotation: tc('TC-IMG-005') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on and load the broken picture
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, missingFallback: true });
  await brokenImagesPage.retryLoad(IMAGES.broken.id);

  // Check that there is an error, but no text
  await expect(brokenImagesPage.status(IMAGES.broken.id)).toHaveText('error');
  await expect(brokenImagesPage.fallback(IMAGES.broken.id)).toHaveCount(0);
  await expect(brokenImagesPage.image(IMAGES.broken.id), 'the broken native image stays').toBeVisible();

  // Turn the bug off
  await brokenImagesPage.setBugs({ missingFallback: false });

  // Check that the text shows
  await expect(brokenImagesPage.fallback(IMAGES.broken.id)).toContainText(IMAGES.broken.fallback);
  await expect(brokenImagesPage.image(IMAGES.broken.id)).toBeHidden();
  await logVerified('text', brokenImagesPage.fallback(IMAGES.broken.id));
});

// Positive: the bug "wrong alt" gives the pictures a wrong text
test('bug "wrong alt": images and fallbacks expose the wrong alt text, off restores it', { tag: '@functional', annotation: tc('TC-IMG-006') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on and load a broken picture
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, wrongAlt: true });
  await brokenImagesPage.retryLoad(IMAGES.unauthorized.id);

  // Check that the text is wrong
  await expect(brokenImagesPage.altText(IMAGES.unauthorized.id)).toHaveText(`Alt text: ${WRONG_ALT}`);
  await expect(brokenImagesPage.image(IMAGES.working.id)).toHaveAttribute('alt', WRONG_ALT);

  // Turn the bug off
  await brokenImagesPage.setBugs({ wrongAlt: false });

  // Check that the text is right
  await expect(brokenImagesPage.altText(IMAGES.unauthorized.id)).toHaveText(`Alt text: ${IMAGES.unauthorized.alt}`);
  await expect(brokenImagesPage.image(IMAGES.working.id)).toHaveAttribute('alt', IMAGES.working.alt);
  await logVerified('text', brokenImagesPage.altText(IMAGES.unauthorized.id));
});

// Edge case: with the bug "infinite spinner" the slow picture never loads
test('bug "infinite spinner": the slow image stays loading; off, it loads after 1400 ms', { tag: '@edge', annotation: tc('TC-IMG-007') }, async ({ brokenImagesPage }) => {
  // Open the page with a stopped clock
  await brokenImagesPage.goto({ freezeTimers: true });

  // Move the clock 10 seconds forward with the bug on
  await brokenImagesPage.advance(10_000);

  // Check that the picture is still loading
  await expect(brokenImagesPage.status(IMAGES.slow.id)).toHaveText('loading');
  await expect(brokenImagesPage.image(IMAGES.slow.id)).toHaveCount(0);

  // Turn the bug off and move the clock to just before the end
  await brokenImagesPage.setBugs({ infiniteSpinner: false });
  await brokenImagesPage.advance(SLOW_DELAY_MS - 1);

  // Check that the picture is still loading
  await expect(brokenImagesPage.status(IMAGES.slow.id)).toHaveText('loading');

  // Move the clock a little more
  await brokenImagesPage.advance(1);

  // Check that the picture shows
  await expect(brokenImagesPage.status(IMAGES.slow.id)).toHaveText('loaded');
  await expect(brokenImagesPage.image(IMAGES.slow.id)).toBeVisible();
  await logVerified('status', brokenImagesPage.status(IMAGES.slow.id));
});

// Positive: the bug "layout shift" shows a warning
test('bug "layout shift": the layout chip reports the risk; off, a stable fallback box', { tag: '@functional', annotation: tc('TC-IMG-008') }, async ({ brokenImagesPage }) => {
  // Turn only this bug on
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs({ ...ALL_IMAGE_BUGS_OFF, layoutShift: true });

  // Check the warning
  await expect(brokenImagesPage.layoutStatus).toHaveText(LAYOUT.risk);
  await expect(brokenImagesPage.layoutStatus).toHaveAttribute('data-state', 'error');

  // Turn the bug off
  await brokenImagesPage.setBugs({ layoutShift: false });

  // Check that the warning is gone
  await expect(brokenImagesPage.layoutStatus).toHaveText(LAYOUT.stable);
  await expect(brokenImagesPage.layoutStatus).toHaveAttribute('data-state', 'stable');
  await logVerified('layout', brokenImagesPage.layoutStatus);
});

// Negative: a broken picture stays broken
test('retrying a failing image never reports it as loaded', { tag: '@negative', annotation: tc('TC-IMG-009') }, async ({ brokenImagesPage }) => {
  // Open the page and turn every planted bug off
  await brokenImagesPage.goto();
  await brokenImagesPage.setBugs(ALL_IMAGE_BUGS_OFF);

  for (let attempt = 1; attempt <= 3; attempt++) {
    // Load the broken picture three times: the error stays
    await brokenImagesPage.retryLoad(IMAGES.broken.id);

    await expect(brokenImagesPage.status(IMAGES.broken.id)).toHaveText('error');
    await expect(brokenImagesPage.fallback(IMAGES.broken.id)).toBeVisible();
  }
  await logVerified('status', brokenImagesPage.status(IMAGES.broken.id));
});
