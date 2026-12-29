import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../utils/module';

export type SliderBug = 'dragStale' | 'clickOffset' | 'keyboardBlocked' | 'displayOffByOne';

/** /ui-testing/slider/ — range input lab with four intentional bug switches (all on by default). */
export class SliderPage {
  static readonly path = '/ui-testing/slider/';
  readonly heading: Locator;
  readonly slider: Locator;
  readonly directInput: Locator;
  readonly lastInteraction: Locator;
  readonly submittedValue: Locator;
  readonly eventLog: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Slider Interaction Lab');
    const lab = page.getByTestId('slider-lab');
    this.slider = lab.getByLabel('Test slider');
    this.directInput = lab.getByLabel('Direct input');
    // Each metric card is "<label><value>"; the value is the last paragraph.
    this.lastInteraction = lab.getByTestId('slider-last-interaction').locator('p').last();
    this.submittedValue = lab.getByTestId('slider-submitted-value').locator('p').last();
    this.eventLog = lab.getByTestId('slider-event-log');
  }

  bugSwitch(bug: SliderBug): Locator {
    return this.page.getByTestId(`slider-bug-${bug}`);
  }

  async setBugs(enabled: Partial<Record<SliderBug, boolean>>): Promise<void> {
    for (const [bug, on] of Object.entries(enabled) as [SliderBug, boolean][]) {
      await this.bugSwitch(bug).setChecked(on);
    }
  }

  /**
   * Drags the slider from the middle to the right end. Set the value to 50 first, so that the thumb
   * is in the middle. Returns the value after the press: in Firefox the press can move it by one.
   */
  async dragToEnd(): Promise<string> {
    await this.slider.scrollIntoViewIfNeeded();
    const box = await this.slider.boundingBox();
    if (!box) throw new Error('Slider is not visible');
    const y = box.y + box.height / 2;
    await this.page.mouse.move(box.x + box.width / 2, y);
    await this.page.mouse.down();
    const startValue = await this.slider.inputValue();
    await this.page.mouse.move(box.x + box.width, y, { steps: 10 });
    await this.page.mouse.up();
    return startValue;
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: SliderPage.path, heading: this.heading, ready: this.slider });
  }
}
