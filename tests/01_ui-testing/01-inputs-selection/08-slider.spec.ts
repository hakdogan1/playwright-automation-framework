// https://qapractice.hakdogan.com/ui-testing/slider/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

const ALL_BUGS_OFF = { dragStale: false, clickOffset: false, keyboardBlocked: false, displayOffByOne: false };

// Open the Slider page before each test
test.beforeEach(async ({ sliderPage }) => {
  await sliderPage.goto();
});

// Positive: a user can move the slider with the arrow keys
test('user can move the slider with the arrow keys', { tag: '@smoke', annotation: tc('TC-SLD-005') }, async ({ sliderPage }) => {
  // Turn every planted bug off
  await sliderPage.setBugs(ALL_BUGS_OFF);

  // Focus the slider, press ArrowRight 3 times and ArrowLeft once
  await sliderPage.slider.focus();
  for (const key of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']) await sliderPage.slider.press(key);

  // Check that the value went from 25 to 27
  await expect(sliderPage.slider).toHaveValue('27');
  await expect(sliderPage.submittedValue).toHaveText('27');
  await expect(sliderPage.lastInteraction).toHaveText('keyboard');
  await logVerified('submitted value', sliderPage.submittedValue);
});

// Negative: with the bug "keyboard blocked" the arrow keys do nothing
test('with the bug "keyboard blocked" the arrow keys do nothing', { tag: '@negative', annotation: tc('TC-SLD-006') }, async ({ sliderPage }) => {
  // Turn only this bug on
  await sliderPage.setBugs({ ...ALL_BUGS_OFF, keyboardBlocked: true });

  // Focus the slider and press ArrowRight
  await sliderPage.slider.focus();
  await sliderPage.slider.press('ArrowRight');

  // Check that the value did not change
  await expect(sliderPage.slider).toHaveValue('25');
  await expect(sliderPage.eventLog.getByTestId('slider-event-input').first()).toContainText('keyboard blocked');
  await logVerified('submitted value', sliderPage.submittedValue);
});

// Edge case: with the bug "drag stale" a mouse drag does not change the submitted value
test('with the bug "drag stale" a mouse drag does not change the submitted value', { tag: '@edge', annotation: tc('TC-SLD-007') }, async ({ sliderPage }) => {
  // Turn only this bug on and set the value to 50
  await sliderPage.setBugs({ ...ALL_BUGS_OFF, dragStale: true });
  await sliderPage.directInput.fill('50');

  // Drag the slider from the middle to the right end
  const startValue = await sliderPage.dragToEnd();

  // Check that the slider moved to 100, but the submitted value stayed the same
  await expect(sliderPage.slider).toHaveValue('100');
  await expect(sliderPage.submittedValue).toHaveText(startValue);
  await logVerified('submitted value', sliderPage.submittedValue);
});

// Positive: a user can move the slider with the mouse
test('user can move the slider with the mouse', { tag: '@functional', annotation: tc('TC-SLD-009') }, async ({ sliderPage }) => {
  // Turn every planted bug off and set the value to 50
  await sliderPage.setBugs(ALL_BUGS_OFF);
  await sliderPage.directInput.fill('50');

  // Drag the slider from the middle to the right end
  await sliderPage.dragToEnd();

  // Check that the slider and the submitted value are 100
  await expect(sliderPage.slider).toHaveValue('100');
  await expect(sliderPage.submittedValue).toHaveText('100');
  await logVerified('submitted value', sliderPage.submittedValue);
});
