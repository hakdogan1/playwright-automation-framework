import type { Locator } from '@playwright/test';

/** Product list of the Demo Shop: search, category, sort, cards and pages. */
export class StorefrontCatalog {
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

  constructor(root: Locator) {
    this.search = root.getByRole('searchbox', { name: 'Search products' });
    this.searchButton = root.getByRole('button', { name: 'Search', exact: true });
    this.categories = root.getByRole('navigation', { name: 'Categories' });
    this.sort = root.getByLabel('Sort by');
    this.count = root.getByTestId('product-count');
    this.rows = root.getByRole('list', { name: 'Products', exact: true }).getByRole('listitem');
    this.names = this.rows.getByRole('heading');
    this.pages = root.getByRole('navigation', { name: 'Pages' });
    this.emptyState = root.getByRole('heading', { name: 'No products found' });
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
}

/** Product page. */
export class ProductDetails {
  readonly addButton: Locator;
  readonly compare: Locator;
  /** Link to the comparison; it exists only when a product is in it. */
  readonly openComparison: Locator;

  constructor(root: Locator) {
    // The products under "You may also like" have an "Add to cart" button too; the product's own one has an id.
    this.addButton = root.locator('#add-to-cart');
    this.compare = root.getByRole('button', { name: 'Compare', exact: true });
    this.openComparison = root.getByRole('link', { name: /^Open the comparison/ });
  }
}

/** Panel that opens after "Add to cart". */
export class AddedPanel {
  readonly dialog: Locator;
  readonly goToCart: Locator;
  readonly continueShopping: Locator;

  constructor(root: Locator) {
    this.dialog = root.getByRole('dialog', { name: 'Added to cart' });
    this.goToCart = this.dialog.getByRole('link', { name: 'Go to cart' });
    this.continueShopping = this.dialog.getByRole('button', { name: 'Continue shopping' });
  }
}

/** Cart page: lines with plus and minus buttons, promo code and totals. */
export class StorefrontCart {
  readonly lines: Locator;
  readonly subtotal: Locator;
  readonly total: Locator;
  readonly promoInput: Locator;
  readonly promoApply: Locator;
  /** Order summary with the promo code and its message. */
  readonly summary: Locator;

  constructor(root: Locator) {
    this.lines = root.getByRole('list', { name: 'Products in the cart' }).getByRole('listitem');
    this.subtotal = root.getByTestId('cart-subtotal');
    this.total = root.getByTestId('cart-total');
    this.summary = root.getByRole('region', { name: 'Order summary' });
    this.promoInput = this.summary.getByLabel('Promo code', { exact: true });
    this.promoApply = this.summary.getByRole('button', { name: 'Apply', exact: true });
  }

  /** Message below the promo code. */
  get promoMessage(): Locator {
    return this.summary.getByRole('status');
  }

  line(name: string): Locator {
    return this.lines.filter({ hasText: name });
  }

  quantity(name: string): Locator {
    return this.line(name).getByRole('status');
  }

  increase(name: string): Locator {
    return this.line(name).getByRole('button', { name: `Increase quantity of ${name}`, exact: true });
  }

  decrease(name: string): Locator {
    return this.line(name).getByRole('button', { name: `Decrease quantity of ${name}`, exact: true });
  }
}

/** Profile form on the account page. */
export class ProfileForm {
  readonly name: Locator;
  readonly newsletter: Locator;
  readonly save: Locator;
  /** Message of the form after "Save"; it has no name of its own, only the id that the field points to. */
  readonly message: Locator;

  constructor(root: Locator) {
    this.name = root.getByLabel('Display name');
    this.newsletter = root.getByLabel('Send me news and offers');
    this.save = root.getByRole('button', { name: 'Save', exact: true });
    this.message = root.locator('#profile-result');
  }
}
