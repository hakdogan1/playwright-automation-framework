// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { ADMIN, newUser } from '../../data/02_api-testing/api.data';
import { auditPageSchema, userSchema } from '../../data/02_api-testing/schemas';
import { ADMIN_TOKEN, QA_TOKEN } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// Positive: every change leaves a line with the name of the person
test('admin can see who added a user', { tag: '@destructive', annotation: tc('TC-API-030') }, async ({ api }) => {
  // Add a user
  const { email, ...names } = newUser();
  const created = await api.post('/users', { token: ADMIN_TOKEN, data: { email, ...names } });
  const { id } = userSchema.parse(await created.json());

  // Ask for the newest lines about new users
  const response = await api.get('/audit-log', { token: ADMIN_TOKEN, params: { action: 'user.created', limit: 100 } });

  // Check the line of this user
  expect(response.status()).toBe(200);
  const { data } = auditPageSchema.parse(await response.json());
  const admin = userSchema.parse(await (await api.get(`/users/${ADMIN.id}`, { token: ADMIN_TOKEN })).json());
  expect(data.filter(({ details }) => details.email === email)).toMatchObject([
    { action: 'user.created', entity: 'user', entityId: Number(id.replace('u-', '')), changedBy: admin.email },
  ]);

  // Delete the user
  const deleted = await api.delete(`/users/${id}`, { token: ADMIN_TOKEN });
  expect(deleted.status()).toBe(204);
  logValue('user in the change log', id);
});

// Negative: only an admin may read the change log
test('QA cannot see the change log', { tag: '@negative', annotation: tc('TC-API-031') }, async ({ api }) => {
  // Ask for the change log with the token of a tester
  const response = await api.get('/audit-log', { token: QA_TOKEN });

  // Check the error. No line is in the answer
  expect(response.status()).toBe(403);
  const error: unknown = await response.json();
  expect(error).toMatchObject({ error: 'forbidden' });
  expect(error).not.toHaveProperty('data');
  logValue('status', response.status());
});
