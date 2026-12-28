import type { NetworkGuard } from '../core/guard/guard';
import { MIA, NEW_USER, NEW_USER_ID, TOM } from '../data/04_fullstack/users.data';

/**
 * Answers the calls of /full-stack-testing/users/ like qapractice-api does, so the tests never change the shared
 * online database. With `emailExists` the API refuses a new user.
 */
export function fakeUserApi(guard: NetworkGuard, { emailExists = false } = {}): void {
  const path = (rest: string) => new RegExp(`/api/v1${rest}$`);
  const page = <T>(data: T[]) => ({ data, page: 1, limit: 10, total: data.length, totalPages: 1 });

  guard.mock({ url: path('/health'), json: { mode: 'online', api: 'connected', database: 'connected', nextResetAt: null } });
  guard.mock({ url: path('/users\\?.*search=Mia.*'), json: page([MIA]) });
  guard.mock({ url: path('/users\\?.*search=.*'), json: page([]) });
  guard.mock({ url: path('/users\\?.*'), json: page([TOM, MIA]) });
  guard.mock({
    url: path('/users'),
    method: 'POST',
    ...(emailExists
      ? { status: 409, json: { error: 'conflict', message: 'Email already exists' } }
      : { status: 201, json: { ...NEW_USER, id: NEW_USER_ID, phone: null, role: 'customer', isActive: true } }),
  });
}
