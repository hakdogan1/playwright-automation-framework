// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { ADDRESS, MIA, OTHER_USER } from '../../data/02_api-testing/api.data';
import { addressListSchema, addressSchema, sessionSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, API_USER } from '../../utils/credentials';
import type { PracticeApi } from '../../utils/practice-api';
import { logValue } from '../../utils/log';

const readAddresses = async (api: PracticeApi, userId: string, token: string) =>
  addressListSchema.parse(await (await api.get(`/users/${userId}/addresses`, { token })).json()).data;

// Positive: the address is in the list, and after the delete it is not
test('customer can add and delete an address', { tag: '@destructive', annotation: tc('TC-API-026') }, async ({ api }) => {
  // Sign in as a customer
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Add the address
  const created = await api.post(`/users/${MIA.id}/addresses`, { token, data: ADDRESS });

  // Check the new address
  expect(created.status()).toBe(201);
  const address = addressSchema.parse(await created.json());
  expect(address).toMatchObject(ADDRESS);
  expect(await readAddresses(api, MIA.id, token)).toContainEqual(address);

  // Delete the address
  const deleted = await api.delete(`/users/${MIA.id}/addresses/${address.id}`, { token });
  expect(deleted.status()).toBe(204);

  // Check that the address is gone
  expect(await readAddresses(api, MIA.id, token)).not.toContainEqual(address);
  logValue('deleted address', address.id);
});

// Negative: a customer may change only the own data
test('customer cannot add an address for another user', { tag: '@negative', annotation: tc('TC-API-027') }, async ({ api }) => {
  // Remember the addresses of the other user
  const addresses = await readAddresses(api, OTHER_USER.id, ADMIN_TOKEN);

  // Sign in as a customer
  const signIn = await api.post('/sessions', { data: API_USER });
  const { token } = sessionSchema.parse(await signIn.json());

  // Add an address for the other user
  const response = await api.post(`/users/${OTHER_USER.id}/addresses`, { token, data: ADDRESS });

  // Check the error
  expect(response.status()).toBe(403);
  expect(await response.json()).toMatchObject({ error: 'forbidden' });

  // Check that the addresses are the same
  expect(await readAddresses(api, OTHER_USER.id, ADMIN_TOKEN)).toEqual(addresses);
  logValue('status', response.status());
});
