import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/wallet/ has demo money for the checkout. */
export class WalletPage {
  readonly balance: Locator;
  readonly amount: Locator;
  readonly addMoney: Locator;
  readonly error: Locator;
  readonly history: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.balance = app.getByTestId('wallet-balance');
    this.amount = app.getByLabel('Amount', { exact: true });
    this.addMoney = app.getByRole('button', { name: 'Add money', exact: true });
    this.error = app.getByRole('alert');
    this.history = app.getByRole('list', { name: 'Wallet history' }).getByRole('listitem');
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('wallet/', { ...options, signedIn: true });
  }
}
