import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/account/ is the profile of the customer. */
export class AccountPage {
  readonly name: Locator;
  readonly newsletter: Locator;
  readonly save: Locator;
  /** Message of the form after "Save"; it has no name of its own, only the id that the field points to. */
  readonly message: Locator;
  readonly logout: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.name = app.getByLabel('Display name');
    this.newsletter = app.getByLabel('Send me news and offers');
    this.save = app.getByRole('button', { name: 'Save', exact: true });
    this.message = app.locator('#profile-result');
    this.logout = app.getByRole('button', { name: 'Log out', exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('account/', { ...options, signedIn: true });
  }
}
