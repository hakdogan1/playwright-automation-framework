import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openWithPausedClock } from '../../../utils/module';

/** /ui-testing/lazy-load/ — the button mounts a panel 1.2 s after the click. */
export class LazyLoadPage {
  static readonly path = '/ui-testing/lazy-load/';
  readonly heading: Locator;
  readonly trigger: Locator;
  readonly panel: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Lazy Loaded Elements');
    const demo = page.getByTestId('lazy-load-demo');
    this.trigger = demo.getByTestId('lazy-trigger');
    this.panel = demo.getByTestId('lazy-panel');
  }

  async goto(): Promise<void> {
    await openWithPausedClock(this.page, { path: LazyLoadPage.path, heading: this.heading, ready: this.trigger });
  }

  async advance(ms: number): Promise<void> {
    await this.page.clock.runFor(ms);
  }

  /** A removed panel stays in the DOM until its exit animation ends, which needs real time. */
  async resumeRealTime(): Promise<void> {
    await this.page.clock.resume();
  }
}
