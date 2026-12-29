// https://qapractice.hakdogan.com/ui-testing/accordions/

import { test, expect, tc } from '../../../fixtures';
import { PRIVACY_TEXT } from '../../../data/01_ui-testing/07-tabs-frames/accordions.data';
import { logVerified } from '../../../utils/log';

// Open the Accordions page before each test
test.beforeEach(async ({ accordionsPage }) => {
  await accordionsPage.goto();
});

// Positive: a user can open a section, and the other section closes
test('user can open a section', { tag: '@smoke', annotation: tc('TC-ACC-002') }, async ({ accordionsPage }) => {
  // Click "Privacy"
  await accordionsPage.accordion.header('Privacy').click();

  // Check that "Privacy" is open and "Account" is closed
  await expect(accordionsPage.accordion.header('Privacy')).toHaveAttribute('aria-expanded', 'true');
  await expect(await accordionsPage.accordion.panelFor('Privacy')).toHaveText(PRIVACY_TEXT);
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'false');
  await logVerified('open section', accordionsPage.accordion.header('Privacy'));
});

// Negative: a click on the open section closes it
test('click on the open section closes it', { tag: '@negative', annotation: tc('TC-ACC-003') }, async ({ accordionsPage }) => {
  // Click "Account". It is already open
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'true');
  await accordionsPage.accordion.header('Account').click();

  // Check that "Account" is closed
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'false');
  await expect(await accordionsPage.accordion.panelFor('Account')).toHaveCount(0);
  await logVerified('closed section', accordionsPage.accordion.header('Account'));
});
