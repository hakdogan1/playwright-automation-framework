// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { MIA, WRONG_PASSWORD } from '../../data/02_api-testing/api.data';
import { sessionSchema } from '../../data/02_api-testing/schemas';
import { API_USER } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// Positive: the token of a sign-in really works
test('user can sign in', { tag: '@destructive', annotation: tc('TC-API-001') }, async ({ api }) => {
  // Sign in
  const response = await api.post('/sessions', { data: API_USER });

  // Check the answer
  expect(response.status()).toBe(201);
  const session = sessionSchema.parse(await response.json());
  expect(session.userId).toBe(MIA.id);

  // Use the token to read the own profile
  const profile = await api.get(`/users/${MIA.id}`, { token: session.token });

  // Check the profile
  expect(profile.status()).toBe(200);
  expect(await profile.json()).toMatchObject({ id: MIA.id, email: API_USER.email });
  logValue('signed in user', session.userId);
});

// Negative: a wrong password gives no token
test('user cannot sign in with a wrong password', { tag: '@negative', annotation: tc('TC-API-002') }, async ({ api }) => {
  // Sign in with a wrong password
  const response = await api.post('/sessions', { data: { email: API_USER.email, password: WRONG_PASSWORD } });

  // Check the error
  expect(response.status()).toBe(401);
  const error: unknown = await response.json();
  expect(error).toMatchObject({ error: 'unauthorized' });
  expect(error).not.toHaveProperty('token');
  logValue('status', response.status());
});

// Positive: after the sign-out the token is worth nothing
test('user can sign out', { tag: '@destructive', annotation: tc('TC-API-013') }, async ({ api }) => {
  // Sign in
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Check that the token works
  const before = await api.get(`/users/${MIA.id}`, { token });
  expect(before.status()).toBe(200);

  // Sign out
  const response = await api.delete('/sessions/current', { token });
  expect(response.status()).toBe(204);

  // Check that the same token does not work any more
  const after = await api.get(`/users/${MIA.id}`, { token });
  expect(after.status()).toBe(401);
  expect(await after.json()).toMatchObject({ error: 'unauthorized' });
  logValue('status after the sign-out', after.status());
});

// Negative: orders are private
test('user cannot see orders without a token', { tag: '@negative', annotation: tc('TC-API-014') }, async ({ api }) => {
  // Ask for the orders without a token
  const response = await api.get('/orders');

  // Check the error. No order is in the answer
  expect(response.status()).toBe(401);
  const error: unknown = await response.json();
  expect(error).toMatchObject({ error: 'unauthorized' });
  expect(error).not.toHaveProperty('data');
  logValue('status', response.status());
});
