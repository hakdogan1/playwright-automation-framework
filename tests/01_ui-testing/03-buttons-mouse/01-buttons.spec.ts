// https://qapractice.hakdogan.com/ui-testing/buttons/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Buttons page before each test
test.beforeEach(async ({ buttonsPage }) => {
  await buttonsPage.goto();
});

// Positive: a new page shows every button
test('all button variants render in their initial state', { tag: '@smoke', annotation: tc('TC-BTN-001') }, async ({ buttonsPage }) => {
  // Check that only one button is off, and that nothing was clicked yet
  for (const button of [buttonsPage.clickButton, buttonsPage.doubleClickButton, buttonsPage.rightClickButton, buttonsPage.hoverButton]) {
    await expect(button).toBeEnabled();
  }
  await expect(buttonsPage.disabledButton).toBeDisabled();
  await expect(buttonsPage.loadingButton).toHaveText('Click to Load');
  await expect(buttonsPage.feedbackMessage).toHaveText('Choose a button to see its behavior.');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Positive: the page sees a click
test('single click is reported', { tag: '@functional', annotation: tc('TC-BTN-002') }, async ({ buttonsPage }) => {
  // Click "Click Me"
  await buttonsPage.clickButton.click();

  // Check the message
  await expect(buttonsPage.feedbackMessage).toHaveText('Click detected.');
  await expect(buttonsPage.statusFor('click')).toHaveText('Click detected.');
  await expect(buttonsPage.feedbackPanel).toHaveAttribute('data-variant', 'click');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Positive: the page sees a double click
test('double click is reported', { tag: '@functional', annotation: tc('TC-BTN-003') }, async ({ buttonsPage }) => {
  // Double-click "Double Click Me"
  await buttonsPage.doubleClickButton.dblclick();

  // Check the message
  await expect(buttonsPage.feedbackMessage).toHaveText('Double-click detected.');
  await expect(buttonsPage.statusFor('double-click')).toHaveText('Double-click detected.');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Negative: one click is not a double click
test('a single click on the double-click button is ignored', { tag: '@negative', annotation: tc('TC-BTN-004') }, async ({ buttonsPage }) => {
  // Click "Double Click Me" once
  await buttonsPage.doubleClickButton.click();

  // Check that nothing happened
  await expect(buttonsPage.statusFor('double-click')).toHaveText('Double-click the button.');
  await expect(buttonsPage.feedbackPanel).toHaveAttribute('data-variant', 'idle');
  await logVerified('status', buttonsPage.statusFor('double-click'));
});

// Positive: the page sees a right click
test('right click is reported', { tag: '@functional', annotation: tc('TC-BTN-005') }, async ({ buttonsPage }) => {
  // Right-click "Right Click Me"
  await buttonsPage.rightClickButton.click({ button: 'right' });

  // Check the message
  await expect(buttonsPage.feedbackMessage).toHaveText('Right-click detected.');
  await expect(buttonsPage.statusFor('right-click')).toHaveText('Right-click detected.');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Positive: a small text shows while the mouse is on the button
test('hover shows the tooltip and leaving hides it', { tag: '@functional', annotation: tc('TC-BTN-006') }, async ({ buttonsPage, page }) => {
  // Check that the small text is hidden
  await expect(buttonsPage.hoverTooltip).toBeHidden();

  // Hover "Hover Over Me"
  await buttonsPage.hoverButton.hover();

  // Check that the small text shows
  await expect(buttonsPage.hoverTooltip).toBeVisible();
  await expect(buttonsPage.feedbackMessage).toHaveText('Hover detected.');

  // Move the pointer away
  await page.mouse.move(0, 0);

  // Check that the small text is hidden again
  await expect(buttonsPage.hoverTooltip).toBeHidden();
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Negative: a user cannot use a disabled button
test('the disabled button cannot be activated', { tag: '@negative', annotation: tc('TC-BTN-007') }, async ({ buttonsPage }) => {
  // Check that the button is off
  await expect(buttonsPage.disabledButton).toBeDisabled();
  await expect(buttonsPage.disabledButton).toHaveAttribute('aria-disabled', 'true');
  await expect(buttonsPage.feedbackPanel).toHaveAttribute('data-variant', 'idle');
  await logVerified('message', buttonsPage.feedbackMessage);
});

// Edge case: the page counts every try on the disabled button
test('each attempt on the disabled button is counted', { tag: '@edge', annotation: tc('TC-BTN-008') }, async ({ buttonsPage }) => {
  // Check that the counter starts at 0
  await expect(buttonsPage.disabledAttempts).toHaveText('attempts=0');
  for (let attempt = 1; attempt <= 3; attempt++) {
    // Try the disabled button three times: the counter goes up each time
    await buttonsPage.tryDisabledButton.click();

    await expect(buttonsPage.disabledAttempts).toHaveText(`attempts=${attempt}`);
  }

  // Check the message
  await expect(buttonsPage.feedbackMessage).toHaveText('This button is disabled and cannot be clicked.');
  await logVerified('attempts', buttonsPage.disabledAttempts);
});

// Positive: the button is off while it loads
test('the loading button runs one async action and completes', { tag: '@functional', annotation: tc('TC-BTN-009') }, async ({ buttonsPage }) => {
  // Click "Click to Load"
  await buttonsPage.loadingButton.click();

  // Check that the button is off and says "Loading…"
  await expect(buttonsPage.loadingButton).toHaveAttribute('aria-busy', 'true');
  await expect(buttonsPage.loadingButton).toBeDisabled();
  await expect(buttonsPage.loadingButton).toHaveText('Loading…');

  // Check that the button is on again and says "Loaded"
  await expect(buttonsPage.loadingButton).toHaveText('Loaded');
  await expect(buttonsPage.loadingButton).toBeEnabled();
  await expect(buttonsPage.loadingStatus).toHaveText('Loading completed successfully.');
  await expect(buttonsPage.feedbackMessage).toHaveText('Loading completed successfully.');
  await logVerified('message', buttonsPage.feedbackMessage);
});
