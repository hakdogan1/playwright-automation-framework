// https://qapractice.hakdogan.com/ui-testing/double-click/

import { test, expect, tc } from '../../../fixtures';
import { DOUBLE_CLICK_DEFAULT } from '../../../data/01_ui-testing/03-buttons-mouse/double-click.data';
import { logVerified } from '../../../utils/log';

// Open the Double Click page before each test
test.beforeEach(async ({ doubleClickPage }) => {
  await doubleClickPage.goto();
});

// Positive: a new page shows the text and no edit field
test('the label is shown and no editor is open', { tag: '@smoke', annotation: tc('TC-DBL-001') }, async ({ doubleClickPage }) => {
  // Check the text
  await expect(doubleClickPage.label).toHaveText(DOUBLE_CLICK_DEFAULT);
  await expect(doubleClickPage.editor).toHaveCount(0);
  await logVerified('text', doubleClickPage.label);
});

// Positive: a user can change the text after a double click
test('double-click opens the editor with the current value and Save keeps the edit', { tag: '@functional', annotation: tc('TC-DBL-002') }, async ({ doubleClickPage }) => {
  // Double-click the label
  await doubleClickPage.label.dblclick();

  // Check that the edit field is open and has the old text
  await expect(doubleClickPage.editor).toBeFocused();
  await expect(doubleClickPage.editor).toHaveValue(DOUBLE_CLICK_DEFAULT);

  // Replace the text and press Save
  await doubleClickPage.editor.fill('Shift-left testing');
  await doubleClickPage.save.click();

  // Check that the edit field is closed and the page shows the new text
  await expect(doubleClickPage.editor).toHaveCount(0);
  await expect(doubleClickPage.label).toHaveText('Shift-left testing');
  await logVerified('text', doubleClickPage.label);
});

// Negative: one click does not open the edit field
test('a single click does not open the editor', { tag: '@negative', annotation: tc('TC-DBL-003') }, async ({ doubleClickPage }) => {
  // Click the label once
  await doubleClickPage.label.click();

  // Check that the text is the same
  await expect(doubleClickPage.editor).toHaveCount(0);
  await expect(doubleClickPage.label).toHaveText(DOUBLE_CLICK_DEFAULT);
  await logVerified('text', doubleClickPage.label);
});

// Edge case: the page saves special characters without changing them
test('unicode and symbols are saved verbatim', { tag: '@edge', annotation: tc('TC-DBL-004') }, async ({ doubleClickPage }) => {
  const value = 'Kalite güvencesi ✓ <b>ğüşıöç</b>';

  // Edit the label to text with Turkish characters, a symbol and markup
  await doubleClickPage.label.dblclick();
  await doubleClickPage.editor.fill(value);
  await doubleClickPage.save.click();

  // Check the text
  await expect(doubleClickPage.label).toHaveText(value);
  await logVerified('text', doubleClickPage.label);
});
