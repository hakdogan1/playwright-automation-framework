import type { Page } from '@playwright/test';

declare global {
  interface Window {
    __pqfCopied?: string[];
  }
}

/**
 * Replaces the clipboard of the page. The real one belongs to the whole computer, so parallel tests would read
 * the text of each other. Call this before the page opens.
 */
export async function fakeClipboard(page: Page, { refuse = false } = {}): Promise<void> {
  await page.addInitScript((refused) => {
    window.__pqfCopied = [];
    navigator.clipboard.writeText = (text) => {
      if (refused) return Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
      window.__pqfCopied?.push(text);
      return Promise.resolve();
    };
  }, refuse);
}

/** Every text that the page copied, in order. */
export async function copiedTexts(page: Page): Promise<string[]> {
  return page.evaluate(() => window.__pqfCopied ?? []);
}
