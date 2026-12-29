import type { FrameLocator, Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/frames/ has 12 scenarios with frames and shadow roots. Each one works in its tab "Try it". */
export class FramesPage {
  static readonly path = '/ui-testing/frames/';

  readonly heading: Locator;
  readonly scenarioLinks: Locator;
  /** TC-FRAME-001: a button inside one frame. */
  readonly simpleFrame: FrameLocator;
  readonly simpleSend: Locator;
  readonly simpleStatus: Locator;
  /** TC-FRAME-002: a form in a frame inside another frame. The page counts its messages. */
  readonly nestedForm: FrameLocator;
  readonly nestedMessage: Locator;
  readonly nestedSubmit: Locator;
  readonly nestedCounter: Locator;
  readonly nestedLast: Locator;
  /** TC-SHADOW-006: a button inside an open shadow root. */
  readonly shadowIncrement: Locator;
  readonly shadowCount: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'iFrames & Shadow DOM');
    this.scenarioLinks = page.getByRole('navigation', { name: 'Scenario index' }).getByRole('link');
    this.simpleFrame = page.getByTestId('simple-frame').contentFrame();
    this.simpleSend = this.simpleFrame.getByRole('button', { name: 'Send', exact: true });
    this.simpleStatus = this.simpleFrame.getByRole('status');
    this.nestedForm = page.getByTestId('outer-frame').contentFrame().getByTestId('inner-frame').contentFrame();
    this.nestedMessage = this.nestedForm.getByLabel('Message', { exact: true });
    this.nestedSubmit = this.nestedForm.getByRole('button', { name: 'Submit', exact: true });
    this.nestedCounter = page.getByTestId('nested-counter');
    this.nestedLast = page.getByTestId('nested-last');
    const shadowHost = page.getByTestId('open-shadow-host');
    this.shadowIncrement = shadowHost.getByRole('button', { name: 'Increment', exact: true });
    this.shadowCount = shadowHost.getByTestId('shadow-count');
  }

  /** The line below a scenario that shows what the page received. */
  result(scenarioId: string): Locator {
    return this.page.getByTestId(`${scenarioId.toLowerCase()}-result`);
  }

  async openScenario(scenarioId: string): Promise<void> {
    await this.page.getByTestId(scenarioId).getByRole('tab', { name: 'Try it', exact: true }).click();
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: FramesPage.path, heading: this.heading, ready: this.page.getByRole('tab', { name: 'Try it', exact: true }).first() });
  }
}
