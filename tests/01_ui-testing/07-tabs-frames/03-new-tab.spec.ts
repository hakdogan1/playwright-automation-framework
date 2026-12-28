// https://qapractice.hakdogan.com/ui-testing/new-tab/

import { test, expect, tc } from '../../../fixtures';
import { NEW_TAB } from '../../../data/01_ui-testing/07-tabs-frames/new-tab.data';
import { NewTabPage } from '../../../pages/01_ui-testing/07-tabs-frames/new-tab.page';
import { logVerified } from '../../../utils/log';

// Open the New Tab page before each test
test.beforeEach(async ({ newTabPage }) => {
  await newTabPage.goto();
});

// Positive: the link opens in a new tab
test('the link opens the destination in a new tab without referrer', { tag: '@smoke', annotation: tc('TC-NWT-001') }, async ({ newTabPage }) => {
  // Check the settings of the link
  await expect(newTabPage.link).toHaveAttribute('target', '_blank');
  await expect(newTabPage.link).toHaveAttribute('rel', 'noreferrer');
  await expect(newTabPage.link).toHaveAttribute('href', NewTabPage.destinationPath.replace(/\/$/, ''));
  await logVerified('link', newTabPage.link);
});

// Positive: a click opens the page in a second tab
test('clicking opens the destination page in a second tab and keeps the module open', { tag: '@smoke', annotation: tc('TC-NWT-002') }, async ({ newTabPage, page }) => {
  // Click "Open destination ↗"
  const tab = await newTabPage.openDestination();

  // Check the page in the new tab
  await expect(tab).toHaveURL(new RegExp(`${NewTabPage.destinationPath}$`));
  await expect(tab.getByRole('heading', { level: 1, name: NEW_TAB.destinationHeading, exact: true })).toBeVisible();
  await expect(tab.getByText(NEW_TAB.eyebrow, { exact: true })).toBeVisible();

  // Check that the first tab is still open
  await expect(page).toHaveURL(new RegExp(`${NewTabPage.path}$`));
  await expect(newTabPage.heading).toBeVisible();
  expect(page.context().pages(), 'module tab + destination tab').toHaveLength(2);
  await logVerified('title in the new tab', tab.getByRole('heading', { level: 1 }));
});

// Edge case: the new tab does not know which page opened it
test('the new tab has no opener and no referrer (rel="noreferrer")', { tag: '@edge', annotation: tc('TC-NWT-003') }, async ({ newTabPage }) => {
  // Open the destination
  const tab = await newTabPage.openDestination();

  // Check that the new tab has no link to the first tab
  expect(await tab.evaluate(() => window.opener === null), 'window.opener is null').toBe(true);
  expect(await tab.evaluate(() => document.referrer), 'document.referrer').toBe('');
  await logVerified('title in the new tab', tab.getByRole('heading', { level: 1 }));
});

// Positive: a user can go back in the new tab
test('"Back to module" in the new tab returns that tab to the module', { tag: '@functional', annotation: tc('TC-NWT-004') }, async ({ newTabPage, page }) => {
  // Open the new tab
  const tab = await newTabPage.openDestination();

  // Click "← Back to module" in the new tab
  await tab.getByRole('link', { name: NEW_TAB.back, exact: true }).click();

  // Check that both tabs show the first page
  await expect(tab).toHaveURL(new RegExp(`${NewTabPage.path}$`));
  await expect(tab.getByRole('heading', { level: 1, name: 'New Tab / Window', exact: true })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`${NewTabPage.path}$`));
  expect(page.context().pages(), 'no further tab was opened').toHaveLength(2);
  await logVerified('title in the new tab', tab.getByRole('heading', { level: 1 }));
});
