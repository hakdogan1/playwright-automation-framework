// https://qapractice.hakdogan.com/ui-testing/right-click/

import { test, expect, tc } from '../../../fixtures';
import { CONTEXT_MENU_ITEMS } from '../../../data/01_ui-testing/03-buttons-mouse/right-click.data';
import { logVerified } from '../../../utils/log';

// Open the Right Click page before each test
test.beforeEach(async ({ rightClickPage }) => {
  await rightClickPage.goto();
});

// Positive: a user can choose an action from the right-click menu
test('user can choose an action from the right-click menu', { tag: '@smoke', annotation: tc('TC-RCL-002') }, async ({ rightClickPage }) => {
  // Right-click the panel and check the three actions in the menu
  await rightClickPage.target.click({ button: 'right' });
  await expect(rightClickPage.menu.items).toHaveText([...CONTEXT_MENU_ITEMS]);

  // Choose "Rename"
  await rightClickPage.menu.item('Rename').click();

  // Check that the page shows the action and the menu is closed
  await expect(rightClickPage.selection).toHaveText('Action: Rename');
  await expect(rightClickPage.menu.menu).toHaveCount(0);
  await logVerified('action', rightClickPage.selection);
});

// Negative: a user cannot open the menu with a left click
test('user cannot open the menu with a left click', { tag: '@negative', annotation: tc('TC-RCL-004') }, async ({ rightClickPage }) => {
  // Left-click the panel
  await rightClickPage.target.click();

  // Check that there is no menu and no action
  await expect(rightClickPage.menu.menu).toHaveCount(0);
  await expect(rightClickPage.selection).toHaveText('Action: none');
  await logVerified('action', rightClickPage.selection);
});
