/**
 * CLI: node scripts/test-counts.ts [--write]
 * test-counts.json has the number of tests. hakdogan.com reads it from GitHub and shows it.
 * Without --write it only checks the file and fails (exit 1) when a number is old.
 */
import { execFileSync } from 'node:child_process';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

const FILE = 'test-counts.json';

/** Test cases (TC-IDs) in these folders of tests/. */
function testCases(...folders: string[]): number {
  const files = folders.flatMap((folder) => globSync(`tests/${folder}/**/*.spec.ts`));
  return new Set(files.flatMap((file) => readFileSync(file, 'utf8').match(/TC-[A-Z]+-\d+/g) ?? [])).size;
}

/** Tests that Playwright would run with these options. */
function tests(...options: string[]): number {
  const list = execFileSync('npx', ['playwright', 'test', '--list', '--project=qa-practice-chromium', ...options], { encoding: 'utf8' });
  return Number(/Total: (\d+) tests?/.exec(list)?.[1]);
}

const counts = {
  total: testCases('*'),
  ui: testCases('00_home', '01_ui-testing'),
  demoShop: testCases('05_demo-shop'),
  apiDbFullStack: testCases('02_api-testing', '03_db-testing', '04_fullstack'),
  smoke: tests('--grep', '@smoke'),
  regression: tests('--project=qa-practice-mobile'),
};
if (counts.total !== counts.ui + counts.demoShop + counts.apiDbFullStack) throw new Error('[test-counts] A folder of tests/ is in no group.');

const text = `${JSON.stringify(counts, null, 2)}\n`;
if (process.argv.includes('--write')) writeFileSync(FILE, text);
if (readFileSync(FILE, 'utf8') !== text) {
  console.error(`[test-counts] FAIL: ${FILE} is old. Run: npm run counts`);
  process.exit(1);
}
console.log(`[test-counts] PASS: ${counts.total} test cases`);
