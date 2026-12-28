// https://qapractice.hakdogan.com/ui-testing/radio/

import { test, expect, tc } from '../../../fixtures';
import { PLANS } from '../../../data/01_ui-testing/01-inputs-selection/radio.data';
import { logVerified } from '../../../utils/log';

// Open the Radio Buttons page before each test
test.beforeEach(async ({ radioPage }) => {
  await radioPage.goto();
});

// Positive: a new page has the Starter plan selected
test('the plan group defaults to Starter', { tag: '@smoke', annotation: tc('TC-RAD-001') }, async ({ radioPage }) => {
  // Check the number of plans and the selected one
  await expect(radioPage.group.getByRole('radio')).toHaveCount(PLANS.length);
  await expect(radioPage.option('Starter')).toBeChecked();
  await expect(radioPage.selected).toHaveText('Plan: Starter');
  await logVerified('selected plan', radioPage.selected);
});

// Positive: a user can choose each plan, and only one at a time
for (const plan of PLANS) {
  test(`choosing ${plan} selects only that option`, { tag: '@functional', annotation: tc('TC-RAD-002') }, async ({ radioPage }) => {
    const otherPlans = PLANS.filter((other) => other !== plan);

    // Choose the plan
    await radioPage.option(plan).check();

    // Check that only this plan is selected
    await expect(radioPage.selected).toHaveText(`Plan: ${plan}`);
    for (const other of otherPlans) await expect(radioPage.option(other)).not.toBeChecked();
    await logVerified('selected plan', radioPage.selected);
  });
}

// Negative: a second click does not remove the selection
test('clicking the selected option keeps it selected', { tag: '@negative', annotation: tc('TC-RAD-003') }, async ({ radioPage }) => {
  // Click the plan that is already selected
  await radioPage.option('Starter').click();

  // Check that it is still selected
  await expect(radioPage.option('Starter')).toBeChecked();
  await expect(radioPage.selected).toHaveText('Plan: Starter');
  await logVerified('selected plan', radioPage.selected);
});

// Edge case: a user can change the plan with the arrow keys
test('arrow keys move the selection within the group', { tag: '@edge', annotation: tc('TC-RAD-004') }, async ({ radioPage }) => {
  // Go to the first plan and press the down arrow
  await radioPage.option('Starter').focus();
  await radioPage.option('Starter').press('ArrowDown');

  // Check that the next plan is selected
  await expect(radioPage.option('Pro')).toBeChecked();
  await expect(radioPage.option('Pro')).toBeFocused();
  await expect(radioPage.selected).toHaveText('Plan: Pro');
  await logVerified('selected plan', radioPage.selected);
});
