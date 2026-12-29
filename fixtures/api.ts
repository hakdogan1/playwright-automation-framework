import { PRACTICE_API } from '../app.config';
import { test as core } from '../core/fixtures';
import { buildPolicy } from '../core/guard/policy';
import { PracticeApi } from '../utils/practice-api';

const apiUrl = (testEnv: string) => (testEnv === 'production' ? PRACTICE_API.production : PRACTICE_API.local);

/** API tests: no page, only requests. The guard allows only the API, and online only reading. */
export const test = core.extend<{ api: PracticeApi }>({
  // On this computer the policy of the project stays: it blocks the online API.
  guardPolicy: async ({ guardPolicy, testEnv }, use) =>
    use(testEnv === 'production' ? buildPolicy({ env: testEnv, appHosts: [new URL(apiUrl(testEnv)).host] }) : guardPolicy),
  api: async ({ request, testEnv }, use) => use(new PracticeApi(request, apiUrl(testEnv))),
});

export { expect, tc } from '../core/fixtures';
