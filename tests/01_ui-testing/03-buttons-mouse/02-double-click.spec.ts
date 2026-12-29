// https://qapractice.hakdogan.com/ui-testing/double-click/

import { test, expect, tc } from '../../../fixtures';
import { DOUBLE_CLICK_DEFAULT } from '../../../data/01_ui-testing/03-buttons-mouse/double-click.data';
import { logVerified } from '../../../utils/log';

// Open the Double Click page before each test
test.beforeEach(async ({ doubleClickPage }) => {
  await doubleClickPage.goto();
});

// Positive: a user can change the text after a double click
test('user can change the text after a double click', { tag: '@smoke', annotation: tc('TC-DBL-002') }, async ({ doubleClickPage }) => {
  // Double-click the text and check that the edit field has the old text
  await doubleClickPage.label.dblclick();
  await expect(doubleClickPage.editor).toHaveValue(DOUBLE_CLICK_DEFAULT);

  // Enter a new text and click "Save"
  await doubleClickPage.editor.fill('Shift-left testing');
  await doubleClickPage.save.click();

  // Check that the edit field is closed and the page shows the new text
  await expect(doubleClickPage.editor).toHaveCount(0);
  await expect(doubleClickPage.label).toHaveText('Shift-left testing');
  await logVerified('text', doubleClickPage.label);
});

// Negative: a user cannot change the text after one click
test('user cannot change the text after one click', { tag: '@negative', annotation: tc('TC-DBL-003') }, async ({ doubleClickPage }) => {
  // Click the text once
  await doubleClickPage.label.click();

  // Check that there is no edit field and the text is the same
  await expect(doubleClickPage.editor).toHaveCount(0);
  await expect(doubleClickPage.label).toHaveText(DOUBLE_CLICK_DEFAULT);
  await logVerified('text', doubleClickPage.label);
});
