// https://qapractice.hakdogan.com/ui-testing/buttons/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Buttons page before each test
test.beforeEach(async ({ buttonsPage }) => {
  await buttonsPage.goto();
});

// Positive: a user can click a button
test('user can click a button', { tag: '@smoke', annotation: tc('TC-BTN-002') }, async ({ buttonsPage }) => {
  // Click "Click Me"
  await buttonsPage.clickButton.click();

  // Check the message
  await expect(buttonsPage.feedbackPanel).toHaveAttribute('data-variant', 'click');
  await expect(buttonsPage.feedbackMessage).toHaveText('Click detected.');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Negative: a user cannot use a disabled button
test('user cannot use a disabled button', { tag: '@negative', annotation: tc('TC-BTN-007') }, async ({ buttonsPage }) => {
  // Check that the button is off
  await expect(buttonsPage.disabledButton).toBeDisabled();
  await expect(buttonsPage.disabledButton).toHaveAttribute('aria-disabled', 'true');

  // Check that the page shows no click
  await expect(buttonsPage.feedbackPanel).toHaveAttribute('data-variant', 'idle');
  await expect(buttonsPage.feedbackMessage).toHaveText('Choose a button to see its behavior.');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Positive: a tooltip shows while the mouse is on the button
test('tooltip shows while the mouse is on the button', { tag: '@functional', annotation: tc('TC-BTN-006') }, async ({ buttonsPage, page }) => {
  // Move the mouse to "Hover Over Me"
  await expect(buttonsPage.hoverTooltip).toBeHidden();
  await buttonsPage.hoverButton.hover();

  // Check that the tooltip shows
  await expect(buttonsPage.hoverTooltip).toBeVisible();
  await logVerified('tooltip', buttonsPage.hoverTooltip);

  // Move the mouse away and check that the tooltip is hidden
  await page.mouse.move(0, 0);
  await expect(buttonsPage.hoverTooltip).toBeHidden();
});

// Positive: a button is off while it loads, and on again after that
test('button is off while it loads', { tag: '@functional', annotation: tc('TC-BTN-009') }, async ({ buttonsPage }) => {
  // Click "Click to Load"
  await buttonsPage.loadingButton.click();

  // Check that the button is off and says "Loading…"
  await expect(buttonsPage.loadingButton).toBeDisabled();
  await expect(buttonsPage.loadingButton).toHaveText('Loading…');

  // Check that the button is on again and says "Loaded"
  await expect(buttonsPage.loadingButton).toHaveText('Loaded');
  await expect(buttonsPage.loadingButton).toBeEnabled();
  await expect(buttonsPage.feedbackMessage).toHaveText('Loading completed successfully.');
  await logVerified('message', buttonsPage.feedbackMessage);
});
