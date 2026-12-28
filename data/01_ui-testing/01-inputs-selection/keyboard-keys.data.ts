/** Expected values of /ui-testing/keyboard-keys/. Source: QA Practice revision 3d14d23. */

/** keyboard-keys.tsx — debounce/search timings and copy. */
export const KEYBOARD = {
  searchDebounceMs: 550,
  validationDebounceMs: 400,
  searchResults: ['Playwright · end-to-end testing', 'Playwright vs Cypress — benchmarks', 'CI recipes for Playwright sharding'],
  disabledValue: 'Read-only release 2026-Q2',
} as const;

/** passwordStrength(): one point each for length ≥ 8, lower, upper, digit, symbol; capped at 4. */
export const PASSWORD_STRENGTH = [
  { value: '', label: 'Too weak', score: 0 },
  { value: 'abc', label: 'Weak', score: 1 },
  { value: 'abcdefgh', label: 'Fair', score: 2 },
  { value: 'Abc1', label: 'Strong', score: 3 },
  { value: 'Abcdefg1!', label: 'Excellent', score: 4 },
] as const;
