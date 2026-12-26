/**
 * npm run report:jenkins -- <run folder> <trend folder>
 * Builds the Allure report of one Jenkins run, with the build details and the trend of the earlier builds.
 * The trend folder must outlive the workspace. It holds only counts, durations and build numbers.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TRENDS = ['history-trend.json', 'duration-trend.json', 'retry-trend.json', 'categories-trend.json'];
const [run, trendDir] = process.argv.slice(2);
const { JOB_NAME, BUILD_NUMBER, BUILD_URL, SUITE } = process.env;

if (!run || !trendDir || !JOB_NAME || !BUILD_NUMBER || !BUILD_URL) {
  console.error('[allure] usage, in a Jenkins build: npm run report:jenkins -- <run folder> <trend folder>');
  process.exit(2);
}

const results = join(run, 'allure-results');
const report = join(run, 'allure');

writeFileSync(join(results, 'executor.json'), JSON.stringify({
  name: 'Jenkins',
  type: 'jenkins',
  buildOrder: Number(BUILD_NUMBER),
  buildName: `${JOB_NAME} #${BUILD_NUMBER}${SUITE ? ` (${SUITE})` : ''}`,
  buildUrl: BUILD_URL,
  // No reportUrl: the trend would open it inside the report frame, where the Jenkins login is not sent.
  reportName: 'Allure Report',
}));

const isTrend = (file: string) => {
  try {
    return Array.isArray(JSON.parse(readFileSync(file, 'utf8')));
  } catch {
    return false;
  }
};

mkdirSync(trendDir, { recursive: true });
for (const name of TRENDS) {
  const saved = join(trendDir, name);
  if (!existsSync(saved)) continue;
  // A damaged file must not cost the report: that trend starts again.
  if (isTrend(saved)) copyFileSync(saved, join(results, name));
  else console.warn(`[allure] ${name} is damaged, its trend starts again`);
}

// The allure2 view can turn off Google Analytics; the default (awesome) view cannot.
execFileSync('npx', ['--no-install', 'allure', 'allure2', results, '--output', report, '--name', 'QA Practice'], {
  stdio: 'inherit',
  env: { ...process.env, ALLURE_NO_ANALYTICS: 'true' },
});

for (const name of TRENDS) copyFileSync(join(report, 'widgets', name), join(trendDir, name));
