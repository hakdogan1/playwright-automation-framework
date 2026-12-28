/**
 * Demo Shop ("White Falcon Outdoor", /demo-shop/) — facts taken from the QA Practice source:
 *   src/data/demo-shop.ts       (products, categories, prices)
 *   src/data/demo-shop-bugs.ts  (15 seeded defects, severities)
 * The shop has two modes: in Standard everything works, in Bug Hunt it has the 15 defects.
 */
export const DEMO_SHOP_PATH = '/demo-shop/';
export type ShopMode = 'standard' | 'bug-hunt';

/** The product list shows 12 products on a page. */
export const PRODUCTS_PER_PAGE = 12;

/** All products in catalog order. */
export const PRODUCTS = [
  { id: 'two-person-tent', name: 'Two-person tent', price: 129, category: 'Camping' },
  { id: 'running-shoes', name: 'Running shoes', price: 84, category: 'Running' },
  { id: 'hiking-backpack', name: 'Hiking backpack', price: 89.9, category: 'Hiking' },
  { id: 'bike-helmet', name: 'Bike helmet', price: 69.9, category: 'Cycling' },
  { id: 'fleece-jacket', name: 'Fleece jacket', price: 59, category: 'Clothing' },
  { id: 'camping-stove', name: 'Camping stove', price: 44.9, category: 'Cooking' },
  { id: 'wool-beanie', name: 'Wool beanie', price: 19.9, category: 'Winter' },
  { id: 'hammock', name: 'Hammock', price: 39.9, category: 'Camping' },
  { id: 'binoculars', name: 'Binoculars', price: 64, category: 'Hiking' },
  { id: 'steel-mug', name: 'Steel mug', price: 11.5, category: 'Cooking' },
  { id: 'water-bottle', name: 'Water bottle', price: 12.34, category: 'Cooking' },
  { id: 'wool-socks', name: 'Wool socks', price: 7.65, category: 'Clothing' },
  { id: 'snow-goggles', name: 'Snow goggles', price: 54, category: 'Winter' },
  { id: 'hiking-boots', name: 'Hiking boots', price: 119, category: 'Hiking' },
  { id: 'mountain-bike', name: 'Mountain bike', price: 649, category: 'Cycling' },
  { id: 'camping-lantern', name: 'Camping lantern', price: 32, category: 'Camping' },
  { id: 'winter-gloves', name: 'Winter gloves', price: 27.5, category: 'Winter' },
  { id: 'camping-stool', name: 'Camping stool', price: 24.5, category: 'Camping' },
  { id: 'running-cap', name: 'Running cap', price: 16.9, category: 'Running' },
  { id: 'compass', name: 'Compass', price: 18, category: 'Hiking' },
  { id: 'cooking-pot', name: 'Cooking pot', price: 48, category: 'Cooking' },
  { id: 'sunglasses', name: 'Sunglasses', price: 36, category: 'Hiking' },
  { id: 'sports-t-shirt', name: 'Sports T-shirt', price: 22, category: 'Running' },
  { id: 'flashlight', name: 'Flashlight', price: 29.5, category: 'Camping' },
] as const;
export type Product = (typeof PRODUCTS)[number];
export const CATEGORIES = ['Camping', 'Hiking', 'Clothing', 'Cooking', 'Winter', 'Running', 'Cycling'] as const satisfies readonly Product['category'][];

export function product(id: Product['id']): Product {
  const found = PRODUCTS.find((p) => p.id === id);
  if (!found) throw new Error(`No product ${id}`);
  return found;
}

/** localStorage flag of a signed-in shop customer; "1" is the first demo account (src/lib/demo-shop/shop-context.tsx). */
export const DEMO_SESSION_STORAGE = { key: 'vl-lab-demo-session', value: '1' } as const;

/** Name of the demo customer, shown at the top of the shop. */
export const CUSTOMER_NAME = 'Demo Customer';

/** Address for the checkout. */
export const ADDRESS = { name: 'Test Customer', street: 'Test Street 1', postcode: '12345', city: 'Testville' } as const;

/** The customer has the orders WF-1001 to WF-1012, so this is the next one. */
export const NEW_ORDER = 'WF-1013';

export interface SeededBug {
  bugId: string;
  tcId: string;
  number: number;
  key: string;
  title: string;
  /** Severity from the app's own bug list; see docs/bug-reports for the rationale. */
  severity: 'High' | 'Medium' | 'Low';
}

export const SEEDED_BUGS: readonly SeededBug[] = [
  { bugId: 'BUG-BP-01', tcId: 'TC-BUG-001', number: 1, key: 'dup-add-cart', title: 'A double click adds the product two times', severity: 'Medium' },
  { bugId: 'BUG-BP-02', tcId: 'TC-BUG-002', number: 2, key: 'search-case-sensitive', title: 'The search finds nothing when the name is written in small letters', severity: 'Low' },
  { bugId: 'BUG-BP-03', tcId: 'TC-BUG-003', number: 3, key: 'cart-total-float-precision', title: 'The total of the cart is not rounded to two decimals', severity: 'High' },
  { bugId: 'BUG-BP-04', tcId: 'TC-BUG-004', number: 4, key: 'profile-name-not-updated', title: 'The new profile name is not shown at the top of the shop', severity: 'Medium' },
  { bugId: 'BUG-BP-05', tcId: 'TC-BUG-005', number: 5, key: 'category-count-stale', title: 'The number of products is wrong after a category change', severity: 'Low' },
  { bugId: 'BUG-BP-06', tcId: 'TC-BUG-006', number: 6, key: 'cart-negative-quantity', title: 'The quantity in the cart can go below 1', severity: 'High' },
  { bugId: 'BUG-BP-07', tcId: 'TC-BUG-007', number: 7, key: 'profile-name-whitespace-only', title: 'The profile accepts a name made of spaces', severity: 'Medium' },
  { bugId: 'BUG-BP-08', tcId: 'TC-BUG-008', number: 8, key: 'shipping-policy-dead-link', title: 'The shipping policy link does nothing', severity: 'Low' },
  { bugId: 'BUG-BP-09', tcId: 'TC-BUG-009', number: 9, key: 'promo-empty-still-applies', title: 'An empty promo code is accepted', severity: 'Medium' },
  { bugId: 'BUG-BP-10', tcId: 'TC-BUG-010', number: 10, key: 'newsletter-prechecked-dark-pattern', title: 'The newsletter is already selected', severity: 'Medium' },
  { bugId: 'BUG-BP-11', tcId: 'TC-BUG-011', number: 11, key: 'compare-button-noop', title: 'Compare does not compare products', severity: 'Low' },
  { bugId: 'BUG-BP-12', tcId: 'TC-BUG-012', number: 12, key: 'wishlist-button-noop', title: 'The wishlist does not save the product', severity: 'Low' },
  { bugId: 'BUG-BP-13', tcId: 'TC-BUG-013', number: 13, key: 'sort-dropdown-ignored', title: 'Sort does not change the order of the products', severity: 'Medium' },
  { bugId: 'BUG-BP-14', tcId: 'TC-BUG-014', number: 14, key: 'cart-count-not-updated', title: 'The number on the Cart button is wrong after a quantity change', severity: 'Medium' },
  { bugId: 'BUG-BP-15', tcId: 'TC-BUG-015', number: 15, key: 'chat-widget-shows-online-offline', title: 'The chat looks online, but nobody is there', severity: 'Low' },
];

export function seededBug(number: number): SeededBug {
  const bug = SEEDED_BUGS.find((b) => b.number === number);
  if (!bug) throw new Error(`No seeded bug #${number}`);
  return bug;
}

/**
 * Expected-behaviour tests assert a settled UI state right after an action,
 * so a short timeout keeps the 15 known failures fast without weakening the oracle.
 */
export const SETTLED_MS = 2_000;
