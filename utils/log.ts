import type { Locator } from '@playwright/test';

/** Writes to the console what the page really showed. Call it after the expect, so it only runs when the check passed. */
export async function logVerified(what: string, locator: Locator): Promise<void> {
  const text = await locator.evaluate((element) => {
    if (element instanceof HTMLSelectElement) return element.selectedOptions[0]?.textContent;
    if (!(element instanceof HTMLInputElement)) return element.textContent;
    if (element.type === 'checkbox' || element.type === 'radio') return element.checked ? 'checked' : 'not checked';
    return element.value;
  });
  console.log(`Verified ${what}: "${text}"`);
}

/** The same for API tests, which have no page. */
export function logValue(what: string, value: string | number): void {
  console.log(`Verified ${what}: "${value}"`);
}
