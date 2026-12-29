import type { Locator, Page } from '@playwright/test';
import { waitForHydration } from '../../utils/ready';

/** /ui-testing/ with its cards. It also opens each page of the area and reads what they all have: title, theme button and width. */
export class UiTestingPage {
  static readonly path = '/ui-testing/';

  readonly title: Locator;
  readonly darkTheme: Locator;
  readonly lightTheme: Locator;
  /** The cards on /ui-testing/ that open a page of this area. */
  readonly cards: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1 });
    this.darkTheme = page.getByRole('button', { name: 'Dark theme', exact: true });
    this.lightTheme = page.getByRole('button', { name: 'Light theme', exact: true });
    this.cards = page.getByRole('main').locator('a[href^="/ui-testing/"]');
  }

  static pathOf(slug: string): string {
    return `/ui-testing/${slug}/`;
  }

  card(path: string): Locator {
    return this.page.getByRole('main').locator(`a[href="${path}"]`);
  }

  /** Opens a page, waits until it can be used and returns the HTTP status. */
  async open(path: string): Promise<number | undefined> {
    const response = await this.page.goto(path);
    await waitForHydration(this.darkTheme);
    return response?.status();
  }

  async cardPaths(): Promise<(string | null)[]> {
    return this.cards.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  }

  /** How many pixels the page is wider than the screen. */
  async sidewaysScroll(): Promise<number> {
    return this.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  }

  async backgroundColor(): Promise<string> {
    return this.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  }
}
