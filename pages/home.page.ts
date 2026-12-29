import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../utils/module';

/** / is the home page. Each card opens one area of the site. */
export class HomePage {
  static readonly path = '/';

  readonly heading: Locator;
  /** The title of the page that is open, also after a click on a card. */
  readonly title: Locator;
  readonly cards: Locator;
  readonly themeButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'What do you want to test?');
    this.title = page.getByRole('heading', { level: 1 });
    this.cards = page.getByRole('main').getByRole('link');
    this.themeButton = page.getByRole('button', { name: 'Dark theme', exact: true });
  }

  /** A card starts with its name: "UI Testing Click, type and check …". */
  card(name: string): Locator {
    return this.cards.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: HomePage.path, heading: this.heading, ready: this.themeButton });
  }
}
