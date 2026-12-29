import { expect, type Locator, type Page } from '@playwright/test';
import { DemoShop, type OpenOptions } from '../components/demo-shop.component';

/** /demo-shop/ is the product list: search, categories, sort, cards and pages. */
export class CatalogPage {
  readonly search: Locator;
  readonly searchButton: Locator;
  /** Links to the categories, below the header. */
  readonly categories: Locator;
  readonly sort: Locator;
  /** "24 products" above the list. */
  readonly count: Locator;
  readonly rows: Locator;
  /** Product names in display order. */
  readonly names: Locator;
  /** Links to the pages of the list. */
  readonly pages: Locator;
  readonly emptyState: Locator;

  private readonly shop: DemoShop;

  constructor(page: Page) {
    this.shop = new DemoShop(page);
    const { app } = this.shop;
    this.search = app.getByRole('searchbox', { name: 'Search products' });
    this.searchButton = app.getByRole('button', { name: 'Search', exact: true });
    this.categories = app.getByRole('navigation', { name: 'Categories' });
    this.sort = app.getByLabel('Sort by');
    this.count = app.getByTestId('product-count');
    this.rows = app.getByRole('list', { name: 'Products', exact: true }).getByRole('listitem');
    this.names = this.rows.getByRole('heading');
    this.pages = app.getByRole('navigation', { name: 'Pages' });
    this.emptyState = app.getByRole('heading', { name: 'No products found' });
  }

  async goto(options: OpenOptions = {}): Promise<void> {
    await this.shop.open('', options);
  }

  category(name: string): Locator {
    return this.categories.getByRole('link', { name, exact: true });
  }

  /** Card of one product; the exact name, because "Hammock" could be part of another text. */
  row(name: string): Locator {
    return this.rows.filter({ has: this.rows.page().getByRole('heading', { name, exact: true }) });
  }

  addButton(name: string): Locator {
    return this.row(name).getByRole('button', { name: 'Add to cart', exact: true });
  }

  /** A product with sizes asks for the size on its card, after "Add to cart". */
  sizeButton(name: string, size: string): Locator {
    return this.row(name).getByRole('group', { name: `Size of ${name}` }).getByRole('button', { name: size, exact: true });
  }

  wishlistButton(name: string): Locator {
    return this.row(name).getByRole('button', { name: `Wishlist ${name}`, exact: true });
  }

  /** Price that the customer pays, in display order; a card can also show the old price. */
  priceLines(): Locator {
    return this.rows.getByRole('paragraph').filter({ hasText: /^\$\d/ });
  }

  async searchFor(text: string): Promise<void> {
    await this.search.fill(text);
    await this.searchButton.click();
  }

  /** Adds a product from its card and closes the "Added to cart" panel. */
  async addToCart(name: string, size?: string): Promise<void> {
    await this.addButton(name).click();
    if (size) await this.sizeButton(name, size).click();
    await expect(this.shop.addedPanel).toContainText(name);
    await this.shop.continueShopping.click();
    await expect(this.shop.addedPanel).toBeHidden();
  }

  /** Adds a product from its card and goes to the cart. */
  async addAndGoToCart(name: string): Promise<void> {
    await this.addButton(name).click();
    await this.shop.goToCart.click();
  }
}
