// https://qapractice.hakdogan.com/ui-testing/tabs/

import { test, expect, tc } from '../../../fixtures';
import { TABS } from '../../../data/01_ui-testing/07-tabs-frames/tabs.data';
import { logVerified } from '../../../utils/log';

// Positive: a new page opens on the first tab
test('Overview is active on load', { tag: '@smoke', annotation: tc('TC-TAB-001') }, async ({ tabsPage }) => {
  // Open the page
  await tabsPage.goto();

  // Check the tabs, and that "Overview" is open
  await expect(tabsPage.tabs.tabs).toHaveText(TABS.map((t) => t.label));
  await expect(tabsPage.tabs.tab('Overview')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TABS[0].body);
  await logVerified('text', tabsPage.tabs.panel);
});

for (const tab of TABS.slice(1)) {
  // Positive: a user can open another tab
  test(`selecting ${tab.label} shows its panel and updates the URL hash`, { tag: '@functional', annotation: tc('TC-TAB-002') }, async ({ tabsPage, page }) => {
    // Open the page
    await tabsPage.goto();

    // Click the tab
    await tabsPage.tabs.tab(tab.label).click();

    // Check that only this tab is open, and that the address changed
    await expect(tabsPage.tabs.tab(tab.label)).toHaveAttribute('aria-selected', 'true');
    await expect(tabsPage.tabs.tab('Overview')).toHaveAttribute('aria-selected', 'false');
    await expect(tabsPage.tabs.panel).toContainText(tab.body);
    await expect(page).toHaveURL(new RegExp(`#${tab.id}$`));
    await logVerified('text', tabsPage.tabs.panel);
  });
}

// Positive: a link can open a tab directly
test('a deep link with a hash opens that tab', { tag: '@functional', annotation: tc('TC-TAB-003') }, async ({ tabsPage }) => {
  // Open the page with #settings
  await tabsPage.goto('#settings');

  // Check that "Settings" is open
  await expect(tabsPage.tabs.tab('Settings')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TABS[2].body);
  await logVerified('text', tabsPage.tabs.panel);
});

// Negative: a wrong link opens the first tab
test('an unknown hash falls back to Overview', { tag: '@negative', annotation: tc('TC-TAB-004') }, async ({ tabsPage }) => {
  // Open the page with #does-not-exist
  await tabsPage.goto('#does-not-exist');

  // Check that "Overview" is open
  await expect(tabsPage.tabs.tab('Overview')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TABS[0].body);
  await logVerified('text', tabsPage.tabs.panel);
});

// Edge case: a user can open a tab with the keyboard
test('a focused tab is activated with Enter', { tag: '@edge', annotation: tc('TC-TAB-005') }, async ({ tabsPage }) => {
  // Open the page
  await tabsPage.goto();

  // Focus the "Logs" tab and press Enter
  await tabsPage.tabs.tab('Logs').focus();
  await tabsPage.tabs.tab('Logs').press('Enter');

  // Check that "Logs" is open
  await expect(tabsPage.tabs.tab('Logs')).toHaveAttribute('aria-selected', 'true');
  await expect(tabsPage.tabs.panel).toContainText(TABS[1].body);
  await logVerified('text', tabsPage.tabs.panel);
});
