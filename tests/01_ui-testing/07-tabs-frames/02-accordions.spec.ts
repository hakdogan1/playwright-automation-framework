// https://qapractice.hakdogan.com/ui-testing/accordions/

import { test, expect, tc } from '../../../fixtures';
import { ACCORDION_SECTIONS } from '../../../data/01_ui-testing/07-tabs-frames/accordions.data';
import { logVerified } from '../../../utils/log';

const [ACCOUNT, PRIVACY] = ACCORDION_SECTIONS;

// Open the Accordions page before each test
test.beforeEach(async ({ accordionsPage }) => {
  await accordionsPage.goto();
});

// Positive: only the first section is open on a new page
test('Account is expanded by default, the others collapsed', { tag: '@smoke', annotation: tc('TC-ACC-001') }, async ({ accordionsPage }) => {
  // Check the three sections
  await expect(accordionsPage.accordion.headers).toHaveText(ACCORDION_SECTIONS.map((s) => new RegExp(`^${s.label}`)));
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'true');
  await expect(accordionsPage.accordion.header('Privacy')).toHaveAttribute('aria-expanded', 'false');
  await expect(accordionsPage.accordion.header('Billing')).toHaveAttribute('aria-expanded', 'false');
  await expect(await accordionsPage.accordion.panelFor('Account')).toHaveText(ACCOUNT.body);
  await logVerified('open section', accordionsPage.accordion.header('Account'));
});

// Positive: opening a section closes the other one
test('opening a section closes the previously open one', { tag: '@functional', annotation: tc('TC-ACC-002') }, async ({ accordionsPage }) => {
  // Click "Privacy"
  await accordionsPage.accordion.header('Privacy').click();

  // Check that only "Privacy" is open
  await expect(accordionsPage.accordion.header('Privacy')).toHaveAttribute('aria-expanded', 'true');
  await expect(await accordionsPage.accordion.panelFor('Privacy')).toHaveText(PRIVACY.body);
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'false');
  await expect(await accordionsPage.accordion.panelFor('Account')).toHaveCount(0);
  await logVerified('open section', accordionsPage.accordion.header('Privacy'));
});

// Negative: a click on the open section closes it
test('clicking the open section collapses it', { tag: '@negative', annotation: tc('TC-ACC-003') }, async ({ accordionsPage }) => {
  // Click "Account" (already open)
  await accordionsPage.accordion.header('Account').click();

  // Check that every section is closed
  await expect(accordionsPage.accordion.header('Account')).toHaveAttribute('aria-expanded', 'false');
  await expect(await accordionsPage.accordion.panelFor('Account')).toHaveCount(0);
  for (const s of ACCORDION_SECTIONS) await expect(accordionsPage.accordion.header(s.label)).toHaveAttribute('aria-expanded', 'false');
  await logVerified('closed section', accordionsPage.accordion.header('Account'));
});

// Edge case: every section shows its own text
test('each header controls exactly its own panel', { tag: '@edge', annotation: tc('TC-ACC-004') }, async ({ accordionsPage }) => {
  for (const section of ACCORDION_SECTIONS.slice(1)) {
    // Open each section and check its text
    await accordionsPage.accordion.header(section.label).click();

    const panel = await accordionsPage.accordion.panelFor(section.label);
    await expect(panel).toBeVisible();
    await expect(panel).toHaveText(section.body);
  }
  await logVerified('last section', accordionsPage.accordion.headers.last());
});
