// https://qapractice.hakdogan.com/full-stack-testing/users/

import { test, expect, tc } from '../../fixtures/full-stack';
import { newUser } from '../../data/02_api-testing/api.data';
import { ADMIN_TOKEN } from '../../utils/credentials';
import { logVerified } from '../../utils/log';

// Creates a real user in the practice database on this computer and deletes it at the end

// Positive: a user added on the page is really saved
test('a user added on the page is in the API and the DB', { tag: '@destructive', annotation: tc('TC-USR-006') }, async ({ usersPage, api, reader }) => {
  // Open the page and the form
  const user = newUser();
  await usersPage.goto();
  await usersPage.addUser.click();

  // UI: add the user
  await usersPage.fillForm(user);
  await usersPage.createUser.click();

  // Check the message on the page and remember the user number
  await expect(usersPage.lastChange).toContainText(/Sam Tester created · u-\d+/);
  const userId = /u-(\d+)/.exec(await usersPage.lastChange.innerText())![1]!;

  // API: read the same user
  const response = await api.get(`/users/u-${userId}`, { token: ADMIN_TOKEN });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: `u-${userId}`, ...user, role: 'customer', isActive: true });

  // DB: read the same user
  const { rows } = await reader.query('SELECT id, first_name, last_name, role, status FROM users WHERE email = $1', [user.email]);
  expect(rows).toEqual([{ id: Number(userId), first_name: user.firstName, last_name: user.lastName, role: 'customer', status: 'active' }]);
  await logVerified('last change', usersPage.lastChange);

  // Delete the user
  const deleted = await api.delete(`/users/u-${userId}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);
});
