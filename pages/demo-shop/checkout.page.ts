import type { Locator, Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/checkout/ asks for the address, the delivery and the payment. Only for customers who are signed in. */
export class CheckoutPage {
  readonly name: Locator;
  readonly street: Locator;
  readonly postcode: Locator;
  readonly city: Locator;
  readonly postcodeError: Locator;
  readonly payWithWallet: Locator;
  readonly paymentError: Locator;
  readonly placeOrder: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.name = app.getByLabel('Full name', { exact: true });
    this.street = app.getByLabel('Street and number', { exact: true });
    this.postcode = app.getByLabel('Postcode', { exact: true });
    this.city = app.getByLabel('City', { exact: true });
    this.postcodeError = app.locator('#checkout-postcode-error');
    this.payWithWallet = app.getByRole('radio', { name: /^Demo wallet/ });
    this.paymentError = app.getByRole('alert');
    this.placeOrder = app.getByRole('button', { name: 'Place order', exact: true });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('checkout/', options);
  }

  /** The email is already filled in: it belongs to the account. */
  async fillAddress(address: { name: string; street: string; postcode: string; city: string }): Promise<void> {
    await this.name.fill(address.name);
    await this.street.fill(address.street);
    await this.postcode.fill(address.postcode);
    await this.city.fill(address.city);
  }
}
