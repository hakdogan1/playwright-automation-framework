// https://qapractice.hakdogan.com/ui-testing/searchable-select/

import { test, expect, tc } from '../../../fixtures';
import { logVerified } from '../../../utils/log';

// Open the Searchable Select page before each test
test.beforeEach(async ({ searchableSelectPage }) => {
  await searchableSelectPage.goto();
});

// Positive: a user can search for a country and select it
test('user can search for a country and select it', { tag: '@smoke', annotation: tc('TC-DDL-004') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Type a part of the name: only Germany shows
  await country.search('ger');
  await expect(country.options).toHaveCount(1);
  await expect(country.option('Germany')).toBeVisible();

  // Click Germany
  await country.choose('Germany');

  // Check that Germany is selected and the list is closed
  await expect(selected).toHaveText('Selected: Germany');
  await expect(country.input).toHaveValue('Germany');
  await expect(country.listbox).toBeHidden();
  await logVerified('selection', selected);
});

// Negative: a search with no match shows a message
test('a search with no match shows a message', { tag: '@negative', annotation: tc('TC-DDL-005') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Type a text that no country has
  await country.search('zzz');

  // Check the message and that nothing is selected
  await expect(country.options).toHaveCount(0);
  await expect(country.emptyState).toBeVisible();
  await expect(selected).toHaveText('Selected: —');
  await logVerified('message', country.emptyState);
});

// Positive: a user can select a country with only the keyboard
test('user can select a country with only the keyboard', { tag: '@functional', annotation: tc('TC-DDL-006') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Go into the field
  await country.input.focus();
  await expect(country.listbox).toBeVisible();

  // Press the down arrow: Tunisia, the second country, is marked
  await country.input.press('ArrowDown');
  await expect(country.option('Tunisia')).toHaveAttribute('aria-selected', 'true');

  // Press Enter: Tunisia is selected and the list is closed
  await country.input.press('Enter');
  await expect(selected).toHaveText('Selected: Tunisia');
  await expect(country.listbox).toBeHidden();
  await logVerified('selection', selected);
});
