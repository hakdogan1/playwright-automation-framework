// https://qapractice.hakdogan.com/ui-testing/searchable-select/

import { test, expect, tc } from '../../../fixtures';
import { COUNTRIES } from '../../../data/01_ui-testing/01-inputs-selection/searchable-select.data';
import { logVerified } from '../../../utils/log';

// Open the Searchable Select page before each test
test.beforeEach(async ({ searchableSelectPage }) => {
  await searchableSelectPage.goto();
});

// Positive: the list opens with every country
test('focusing the field lists every country and nothing is selected', { tag: '@smoke', annotation: tc('TC-DDL-003') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Check that nothing is selected
  await expect(selected).toHaveText('Selected: —');

  // Go into the field: all countries show
  await country.input.focus();
  await expect(country.listbox).toBeVisible();
  await expect(country.options).toHaveCount(COUNTRIES.length);
  await logVerified('selection', selected);
});

// Positive: a user can search for a country and select it
test('typing filters the list and clicking an option selects it', { tag: '@functional', annotation: tc('TC-DDL-004') }, async ({ searchableSelectPage: { country, selected } }) => {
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
test('a search with no match shows the empty state', { tag: '@negative', annotation: tc('TC-DDL-005') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Type a text that no country has
  await country.search('zzz');

  // Check the message and that nothing is selected
  await expect(country.options).toHaveCount(0);
  await expect(country.emptyState).toBeVisible();
  await expect(selected).toHaveText('Selected: —');
  await logVerified('message', country.emptyState);
});

// Positive: a user can select a country with only the keyboard
test('keyboard: ArrowDown + Enter selects the highlighted option', { tag: '@functional', annotation: tc('TC-DDL-006') }, async ({ searchableSelectPage: { country, selected } }) => {
  const secondCountry = COUNTRIES[1];

  // Go into the field
  await country.input.focus();
  await expect(country.listbox).toBeVisible();

  // Press the down arrow: the second country is marked
  await country.input.press('ArrowDown');
  await expect(country.option(secondCountry)).toHaveAttribute('aria-selected', 'true');

  // Press Enter: this country is selected and the list is closed
  await country.input.press('Enter');
  await expect(selected).toHaveText(`Selected: ${secondCountry}`);
  await expect(country.listbox).toBeHidden();
  await logVerified('selection', selected);
});

// Edge case: the search finds a country with capital and special letters
test('search ignores case and diacritics', { tag: '@edge', annotation: tc('TC-DDL-007') }, async ({ searchableSelectPage: { country } }) => {
  // Type with capital letters and "Ü"
  await country.search('TÜRK');

  // Check that only Turkey shows
  await expect(country.options).toHaveCount(1);
  await expect(country.option('Turkey')).toBeVisible();
  await logVerified('country', country.options);
});

// Positive: a user can clear the selection and close the list
test('clear resets the selection and Escape closes the list', { tag: '@functional', annotation: tc('TC-DDL-008') }, async ({ searchableSelectPage: { country, selected } }) => {
  // Select Japan
  await country.search('Japan');
  await country.choose('Japan');
  await expect(selected).toHaveText('Selected: Japan');

  // Click the clear button: nothing is selected and the list is open
  await country.clearButton.click();
  await expect(selected).toHaveText('Selected: —');
  await expect(country.input).toHaveValue('');
  await expect(country.listbox).toBeVisible();

  // Press Escape: the list is closed
  await country.input.press('Escape');
  await expect(country.listbox).toBeHidden();
  await logVerified('selection', selected);
});
