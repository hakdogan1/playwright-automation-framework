/** Test data of /ui-testing/keyboard-keys/. */

/** Code is the key on a US keyboard, the layout Playwright uses. */
export const CHARACTERS = [
  { key: 'a', code: 'KeyA' },
  { key: '1', code: 'Digit1' },
  { key: '@', code: 'Digit2' },
] as const;

/** Keys with the same text in "Key" and "Code". */
export const SPECIAL_KEYS = [
  'Enter', 'Space', 'Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'Home', 'End', 'PageUp', 'PageDown', 'Escape', 'F2',
] as const;

/** `key` is the name in Playwright, `name` is the name on the page. Meta is Command on a Mac. */
export const MODIFIER_KEYS = [
  { key: 'Control', name: 'Ctrl' },
  { key: 'Shift', name: 'Shift' },
  { key: 'Alt', name: 'Alt' },
  { key: 'Meta', name: 'Meta' },
] as const;

export const KEY_COMBINATIONS = ['Shift+ArrowLeft', 'Alt+ArrowUp'] as const;
