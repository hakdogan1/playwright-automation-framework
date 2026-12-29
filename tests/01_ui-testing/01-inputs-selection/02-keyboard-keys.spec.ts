// https://qapractice.hakdogan.com/ui-testing/keyboard-keys/

import { test, expect, tc } from '../../../fixtures';
import { CHARACTERS, KEY_COMBINATIONS, MODIFIER_KEYS, SPECIAL_KEYS } from '../../../data/01_ui-testing/01-inputs-selection/keyboard-keys.data';
import { logVerified } from '../../../utils/log';

// Open the Keyboard Keys page before each test
test.beforeEach(async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();
});

// Positive: user can type letters, numbers and special characters
test('user can type letters, numbers and special characters', { tag: '@smoke', annotation: tc('TC-KEY-001') }, async ({ keyboardKeysPage }) => {
  // Press a letter, a number and a special character
  for (const { key, code } of CHARACTERS) {
    await keyboardKeysPage.keyboardInput.press(key);
    await expect(keyboardKeysPage.key).toHaveText(key);
    await expect(keyboardKeysPage.code).toHaveText(code);
  }

  // Check the text
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('a1@');
  await logVerified('text', keyboardKeysPage.keyboardInput);
});

// Positive: the page shows when the user holds a modifier key
for (const { key, name } of MODIFIER_KEYS) {
  test(`the page shows when the user holds ${name}`, { tag: '@functional', annotation: tc('TC-KEY-002') }, async ({ keyboardKeysPage }) => {
    await keyboardKeysPage.keyboardInput.click();

    // Hold the key
    await keyboardKeysPage.holdKey(key);
    await expect(keyboardKeysPage.modifierState(name)).toContainText('Pressed');

    // Release the key
    await keyboardKeysPage.releaseKey(key);
    await expect(keyboardKeysPage.modifierState(name)).toContainText('Released');
    await logVerified(name, keyboardKeysPage.modifierState(name));
  });
}

// Positive: user can correct a text with the keyboard
test('user can correct a text with the keyboard', { tag: '@functional', annotation: tc('TC-KEY-003') }, async ({ keyboardKeysPage }) => {
  // Type "cart" and go two letters back
  await keyboardKeysPage.keyboardInput.pressSequentially('cart');
  await keyboardKeysPage.keyboardInput.press('ArrowLeft');
  await keyboardKeysPage.keyboardInput.press('ArrowLeft');

  // Delete the letter before and the letter after the cursor
  await keyboardKeysPage.keyboardInput.press('Backspace');
  await keyboardKeysPage.keyboardInput.press('Delete');

  // Check that only "ct" is left
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('ct');
  await logVerified('text', keyboardKeysPage.keyboardInput);
});

// Positive: the page shows the name of each special key
test('the page shows the name of each special key', { tag: '@functional', annotation: tc('TC-KEY-004') }, async ({ keyboardKeysPage }) => {
  // Press each key and check its name
  for (const key of SPECIAL_KEYS) {
    await keyboardKeysPage.keyboardInput.press(key);
    await expect(keyboardKeysPage.key).toHaveText(key);
    await expect(keyboardKeysPage.code).toHaveText(key);
  }
  await logVerified('last key', keyboardKeysPage.key);
});

// Positive: Space adds a space and Enter adds a new line
test('Space adds a space and Enter adds a new line', { tag: '@functional', annotation: tc('TC-KEY-011') }, async ({ keyboardKeysPage }) => {
  // Type two words with a space, then a new line
  await keyboardKeysPage.keyboardInput.pressSequentially('one');
  await keyboardKeysPage.keyboardInput.press('Space');
  await keyboardKeysPage.keyboardInput.pressSequentially('two');
  await keyboardKeysPage.keyboardInput.press('Enter');
  await keyboardKeysPage.keyboardInput.pressSequentially('three');

  // Check that the text has two lines
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('one two\nthree');
  await logVerified('text', keyboardKeysPage.keyboardInput);
});

// Positive: user can copy, cut and paste a text
test('user can copy, cut and paste a text', { tag: '@functional', annotation: tc('TC-KEY-005') }, async ({ keyboardKeysPage }) => {
  // Select the text and copy it (ControlOrMeta is Cmd on a Mac)
  await keyboardKeysPage.keyboardInput.fill('hello');
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+a');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('Select All');
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+c');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('Copy');

  // Cut the text: the field is empty
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+x');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('Cut');
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('');

  // Paste the text again
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+v');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('Paste');
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('hello');
  await logVerified('last shortcut', keyboardKeysPage.lastShortcut);
});

// Positive: the page shows the keys the user presses together
for (const combination of KEY_COMBINATIONS) {
  test(`the page shows ${combination} when the user presses both keys`, { tag: '@functional', annotation: tc('TC-KEY-006') }, async ({ keyboardKeysPage }) => {
    // Press the keys together
    await keyboardKeysPage.keyboardInput.press(combination);

    // Check the last shortcut
    await expect(keyboardKeysPage.lastShortcut).toHaveText(combination);
    await logVerified('last shortcut', keyboardKeysPage.lastShortcut);
  });
}

// Positive: user can move the focus with Tab
test('user can move the focus with Tab', { tag: '@functional', annotation: tc('TC-KEY-007') }, async ({ keyboardKeysPage }) => {
  // Press Tab: "Reset" is active
  await keyboardKeysPage.keyboardInput.press('Tab');
  await expect(keyboardKeysPage.resetButton).toBeFocused();
  await expect(keyboardKeysPage.focusedField).toHaveText('Reset');

  // Press Shift+Tab: the keyboard input is active again
  await keyboardKeysPage.resetButton.press('Shift+Tab');
  await expect(keyboardKeysPage.keyboardInput).toBeFocused();
  await expect(keyboardKeysPage.focusedField).toHaveText('Keyboard Input');
  await logVerified('focused field', keyboardKeysPage.focusedField);
});

// Negative: user cannot copy without a selected text
test('user cannot copy without a selected text', { tag: '@negative', annotation: tc('TC-KEY-008') }, async ({ keyboardKeysPage }) => {
  // Type a text and press copy, but select nothing
  await keyboardKeysPage.keyboardInput.pressSequentially('hello');
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+c');

  // Check that the page shows only the keys, not "Copy"
  await expect(keyboardKeysPage.lastShortcut).toHaveText(/^(Ctrl|Meta)\+C$/);
  await logVerified('last shortcut', keyboardKeysPage.lastShortcut);
});

// Positive: user can reset the page
test('user can reset the page', { tag: '@functional', annotation: tc('TC-KEY-009') }, async ({ keyboardKeysPage }) => {
  // Type a text, use a shortcut and press a letter with Caps Lock on
  await keyboardKeysPage.keyboardInput.fill('hello');
  await keyboardKeysPage.keyboardInput.press('ControlOrMeta+a');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('Select All');
  await keyboardKeysPage.pressLetterWithCapsLock('on');
  await expect(keyboardKeysPage.capsLockState).toContainText('On');

  // Click "Reset"
  await keyboardKeysPage.resetButton.click();

  // Check that everything is back to the start
  await expect(keyboardKeysPage.keyboardInput).toHaveValue('');
  await expect(keyboardKeysPage.key).toHaveText('—');
  await expect(keyboardKeysPage.code).toHaveText('—');
  await expect(keyboardKeysPage.lastShortcut).toHaveText('—');
  await expect(keyboardKeysPage.focusedField).toHaveText('—');
  await expect(keyboardKeysPage.capsLockState).toContainText('Off');
  await logVerified('key', keyboardKeysPage.key);
});

// Positive: the page shows if Caps Lock is on
test('the page shows if Caps Lock is on', { tag: '@functional', annotation: tc('TC-KEY-010') }, async ({ keyboardKeysPage }) => {
  // Press a letter with Caps Lock on
  await keyboardKeysPage.pressLetterWithCapsLock('on');
  await expect(keyboardKeysPage.capsLockState).toContainText('On');

  // Press a letter with Caps Lock off
  await keyboardKeysPage.pressLetterWithCapsLock('off');
  await expect(keyboardKeysPage.capsLockState).toContainText('Off');
  await logVerified('Caps Lock', keyboardKeysPage.capsLockState);
});
