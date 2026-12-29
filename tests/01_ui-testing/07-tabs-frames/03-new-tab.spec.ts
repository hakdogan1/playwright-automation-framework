// https://qapractice.hakdogan.com/ui-testing/new-tab/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the New Tab page before each test
test.beforeEach(async ({ newTabPage }) => {
  await newTabPage.goto();
});

// Positive: a user can open a page in a new tab
test('user can open a page in a new tab', { tag: '@smoke', annotation: tc('TC-NWT-002') }, async ({ newTabPage }) => {
  // Click "Open destination"
  const tab = await newTabPage.openDestination();

  // Check the page in the new tab
  await expect(tab).toHaveURL(/\/new-tab\/destination\/$/);
  await expect(tab.getByRole('heading', { level: 1 })).toHaveText('Destination');

  // Check that the first tab is still open
  await expect(newTabPage.heading).toBeVisible();
  await logVerified('title in the new tab', tab.getByRole('heading', { level: 1 }));
});

// Positive: a user can go back in the new tab
test('user can go back in the new tab', { tag: '@functional', annotation: tc('TC-NWT-004') }, async ({ newTabPage }) => {
  // Open the new tab and click "Back to module"
  const tab = await newTabPage.openDestination();
  await tab.getByRole('link', { name: '← Back to module', exact: true }).click();

  // Check that the new tab shows the first page
  await expect(tab).toHaveURL(/\/new-tab\/$/);
  await expect(tab.getByRole('heading', { level: 1 })).toHaveText('New Tab / Window');
  await logVerified('title in the new tab', tab.getByRole('heading', { level: 1 }));
});
