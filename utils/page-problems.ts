import type { Page } from '@playwright/test';

/** What went wrong in the browser while a page was open. */
export interface PageProblems {
  /** Uncaught errors and console errors. */
  errors: string[];
  /** Files of the site itself that did not load. */
  files: string[];
}

/**
 * Starts to collect problems. Call it before the page opens.
 * Not a problem: requests the production guard blocks, and requests the browser stops itself (ERR_ABORTED).
 * "Failed to load resource" is only the console's copy of a missing file, so it is not counted twice.
 */
export function collectPageProblems(page: Page): PageProblems {
  const problems: PageProblems = { errors: [], files: [] };
  const ownFile = (url: string) => new URL(url).host === new URL(page.url()).host;

  page.on('pageerror', (error) => problems.errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) problems.errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && ownFile(response.url())) problems.files.push(`${response.status()} ${new URL(response.url()).pathname}`);
  });
  page.on('requestfailed', (request) => {
    const reason = request.failure()?.errorText ?? 'unknown';
    if (!/ERR_BLOCKED_BY_CLIENT|ERR_ABORTED/.test(reason) && ownFile(request.url())) problems.files.push(`${reason} ${new URL(request.url()).pathname}`);
  });
  return problems;
}
