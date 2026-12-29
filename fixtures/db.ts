import { Client, type ClientConfig } from 'pg';
import { test as apiTest } from './api';

/** Only the database on this computer. The online database is never opened from a test. */
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

function connection(name: 'READER_URL' | 'WRITER_URL'): ClientConfig {
  const value = process.env[name];
  if (!value) throw new Error(`[db] ${name} is missing. Start the database tests with: npm run test:db`);
  const url = new URL(value);
  if (!LOCAL_HOSTS.includes(url.hostname)) throw new Error('[db] The database tests run only against the database on this computer.');
  // Only these parts: a "?host=" in the address would win over the host checked above.
  return {
    host: url.hostname,
    port: Number(url.port || 5432),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionTimeoutMillis: 5_000,
    options: '-c lock_timeout=5000',
  };
}

/** Database tests: the API of the test, plus two connections to PostgreSQL. */
export const test = apiTest.extend<{ reader: Client; writer: Client }>({
  // Can only read (SELECT).
   
  reader: async ({}, use) => {
    const client = new Client(connection('READER_URL'));
    await client.connect();
    try {
      await use(client);
    } finally {
      await client.end();
    }
  },
  // Can change data. Everything happens in one transaction that is always taken back, so nothing stays.
   
  writer: async ({}, use) => {
    const client = new Client(connection('WRITER_URL'));
    await client.connect();
    try {
      await client.query('BEGIN');
      await use(client);
      await client.query('ROLLBACK');
    } finally {
      await client.end();
    }
  },
});

export { expect, tc } from './api';
