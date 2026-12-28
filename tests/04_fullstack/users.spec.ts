// https://qapractice.hakdogan.com/full-stack-testing/users/

import { test, expect, tc } from '../../fixtures';
import { MIA, NEW_USER, NEW_USER_ID } from '../../data/04_fullstack/users.data';
import { fakeUserApi } from '../../utils/fake-user-api';
import { logVerified } from '../../utils/log';

// The page is real, but the API answers are fake: no user is created
// fakeUserApi gives the answers of the API

// Positive: the page shows the users of the API
test('the page shows the users', { tag: '@smoke', annotation: tc('TC-USR-001') }, async ({ usersPage, guard }) => {
  // Open the page
  fakeUserApi(guard);
  await usersPage.goto();

  // Check the number of users and rows
  await expect(usersPage.count).toHaveText('2 users · Page 1 of 1');
  await expect(usersPage.rows).toHaveCount(2);
  await logVerified('users', usersPage.count);
});

// Positive: a user can be found by name
test('a search shows the right user', { tag: '@functional', annotation: tc('TC-USR-002') }, async ({ usersPage, guard }) => {
  // Open the page and search for "Mia"
  fakeUserApi(guard);
  await usersPage.goto();
  await usersPage.search.fill('Mia');

  // Check the user
  await expect(usersPage.rows).toHaveCount(1);
  await expect(usersPage.rows).toContainText(MIA.email);
  await logVerified('users', usersPage.count);
});

// Edge case: a search can find nobody
test('a search without a result shows a message', { tag: '@edge', annotation: tc('TC-USR-003') }, async ({ usersPage, guard }) => {
  // Open the page and search for a name that does not exist
  fakeUserApi(guard);
  await usersPage.goto();
  await usersPage.search.fill('Nobody');

  // Check the message
  await expect(usersPage.noUser).toBeVisible();
  await logVerified('message', usersPage.noUser);
});

// Positive: a new user can be added
test('a new user can be added', { tag: '@functional', annotation: tc('TC-USR-004') }, async ({ usersPage, guard }) => {
  // Open the page and the form
  fakeUserApi(guard);
  await usersPage.goto();
  await usersPage.addUser.click();

  // Fill in the form and send it
  await usersPage.fillForm(NEW_USER);
  await usersPage.createUser.click();

  // Check the message with the answer of the API
  await expect(usersPage.lastChange).toContainText(`Sam Tester created · ${NEW_USER_ID}`);
  await expect(usersPage.lastChange).toContainText('201');
  await expect(usersPage.form).toBeHidden();
  await logVerified('last change', usersPage.lastChange);
});

// Negative: two users cannot have the same email
test('an email that exists gives an error', { tag: '@negative', annotation: tc('TC-USR-005') }, async ({ usersPage, guard }) => {
  // Open the page and the form
  fakeUserApi(guard, { emailExists: true });
  await usersPage.goto();
  await usersPage.addUser.click();

  // Fill in the form and send it
  await usersPage.fillForm(NEW_USER);
  await usersPage.createUser.click();

  // Check the error. The form stays open
  await expect(usersPage.formError).toHaveText('409: another user already has this email.');
  await logVerified('error', usersPage.formError);
});
