import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';
import { z } from 'zod';

/** Every login of the tests. Wrong passwords and other negative values are test data: see data/. */
const schema = z.object({
  LOGIN_EMAIL: z.email(),
  LOGIN_PASSWORD: z.string().min(1),
  API_USER_EMAIL: z.email(),
  API_USER_PASSWORD: z.string().min(1),
  API_QA_TOKEN: z.string().min(1),
  API_ADMIN_TOKEN: z.string().min(1),
});
type Credentials = z.infer<typeof schema>;

/** The public demo logins of QA Practice. They are used when a variable is not set, for example in CI. */
const EXAMPLE = resolve(__dirname, '../.env.example');
const DEMO = existsSync(EXAMPLE) ? parseEnv(readFileSync(EXAMPLE, 'utf8')) : {};

export function readCredentials(source: Record<string, string | undefined> = process.env): Credentials {
  const names = Object.keys(schema.shape) as (keyof Credentials)[];
  const result = schema.safeParse(Object.fromEntries(names.map((name) => [name, source[name] || DEMO[name]])));
  if (result.success) return result.data;
  // Only the names: a value can be a real password.
  const wrong = [...new Set(result.error.issues.map((issue) => String(issue.path[0])))];
  throw new Error(`[credentials] Not valid: ${wrong.join(', ')}. Check your .env file (see .env.example).`);
}

const credentials = readCredentials();

export const LOGIN_USER = { email: credentials.LOGIN_EMAIL, password: credentials.LOGIN_PASSWORD };
/** A customer of the practice API. The id of this user is in data/02_api-testing/api.data.ts. */
export const API_USER = { email: credentials.API_USER_EMAIL, password: credentials.API_USER_PASSWORD };
export const QA_TOKEN = credentials.API_QA_TOKEN;
export const ADMIN_TOKEN = credentials.API_ADMIN_TOKEN;
