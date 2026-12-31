// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { ADMIN, newUser, USER_WITH_ORDERS } from '../../data/02_api-testing/api.data';
import { changedRoleSchema, sessionSchema, userSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, API_USER } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// Positive: the whole life of a user
test('admin can add, change and delete a user', { tag: '@destructive', annotation: tc('TC-API-003') }, async ({ api }) => {
  const user = newUser();

  // Add the user
  const created = await api.post('/users', { token: ADMIN_TOKEN, data: user });

  // Check the new user
  expect(created.status()).toBe(201);
  const { id, ...saved } = userSchema.parse(await created.json());
  expect(saved).toMatchObject({ ...user, role: 'customer', isActive: true });

  // Change the last name
  const changed = await api.patch(`/users/${id}`, { token: ADMIN_TOKEN, data: { lastName: 'Changed' } });
  expect(changed.status()).toBe(200);

  // Read the user again: only the last name is different
  const read = await api.get(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(userSchema.parse(await read.json())).toMatchObject({ ...user, id, lastName: 'Changed' });

  // Delete the user
  const deleted = await api.delete(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);

  // Check that the user is gone
  const gone = await api.get(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(gone.status()).toBe(404);
  logValue('deleted user', id);
});

// Negative: two users cannot have the same email
test('admin cannot add a user with an email that exists', { tag: '@negative', annotation: tc('TC-API-004') }, async ({ api }) => {
  // Add a user with the email of Mia
  const response = await api.post('/users', { token: ADMIN_TOKEN, data: { ...newUser(), email: API_USER.email } });

  // Check the error
  expect(response.status()).toBe(409);
  expect(await response.json()).toMatchObject({ error: 'conflict' });
  logValue('status', response.status());
});

// Special: a customer may not read the list of all users
test('customer cannot see the list of users', { tag: '@negative', annotation: tc('TC-API-005') }, async ({ api }) => {
  // Sign in as a customer
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Ask for all users
  const response = await api.get('/users', { token });

  // Check the error. No user is in the answer
  expect(response.status()).toBe(403);
  const error: unknown = await response.json();
  expect(error).toMatchObject({ error: 'forbidden' });
  expect(error).not.toHaveProperty('data');
  logValue('status', response.status());
});

// Positive: only the role changes, and the answer says who changed it
test('admin can change the role of a user', { tag: '@destructive', annotation: tc('TC-API-015') }, async ({ api }) => {
  // Add a customer
  const user = newUser();
  const created = await api.post('/users', { token: ADMIN_TOKEN, data: user });
  const { id } = userSchema.parse(await created.json());

  // Change the role
  const response = await api.put(`/users/${id}`, { token: ADMIN_TOKEN, data: { role: 'qa' } });

  // Check the answer
  expect(response.status()).toBe(200);
  const admin = userSchema.parse(await (await api.get(`/users/${ADMIN.id}`, { token: ADMIN_TOKEN })).json());
  expect(changedRoleSchema.parse(await response.json())).toMatchObject({ id, role: 'qa', updatedBy: admin.email });

  // Read the user again: the role is saved, the name is the same
  const read = await api.get(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(userSchema.parse(await read.json())).toMatchObject({ ...user, id, role: 'qa' });

  // Delete the user
  const deleted = await api.delete(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);
  logValue('user with the new role', id);
});

// Negative: the orders still need their customer
test('admin cannot delete a user with orders', { tag: '@negative', annotation: tc('TC-API-016') }, async ({ api }) => {
  // Delete a customer who has orders
  const response = await api.delete(`/users/${USER_WITH_ORDERS.id}`, { token: ADMIN_TOKEN });

  // Check the error
  expect(response.status()).toBe(409);
  expect(await response.json()).toEqual({ error: 'conflict', message: 'This user has orders or reviews and cannot be deleted' });

  // Check that the user is still there
  const read = await api.get(`/users/${USER_WITH_ORDERS.id}`, { token: ADMIN_TOKEN });
  expect(read.status()).toBe(200);
  logValue('status', response.status());
});
