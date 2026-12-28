// https://qapractice.hakdogan.com/ui-testing/right-click/

import { test, expect, tc } from '../../../fixtures';
import { CONTEXT_MENU_ITEMS } from '../../../data/01_ui-testing/03-buttons-mouse/right-click.data';
import { logVerified } from '../../../utils/log';

// Open the Right Click page before each test
test.beforeEach(async ({ rightClickPage }) => {
  await rightClickPage.goto();
});

// Positive: a new page has no open menu
test('the target is shown and no action is recorded', { tag: '@smoke', annotation: tc('TC-RCL-001') }, async ({ rightClickPage }) => {
  // Check that nothing was chosen yet
  await expect(rightClickPage.target).toBeVisible();
  await expect(rightClickPage.selection).toHaveText('Action: none');
  await expect(rightClickPage.menu.menu).toHaveCount(0);
  await logVerified('action', rightClickPage.selection);
});

// Positive: a right click opens the menu
test('right-click opens the menu with all actions', { tag: '@functional', annotation: tc('TC-RCL-002') }, async ({ rightClickPage }) => {
  // Right-click the target
  await rightClickPage.target.click({ button: 'right' });

  // Check the menu and its three actions
  await expect(rightClickPage.menu.menu).toBeVisible();
  await expect(rightClickPage.menu.items).toHaveText([...CONTEXT_MENU_ITEMS]);
  await logVerified('first action', rightClickPage.menu.items.first());
});

for (const item of CONTEXT_MENU_ITEMS) {
  // Positive: a user can choose an action from the menu
  test(`choosing "${item}" records it and closes the menu`, { tag: '@functional', annotation: tc('TC-RCL-003') }, async ({ rightClickPage }) => {
    // Right-click the target and choose the action
    await rightClickPage.target.click({ button: 'right' });
    await rightClickPage.menu.item(item).click();

    // Check that the page shows the action and the menu is closed
    await expect(rightClickPage.selection).toHaveText(`Action: ${item}`);
    await expect(rightClickPage.menu.menu).toHaveCount(0);
    await logVerified('action', rightClickPage.selection);
  });
}

// Negative: a normal click does not open the menu
test('a left click does not open the menu', { tag: '@negative', annotation: tc('TC-RCL-004') }, async ({ rightClickPage }) => {
  // Left-click the target
  await rightClickPage.target.click();

  // Check that there is no menu
  await expect(rightClickPage.menu.menu).toHaveCount(0);
  await expect(rightClickPage.selection).toHaveText('Action: none');
  await logVerified('action', rightClickPage.selection);
});
