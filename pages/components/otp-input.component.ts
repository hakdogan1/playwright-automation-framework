import type { Locator } from '@playwright/test';

/** Six single-digit boxes with auto-advance, addressed by test id `<prefix><index>`. */
export class OtpInput {
  constructor(
    private readonly root: Locator,
    private readonly prefix: string,
  ) {}

  box(index: number): Locator {
    return this.root.getByTestId(`${this.prefix}${index}`);
  }
}
