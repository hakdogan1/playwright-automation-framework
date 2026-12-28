// https://qapractice.hakdogan.com/ui-testing/keyboard-keys/

import { test, expect, tc } from '../../../fixtures';
import { KEYBOARD, PASSWORD_STRENGTH } from '../../../data/01_ui-testing/01-inputs-selection/keyboard-keys.data';
import { logVerified } from '../../../utils/log';

// Positive: the page shows what the user types and the last key
test('the playground reports typing, last key and validation', { tag: '@smoke', annotation: tc('TC-KEY-001') }, async ({ keyboardKeysPage }) => {
  // Open the page: nothing is typed yet
  await keyboardKeysPage.goto();
  await keyboardKeysPage.openDetails();
  await expect(keyboardKeysPage.metric('Validation state')).toHaveText('Empty');

  // Type 12 characters and press Space
  await keyboardKeysPage.liveInput.pressSequentially('abc123456789');
  await keyboardKeysPage.liveInput.press('Space');

  // Check the number of characters, the last key and the result
  await expect(keyboardKeysPage.metric('Characters typed')).toHaveText('13');
  await expect(keyboardKeysPage.metric('Last key pressed')).toHaveText('Space');
  await expect(keyboardKeysPage.metric('Validation state')).toHaveText('Valid');
  await logVerified('last key', keyboardKeysPage.metric('Last key pressed'));
});

// Negative: a text that is too short or has no digit is not valid
test('validation stays Invalid below 12 characters or without a digit', { tag: '@negative', annotation: tc('TC-KEY-002') }, async ({ keyboardKeysPage }) => {
  const validation = keyboardKeysPage.metric('Validation state');
  await keyboardKeysPage.goto();
  await keyboardKeysPage.openDetails();

  // Type 11 characters: too short
  await keyboardKeysPage.liveInput.fill('abc12345678');
  await expect(validation).toHaveText('Invalid');

  // Type only letters: no digit
  await keyboardKeysPage.liveInput.fill('abcdefghijklm');
  await expect(validation).toHaveText('Invalid');

  // Type 12 characters with letters and digits: correct
  await keyboardKeysPage.liveInput.fill('abcdef123456');
  await expect(validation).toHaveText('Valid');
  await logVerified('validation', validation);
});

// Positive: each digit of the code goes to the next box
test('OTP boxes auto-advance and accept digits only', { tag: '@functional', annotation: tc('TC-KEY-003') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();

  // Type two digits with a letter between them
  await keyboardKeysPage.otp.box(0).click();
  await keyboardKeysPage.typeKeys('4a2');

  // Check that the letter is ignored and the third box is active
  expect(await keyboardKeysPage.otp.values()).toEqual(['4', '2', '', '', '', '']);
  await expect(keyboardKeysPage.otp.box(2)).toBeFocused();
  await logVerified('second box', keyboardKeysPage.otp.box(1));
});

// Edge case: Backspace in an empty box goes back to the box before it
test('Backspace in an empty OTP box moves focus back', { tag: '@edge', annotation: tc('TC-KEY-004') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();

  // Type two digits: the empty third box is active
  await keyboardKeysPage.otp.box(0).click();
  await keyboardKeysPage.typeKeys('12');
  await expect(keyboardKeysPage.otp.box(2)).toBeFocused();

  // Press Backspace
  await keyboardKeysPage.pressKey('Backspace');

  // Check that the second box is active and no digit is lost
  await expect(keyboardKeysPage.otp.box(1)).toBeFocused();
  expect(await keyboardKeysPage.otp.values()).toEqual(['1', '2', '', '', '', '']);
  await logVerified('second box', keyboardKeysPage.otp.box(1));
});

// Positive: the search shows that it is working, then shows the results
test('search shows a spinner, then debounced results', { tag: '@functional', annotation: tc('TC-KEY-005') }, async ({ keyboardKeysPage }) => {
  // Open the page with a stopped clock, so the test controls the time
  await keyboardKeysPage.goto({ freezeTimers: true });

  // Type a word: the spinner shows and there is no result yet
  await keyboardKeysPage.search.fill('Playwright');
  await expect(keyboardKeysPage.searchSpinner).toBeVisible();
  await expect(keyboardKeysPage.searchResults).toHaveCount(0);

  // Move the clock to just before the results: the spinner still shows
  await keyboardKeysPage.advance(KEYBOARD.searchDebounceMs - 50);
  await expect(keyboardKeysPage.searchSpinner).toBeVisible();

  // Move the clock a little more: the results show
  await keyboardKeysPage.advance(100);
  await expect(keyboardKeysPage.searchSpinner).toBeHidden();
  await expect(keyboardKeysPage.searchResults).toHaveText([...KEYBOARD.searchResults]);
  await logVerified('first result', keyboardKeysPage.searchResults.first());
});

// Negative: a search with no match shows a message
test('a search without "play" reports no strong matches', { tag: '@negative', annotation: tc('TC-KEY-006') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto({ freezeTimers: true });

  // Search for a word that has no match
  await keyboardKeysPage.search.fill('cypress');
  await keyboardKeysPage.advance(KEYBOARD.searchDebounceMs + 50);

  // Check the message
  await expect(keyboardKeysPage.searchResults).toHaveText(['No strong matches for “cypress…”']);
  await logVerified('message', keyboardKeysPage.searchResults);
});

// Edge case: the page rates weak and strong passwords correctly
for (const { value, label, score } of PASSWORD_STRENGTH.slice(1)) {
  test(`password "${value}" rates ${label} (${score}/4)`, { tag: '@edge', annotation: tc('TC-KEY-007') }, async ({ keyboardKeysPage }) => {
    await keyboardKeysPage.goto();

    // Type the password
    await keyboardKeysPage.password.fill(value);

    // Check how strong the page says it is
    await expect(keyboardKeysPage.strengthLabel()).toHaveText(`${label} · score ${score}/4 (challenge needs ≥3)`);
    await logVerified('strength', keyboardKeysPage.strengthLabel());
  });
}

// Positive: the phone field accepts only digits and formats them
test('phone mask formats digits, strips letters and stops at 10 digits', { tag: '@functional', annotation: tc('TC-KEY-008') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();

  // Type letters and more than 10 digits
  await keyboardKeysPage.phone.click();
  await keyboardKeysPage.typeKeys('555abc123456789');

  // Check that only the first 10 digits stay, in the phone format
  await expect(keyboardKeysPage.phone).toHaveValue('(555) 123-4567');
  await expect(keyboardKeysPage.phoneModule).toContainText('Digits captured: 10/10');
  await logVerified('phone', keyboardKeysPage.phone);
});

// Negative: a user cannot change a disabled field
test('the disabled input cannot be focused or edited', { tag: '@negative', annotation: tc('TC-KEY-009') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();

  // Check that the field is off and keeps its value
  await expect(keyboardKeysPage.disabledInput).toBeDisabled();
  await expect(keyboardKeysPage.disabledInput).not.toBeEditable();
  await expect(keyboardKeysPage.disabledInput).toHaveValue(KEYBOARD.disabledValue);
  await logVerified('value', keyboardKeysPage.disabledInput);
});

// Positive: the challenge is complete when every field is correct
test('completing OTP, search, strong password and phone passes the challenge', { tag: '@functional', annotation: tc('TC-KEY-010') }, async ({ keyboardKeysPage }) => {
  await keyboardKeysPage.goto();
  await expect(keyboardKeysPage.challengeComplete).toHaveCount(0);

  // Type the six digits of the code
  await keyboardKeysPage.otp.box(0).click();
  await keyboardKeysPage.typeKeys('123456');

  // Search and wait for the results
  await keyboardKeysPage.search.fill('Playwright');
  await expect(keyboardKeysPage.searchResults).toHaveCount(KEYBOARD.searchResults.length);

  // Type a strong password and a full phone number
  await keyboardKeysPage.password.fill('Abcdefg1!');
  await keyboardKeysPage.phone.fill('5551234567');

  // Check the success message
  await expect(keyboardKeysPage.challengeComplete).toHaveText(/SUCCESS — all QA inputs passed/);
  await logVerified('message', keyboardKeysPage.challengeComplete);
});
