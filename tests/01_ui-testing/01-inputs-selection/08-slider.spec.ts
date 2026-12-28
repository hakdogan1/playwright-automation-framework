// https://qapractice.hakdogan.com/ui-testing/slider/

import { test, expect, tc } from '../../../fixtures';
import { SLIDER_BUGS, SliderPage } from '../../../pages/01_ui-testing/01-inputs-selection/slider.page';
import { logVerified } from '../../../utils/log';

const ALL_BUGS_OFF = { dragStale: false, clickOffset: false, keyboardBlocked: false, displayOffByOne: false };

// Open the Slider page before each test
test.beforeEach(async ({ sliderPage }) => {
  await sliderPage.goto();
});

// Positive: a new page shows the start value, and every planted bug is on
test('defaults: value 25, all bug switches on, display off by one', { tag: '@smoke', annotation: tc('TC-SLD-001') }, async ({ sliderPage }) => {
  // Check the value, the switches and the wrong number on the screen
  await expect(sliderPage.slider).toHaveValue('25');
  await expect(sliderPage.slider).toHaveAttribute('aria-valuetext', '25 of 100');
  for (const bug of SLIDER_BUGS) await expect(sliderPage.bugSwitch(bug)).toBeChecked();
  await expect(sliderPage.currentValue).toHaveText('26 / 100');
  await expect(sliderPage.feedback).toHaveAttribute('data-state', 'error');
  await logVerified('current value', sliderPage.currentValue);
});

// Positive: without the planted bugs every number is the same
test('with all bug switches off the values are consistent', { tag: '@functional', annotation: tc('TC-SLD-002') }, async ({ sliderPage }) => {
  // Turn every bug switch off
  await sliderPage.setBugs(ALL_BUGS_OFF);

  // Check that every number is 25
  await expect(sliderPage.currentValue).toHaveText('25 / 100');
  await expect(sliderPage.percentage).toHaveText('25%');
  await expect(sliderPage.submittedValue).toHaveText('25');
  await expect(sliderPage.feedback).toHaveAttribute('data-state', 'success');
  await logVerified('current value', sliderPage.currentValue);
});

// Positive: a user can type the value
test('direct input commits the value', { tag: '@functional', annotation: tc('TC-SLD-003') }, async ({ sliderPage }) => {
  // Turn every planted bug off
  await sliderPage.setBugs(ALL_BUGS_OFF);

  // Enter 60 in "Direct input"
  await sliderPage.directInput.fill('60');

  // Check that the slider, the numbers and the event log show 60
  await expect(sliderPage.slider).toHaveValue('60');
  await expect(sliderPage.currentValue).toHaveText('60 / 100');
  await expect(sliderPage.submittedValue).toHaveText('60');
  await expect(sliderPage.lastInteraction).toHaveText('direct input');
  await expect(sliderPage.eventLog.getByTestId('slider-event-change').first()).toContainText('value 60 · direct input');
  await logVerified('current value', sliderPage.currentValue);
});

for (const { typed, expected } of [
  { typed: '150', expected: '100' },
  { typed: '-5', expected: '0' },
  { typed: '100', expected: '100' },
  { typed: '0', expected: '0' },
]) {
  // Edge case: a typed value stays between 0 and 100
  test(`direct input ${typed} is clamped to ${expected}`, { tag: '@edge', annotation: tc('TC-SLD-004') }, async ({ sliderPage }) => {
    // Turn every planted bug off
    await sliderPage.setBugs(ALL_BUGS_OFF);

    // Type the value
    await sliderPage.directInput.fill(typed);

    // Check the value
    await expect(sliderPage.slider).toHaveValue(expected);
    await expect(sliderPage.submittedValue).toHaveText(expected);
    await logVerified('submitted value', sliderPage.submittedValue);
  });
}

// Positive: a user can move the slider with the arrow keys
test('arrow keys move the value when keyboard input is allowed', { tag: '@functional', annotation: tc('TC-SLD-005') }, async ({ sliderPage }) => {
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
test('the "keyboard blocked" switch stops arrow keys', { tag: '@negative', annotation: tc('TC-SLD-006') }, async ({ sliderPage }) => {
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
test('a mouse drag updates the submitted value only when "drag stale" is off', { tag: '@edge', annotation: tc('TC-SLD-007') }, async ({ sliderPage }, testInfo) => {
  // Drag stale ON: set 50, then drag the thumb from the centre to the right end
  await sliderPage.setBugs({ ...ALL_BUGS_OFF, dragStale: true });
  await sliderPage.directInput.fill('50');
  await expect(sliderPage.submittedValue).toHaveText('50');
  let { pressValue, trackWidth } = await sliderPage.dragFromCenter(1);

  // Check that the press alone did not move the slider (Firefox may move it a little, see TC-SLD.md)
  expect(Math.abs(pressValue - 50), `press at the centre moved 50 → ${pressValue} on a ${trackWidth} px track`).toBeLessThanOrEqual(SliderPage.centrePressTolerance(trackWidth));

  // Write the value after the press to the report, because browsers differ here
  testInfo.annotations.push({ type: 'drag-press-value', description: `value after mousedown: ${pressValue} (started at 50, track ${trackWidth} px, tolerance ${SliderPage.centrePressTolerance(trackWidth)})` });

  // Check that the slider moved, but the submitted value stayed the same
  expect(Number(await sliderPage.slider.inputValue()), 'the thumb moved right of the press point').toBeGreaterThan(pressValue);
  await expect(sliderPage.lastInteraction).toHaveText('drag');
  await expect(sliderPage.eventLog.getByTestId('slider-event-mousemove').first()).toContainText('dragging');
  await expect(sliderPage.submittedValue).toHaveText(String(pressValue));
  await expect(sliderPage.feedback).toHaveAttribute('data-state', 'error');

  // Reset, turn drag stale OFF, set 50 and drag again
  await sliderPage.reset.click();
  await sliderPage.setBugs({ dragStale: false });
  await sliderPage.directInput.fill('50');
  ({ pressValue, trackWidth } = await sliderPage.dragFromCenter(1));

  // Check that the press alone did not move the slider, and that the drag changed the submitted value
  expect(Math.abs(pressValue - 50), `press at the centre moved 50 → ${pressValue} on a ${trackWidth} px track`).toBeLessThanOrEqual(SliderPage.centrePressTolerance(trackWidth));
  expect(Number(await sliderPage.slider.inputValue()), 'the thumb moved right of the press point').toBeGreaterThan(pressValue);
  await expect(sliderPage.lastInteraction).toHaveText('drag');
  await expect(sliderPage.submittedValue).toHaveText(await sliderPage.slider.inputValue());
  await expect(sliderPage.feedback).toHaveAttribute('data-state', 'success');
  await logVerified('submitted value', sliderPage.submittedValue);
});

// Positive: "Reset lab" brings the start values back
test('Reset lab restores the initial value and clears the event log', { tag: '@functional', annotation: tc('TC-SLD-008') }, async ({ sliderPage }) => {
  // Turn every planted bug off and set the value to 80
  await sliderPage.setBugs(ALL_BUGS_OFF);
  await sliderPage.directInput.fill('80');
  await expect(sliderPage.submittedValue).toHaveText('80');

  // Press "Reset lab"
  await sliderPage.reset.click();

  // Check that the start values are back and the event log is empty
  await expect(sliderPage.slider).toHaveValue('25');
  await expect(sliderPage.submittedValue).toHaveText('25');
  await expect(sliderPage.lastInteraction).toHaveText('none');
  await expect(sliderPage.eventLog).toContainText('No slider events yet.');
  await logVerified('submitted value', sliderPage.submittedValue);
});
