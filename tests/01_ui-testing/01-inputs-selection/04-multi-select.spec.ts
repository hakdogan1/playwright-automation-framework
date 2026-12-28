// https://qapractice.hakdogan.com/ui-testing/multi-select/

import { test, expect, tc } from '../../../fixtures';
import { SKILLS } from '../../../data/01_ui-testing/01-inputs-selection/multi-select.data';
import { logVerified } from '../../../utils/log';

/** A picked skill is a chip: its name and a "×" button. */
const chip = (label: string) => new RegExp(`^${label}\\s*×$`);

// Open the Multi Select page before each test
test.beforeEach(async ({ multiSelectPage }) => {
  await multiSelectPage.goto();
});

// Positive: the list shows every skill and nothing is picked
test('every skill is offered and nothing is picked', { tag: '@smoke', annotation: tc('TC-MSL-001') }, async ({ multiSelectPage }) => {
  // Check the list of skills
  await expect(multiSelectPage.options).toHaveText(SKILLS.map((skill) => skill.label));

  // Check that nothing is picked
  await expect(multiSelectPage.chips).toHaveCount(0);
  await expect(multiSelectPage.emptyState).toBeVisible();
  await logVerified('message', multiSelectPage.emptyState);
});

// Positive: a user can pick more than one skill
test('picked skills appear as chips in pick order', { tag: '@functional', annotation: tc('TC-MSL-002') }, async ({ multiSelectPage }) => {
  // Pick two skills
  await multiSelectPage.option('Playwright').click();
  await multiSelectPage.option('k6').click();

  // Check that both show in the same order
  await expect(multiSelectPage.chips).toHaveText([chip('Playwright'), chip('k6')]);
  await expect(multiSelectPage.emptyState).toBeHidden();
  await logVerified('first skill', multiSelectPage.chips.first());
});

// Positive: a second click on a picked skill removes it
test('clicking a picked option again removes it', { tag: '@functional', annotation: tc('TC-MSL-003') }, async ({ multiSelectPage }) => {
  // Pick two skills, then click the first one again
  await multiSelectPage.option('Cypress').click();
  await multiSelectPage.option('Postman').click();
  await multiSelectPage.option('Cypress').click();

  // Check that only the second one is left
  await expect(multiSelectPage.chips).toHaveText([chip('Postman')]);
  await logVerified('skill left', multiSelectPage.chips);
});

// Negative: after the only skill is removed, the page shows that nothing is picked
test('the chip × button removes a skill and the empty state returns', { tag: '@negative', annotation: tc('TC-MSL-004') }, async ({ multiSelectPage }) => {
  // Pick a skill, then click its × button
  await multiSelectPage.option('Selenium').click();
  await multiSelectPage.removeButton('selenium').click();

  // Check that nothing is picked
  await expect(multiSelectPage.chips).toHaveCount(0);
  await expect(multiSelectPage.emptyState).toBeVisible();
  await logVerified('message', multiSelectPage.emptyState);
});

// Edge case: a user can pick all skills
test('all skills can be picked at once', { tag: '@edge', annotation: tc('TC-MSL-005') }, async ({ multiSelectPage }) => {
  const lastToFirst = SKILLS.map((skill) => skill.label).reverse();

  // Pick every skill, from the last to the first
  for (const label of lastToFirst) await multiSelectPage.option(label).click();

  // Check that all show in the same order
  await expect(multiSelectPage.chips).toHaveText(lastToFirst.map(chip));
  await logVerified('first skill', multiSelectPage.chips.first());
});
