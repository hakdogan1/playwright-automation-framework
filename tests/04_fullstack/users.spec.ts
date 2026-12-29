// https://qapractice.hakdogan.com/full-stack-testing/users/

import { test, expect, tc } from '../../fixtures';
import { NEW_USER, NEW_USER_ID } from '../../data/04_fullstack/users.data';
import { fakeUserApi } from '../../utils/fake-user-api';
import { logVerified } from '../../utils/log';

// The page is real, but the API answers are fake: no user is created
// fakeUserApi gives the answers of the API

// Positive: a new user can be added
test('a new user can be added', { tag: '@smoke', annotation: tc('TC-USR-004') }, async ({ usersPage, guard }) => {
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
