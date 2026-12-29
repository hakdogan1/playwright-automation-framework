import type { Locator, Page } from '@playwright/test';
import { pauseClock } from '../../utils/clock';
import { moduleHeading, openModule } from '../../utils/module';

export type NotificationKind = 'success' | 'info' | 'warning' | 'error';

/** /ui-testing/notifications/ — toasts with auto-dismiss (success/info 3.2 s, warning 4.5 s; error stays). */
export class NotificationsPage {
  static readonly path = '/ui-testing/notifications/';
  readonly heading: Locator;
  readonly region: Locator;
  readonly emptyState: Locator;
  /** All toasts in display order. */
  readonly toasts: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Notifications');
    this.region = page.getByTestId('toast-region');
    this.emptyState = this.region.getByText(/^No notifications yet\./);
    this.toasts = this.region.getByTestId(/^toast-(success|info|warning|error)-message$/);
  }

  trigger(kind: NotificationKind): Locator {
    return this.page.getByTestId('notification-controls').getByRole('button', { name: kind[0]?.toUpperCase() + kind.slice(1), exact: true });
  }

  toast(kind: NotificationKind): Locator {
    return this.region.getByTestId(`toast-${kind}-message`);
  }

  /** The clock is stopped: only advance() moves the time. */
  async goto(): Promise<void> {
    await this.page.clock.install();
    await openModule(this.page, { path: NotificationsPage.path, heading: this.heading, ready: this.trigger('success') });
    await pauseClock(this.page);
  }

  async advance(ms: number): Promise<void> {
    await this.page.clock.runFor(ms);
  }
}
