import type { Locator } from '@playwright/test';

/** Writes to the console what the page really showed. Call it after the expect, so it only runs when the check passed. */
export async function logVerified(what: string, locator: Locator): Promise<void> {
  const text = await locator.evaluate((element) => (element instanceof HTMLInputElement ? element.value : element.textContent));
  console.log(`Verified ${what}: "${text}"`);
}
