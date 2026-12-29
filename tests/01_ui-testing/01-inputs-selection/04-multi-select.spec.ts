// https://qapractice.hakdogan.com/ui-testing/multi-select/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

/** A picked skill is a chip: its name and a "×" button. */
const chip = (label: string) => new RegExp(`^${label}\\s*×$`);

// Open the Multi Select page before each test
test.beforeEach(async ({ multiSelectPage }) => {
  await multiSelectPage.goto();
});

// Positive: a user can pick more than one skill
test('user can pick more than one skill', { tag: '@smoke', annotation: tc('TC-MSL-002') }, async ({ multiSelectPage }) => {
  // Pick two skills
  await multiSelectPage.option('Playwright').click();
  await multiSelectPage.option('k6').click();

  // Check that both show in the same order
  await expect(multiSelectPage.chips).toHaveText([chip('Playwright'), chip('k6')]);
  await expect(multiSelectPage.emptyState).toBeHidden();
  await logVerified('first skill', multiSelectPage.chips.first());
});

// Negative: after the only skill is removed, the page shows that nothing is picked
test('after the only skill is removed, nothing is picked', { tag: '@negative', annotation: tc('TC-MSL-004') }, async ({ multiSelectPage }) => {
  // Pick a skill, then click its × button
  await multiSelectPage.option('Selenium').click();
  await multiSelectPage.removeButton('selenium').click();

  // Check that nothing is picked
  await expect(multiSelectPage.chips).toHaveCount(0);
  await expect(multiSelectPage.emptyState).toBeVisible();
  await logVerified('message', multiSelectPage.emptyState);
});
