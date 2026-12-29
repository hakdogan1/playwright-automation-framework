import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/sign-in/ has two demo accounts. The second one also asks for a code. */
export class SignInPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly signInButton: Locator;
  readonly error: Locator;
  /** Second step of the account with a code. */
  readonly code: Locator;
  readonly verify: Locator;
  /** "This demo sends no email. Your code is …" */
  readonly codeHint: Locator;
  /** The page shows its demo accounts and their password. */
  readonly accounts: Locator;
  readonly demoPassword: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.email = app.getByLabel('Email', { exact: true });
    this.password = app.getByLabel('Password', { exact: true });
    this.signInButton = app.getByRole('button', { name: 'Sign in', exact: true });
    this.error = app.getByRole('alert');
    this.code = app.getByLabel('Code', { exact: true });
    this.verify = app.getByRole('button', { name: 'Verify', exact: true });
    this.codeHint = app.getByText(/^This demo sends no email\. Your code is/);
    this.accounts = app.getByRole('listitem').getByRole('code');
    this.demoPassword = app.getByText(/^Password for both:/).getByRole('code');
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('sign-in/', options);
  }

  /** Signs in with a demo account that the page itself shows. */
  async signIn(account: 'password' | 'password and code'): Promise<void> {
    await this.email.fill(await this.accounts.nth(account === 'password' ? 0 : 1).innerText());
    await this.password.fill(await this.demoPassword.innerText());
    await this.signInButton.click();
  }
}
