// https://qapractice.hakdogan.com/db-testing/

import { test, expect, tc } from '../../fixtures/db';
import { newUser } from '../../data/02_api-testing/api.data';
import { FOREIGN_KEY_VIOLATION, NO_PERMISSION, UNIQUE_VIOLATION, UNKNOWN_USER_ID } from '../../data/03_db-testing/db.data';
import { API_USER } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// The rules of the tables. The writer takes every change back, so no data stays

// Negative: two users cannot have the same email
test('the same email cannot be saved twice', { tag: '@negative', annotation: tc('TC-DB-004') }, async ({ writer }) => {
  // Save a user with the email of Mia
  const save = writer.query("INSERT INTO users (email, first_name, last_name) VALUES ($1, 'Sam', 'Tester')", [API_USER.email]);

  // Check the error of the database
  await expect(save).rejects.toMatchObject({ code: UNIQUE_VIOLATION, constraint: 'users_email_key' });
  logValue('error code', UNIQUE_VIOLATION);
});

// Negative: every order needs a customer
test('an order without a customer cannot be saved', { tag: '@negative', annotation: tc('TC-DB-005') }, async ({ writer }) => {
  // Save an order for a user that does not exist
  const save = writer.query('INSERT INTO orders (user_id, total) VALUES ($1, 10)', [UNKNOWN_USER_ID]);

  // Check the error of the database
  await expect(save).rejects.toMatchObject({ code: FOREIGN_KEY_VIOLATION, constraint: 'orders_user_id_fkey' });
  logValue('error code', FOREIGN_KEY_VIOLATION);
});

// Positive: no address stays without its user
test('the addresses are deleted with the user', { tag: '@functional', annotation: tc('TC-DB-006') }, async ({ writer }) => {
  // Save a user with an address
  const { email, firstName, lastName } = newUser();
  const saved = await writer.query<{ id: number }>('INSERT INTO users (email, first_name, last_name) VALUES ($1, $2, $3) RETURNING id', [email, firstName, lastName]);
  const userId = saved.rows[0]!.id;
  await writer.query("INSERT INTO addresses (user_id, type, street, city, postal_code, country) VALUES ($1, 'shipping', 'Test Street 1', 'Berlin', '10115', 'DE')", [userId]);

  // Check that the address is there
  const readAddresses = async () => (await writer.query<{ city: string }>('SELECT city FROM addresses WHERE user_id = $1', [userId])).rows;
  expect(await readAddresses()).toEqual([{ city: 'Berlin' }]);

  // Delete the user
  await writer.query('DELETE FROM users WHERE id = $1', [userId]);

  // Check that the address is gone
  expect(await readAddresses()).toEqual([]);
  logValue('deleted user', userId);
});

// Negative: the read-only user is really read-only
test('the read-only user cannot change data', { tag: '@negative', annotation: tc('TC-DB-008') }, async ({ reader }) => {
  // Try to change a price. The condition is never true, so even without the rule no price changes
  const change = reader.query('UPDATE products SET price = 0 WHERE false');

  // Check the error of the database
  await expect(change).rejects.toMatchObject({ code: NO_PERMISSION });
  logValue('error code', NO_PERMISSION);
});
