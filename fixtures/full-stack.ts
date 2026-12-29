import { mergeTests } from '@playwright/test';
import { test as pages } from './index';
import { test as database } from './db';

/** Full Stack tests on this computer: the pages, the API and the database together. */
export const test = mergeTests(pages, database);

export { expect, tc } from './index';
