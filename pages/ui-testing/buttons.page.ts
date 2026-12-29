import { expect, type Locator, type Page } from '@playwright/test';
import { waitForHydration } from '../../utils/ready';

/** /ui-testing/buttons/ — click, hover, disabled and loading buttons. */
export class ButtonsPage {
  static readonly path = '/ui-testing/buttons/';

  readonly heading: Locator;
  readonly clickButton: Locator;
  readonly hoverButton: Locator;
  readonly hoverTooltip: Locator;
  readonly disabledButton: Locator;
  readonly loadingButton: Locator;
  readonly feedbackPanel: Locator;
  readonly feedbackMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Buttons' });
    this.clickButton = page.getByRole('button', { name: 'Click Me', exact: true });
    this.hoverButton = page.getByRole('button', { name: 'Hover Over Me', exact: true });
    this.hoverTooltip = page.getByTestId('btn-hover-tooltip');
    this.disabledButton = page.getByRole('button', { name: 'Disabled Button', exact: true });
    // The accessible name changes (Click to Load → Loading… → Loaded), so the test id is the stable hook.
    this.loadingButton = page.getByTestId('btn-loading');
    this.feedbackPanel = page.getByTestId('btn-feedback-panel');
    this.feedbackMessage = page.getByTestId('btn-feedback-message');
  }

  async goto(): Promise<void> {
    await this.page.goto(ButtonsPage.path);
    await expect(this.heading).toBeVisible();
    await waitForHydration(this.clickButton);
  }
}
