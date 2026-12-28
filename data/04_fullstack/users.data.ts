/** Test data of /full-stack-testing/users/. The answers of the API are fake, so no user is created. */
export const USERS_PATH = '/full-stack-testing/users/';

export const MIA = { id: 'u-1002', firstName: 'Mia', lastName: 'Schmidt', email: 'mia.schmidt@example.test', phone: null, role: 'customer', isActive: true } as const;
export const TOM = { id: 'u-1003', firstName: 'Tom', lastName: 'Baker', email: 'tom.baker@example.test', phone: null, role: 'qa', isActive: false } as const;

export type NewUser = { firstName: string; lastName: string; email: string };
export const NEW_USER: NewUser = { firstName: 'Sam', lastName: 'Tester', email: 'sam.tester@example.test' };
export const NEW_USER_ID = 'u-1050';
