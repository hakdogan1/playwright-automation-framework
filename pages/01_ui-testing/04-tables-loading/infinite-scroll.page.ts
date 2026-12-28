import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openWithPausedClock } from '../../../utils/module';

/** /ui-testing/infinite-scroll/ — a scroll box that appends 12 items per load (350 ms) up to 60. */
export class InfiniteScrollPage {
  static readonly path = '/ui-testing/infinite-scroll/';
  readonly heading: Locator;
  readonly scroller: Locator;
  readonly items: Locator;
  readonly loader: Locator;
  readonly end: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Infinite Scroll');
    this.scroller = page.getByTestId('inf-scroller');
    this.items = this.scroller.locator('[data-testid^="inf-item-"]');
    this.loader = this.scroller.getByTestId('inf-loader');
    this.end = this.scroller.getByText('End of stream', { exact: true });
  }

  item(n: number): Locator {
    return this.scroller.getByTestId(`inf-item-${n}`);
  }

  /**
   * Scrolls the box so that `gapPx` pixels remain below the visible area (0 = the very bottom).
   * Setting scrollTop fires a real scroll event; the wheel is not used because it is not
   * available the same way on the mobile (touch) project.
   *
   * Resolves once the browser has dispatched that scroll event (it is delivered with the next
   * rendering update, not synchronously: measured 2026-11-24, Firefox missed loads otherwise).
   * React handles scroll in the capture phase at its root, so the app's handler has run by then.
   */
  async scrollToGap(gapPx = 0): Promise<void> {
    await this.scroller.evaluate(
      (el, gap) =>
        new Promise<void>((resolve) => {
          const target = el.scrollHeight - el.clientHeight - gap;
          if (Math.abs(el.scrollTop - target) < 1) return resolve();
          el.addEventListener('scroll', () => resolve(), { once: true });
          el.scrollTop = target;
        }),
      gapPx,
    );
  }

  async goto(): Promise<void> {
    await openWithPausedClock(this.page, { path: InfiniteScrollPage.path, heading: this.heading, ready: this.scroller });
  }

  async advance(ms: number): Promise<void> {
    await this.page.clock.runFor(ms);
  }
}
