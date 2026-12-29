// https://qapractice.hakdogan.com/ui-testing/tabs/

import { test, expect, tc } from '../../../fixtures';
import { TAB_TEXT } from '../../../data/01_ui-testing/07-tabs-frames/tabs.data';
import { logVerified } from '../../../utils/log';

// Positive: a user can open another tab
test('user can open another tab', { tag: '@smoke', annotation: tc('TC-TAB-002') }, async ({ tabsPage, page }) => {
  // Open the page and click the "Logs" tab
  await tabsPage.goto();
  await tabsPage.tabs.tab('Logs').click();

  // Check that "Logs" is open and the address changed
  await expect(tabsPage.tabs.tab('Logs')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.tab('Overview')).toHaveAttribute('aria-selected', 'false');
  await expect(tabsPage.tabs.panel).toContainText(TAB_TEXT.logs);
  await expect(page).toHaveURL(/#logs$/);
  await logVerified('text', tabsPage.tabs.panel);
});

// Positive: a link can open a tab directly
test('link can open a tab directly', { tag: '@functional', annotation: tc('TC-TAB-003') }, async ({ tabsPage }) => {
  // Open the page with "#settings" in the address
  await tabsPage.goto('#settings');

  // Check that "Settings" is open
  await expect(tabsPage.tabs.tab('Settings')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TAB_TEXT.settings);
  await logVerified('text', tabsPage.tabs.panel);
});

// Negative: a wrong link opens the first tab
test('wrong link opens the first tab', { tag: '@negative', annotation: tc('TC-TAB-004') }, async ({ tabsPage }) => {
  // Open the page with "#does-not-exist" in the address
  await tabsPage.goto('#does-not-exist');

  // Check that "Overview" is open
  await expect(tabsPage.tabs.tab('Overview')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TAB_TEXT.overview);
  await logVerified('text', tabsPage.tabs.panel);
});
