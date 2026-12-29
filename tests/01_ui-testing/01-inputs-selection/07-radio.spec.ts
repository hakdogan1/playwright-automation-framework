// https://qapractice.hakdogan.com/ui-testing/radio/

import { test, expect, tc } from '../../../fixtures';
import { PLANS } from '../../../data/01_ui-testing/01-inputs-selection/radio.data';
import { logVerified } from '../../../utils/log';

// Open the Radio Buttons page before each test
test.beforeEach(async ({ radioPage }) => {
  await radioPage.goto();
});

// Positive: a user can choose each plan, and only one at a time
for (const plan of PLANS) {
  test(`user can choose the ${plan} plan`, { tag: '@smoke', annotation: tc('TC-RAD-002') }, async ({ radioPage }) => {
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
test('a second click does not remove the selection', { tag: '@negative', annotation: tc('TC-RAD-003') }, async ({ radioPage }) => {
  // Click the plan that is already selected
  await radioPage.option('Starter').click();

  // Check that it is still selected
  await expect(radioPage.option('Starter')).toBeChecked();
  await expect(radioPage.selected).toHaveText('Plan: Starter');
  await logVerified('selected plan', radioPage.selected);
});
