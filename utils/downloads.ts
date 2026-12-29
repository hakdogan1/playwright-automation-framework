import { readFileSync } from 'node:fs';
import type { Download, Page } from '@playwright/test';

export interface CapturedDownload {
  download: Download;
  name: string;
  /** The file content. Kept in memory only; never attach it to evidence (it may hold personal data). */
  bytes: Buffer;
}

/**
 * Runs `trigger` and returns the download it starts. Playwright saves the file when the download
 * starts, so reading it later is safe even after the page revokes the blob: URL.
 */
export async function captureDownload(page: Page, trigger: () => Promise<void>): Promise<CapturedDownload> {
  const [download] = await Promise.all([page.waitForEvent('download'), trigger()]);
  const failure = await download.failure();
  if (failure) throw new Error(`Download of "${download.suggestedFilename()}" failed: ${failure}`);
  return { download, name: download.suggestedFilename(), bytes: readFileSync(await download.path()) };
}
