import { IMAGES } from '../06-files-images/broken-images.data';

/**
 * Every page of the UI Testing area with its title, in the same order as the cards
 * on /ui-testing/. A new page needs one new line here; TC-UIP-002 fails until it is added.
 */
export interface UiPage {
  slug: string;
  title: string;
  /** Files that are missing on purpose, because the page teaches how to test them. */
  missingFiles?: readonly string[];
}

export const UI_PAGES: readonly UiPage[] = [
  { slug: 'inputs', title: 'Inputs' },
  { slug: 'keyboard-keys', title: 'Keyboard Keys' },
  { slug: 'select', title: 'Single Select' },
  { slug: 'multi-select', title: 'Multi Select' },
  { slug: 'searchable-select', title: 'Searchable Select' },
  { slug: 'checkbox', title: 'Checkboxes' },
  { slug: 'radio', title: 'Radio Buttons' },
  { slug: 'slider', title: 'Slider Interaction Lab' },
  { slug: 'date-picker', title: 'Date Picker' },
  { slug: 'date-range', title: 'Date Range Picker' },
  { slug: 'form-register', title: 'Register Form' },
  { slug: 'form-login', title: 'Login Form' },
  { slug: 'otp-login', title: 'OTP Login' },
  { slug: 'form-contact', title: 'Contact Form' },
  { slug: 'form-address', title: 'Address Form' },
  { slug: 'form-payment', title: 'Payment Form' },
  { slug: 'form-checkout', title: 'Checkout Form' },
  { slug: 'form-profile', title: 'Profile Update Form' },
  { slug: 'form-multi-step', title: 'Multi-Step Form' },
  { slug: 'form-validation-errors', title: 'Validation Errors' },
  { slug: 'buttons', title: 'Buttons' },
  { slug: 'double-click', title: 'Double Click' },
  { slug: 'right-click', title: 'Right Click' },
  { slug: 'drag-drop', title: 'Drag & Drop' },
  { slug: 'static-table', title: 'Static Table' },
  { slug: 'tables', title: 'Tables' },
  { slug: 'dynamic-table', title: 'Dynamic Table' },
  { slug: 'pagination', title: 'Pagination' },
  { slug: 'loader', title: 'Loader / Spinner' },
  { slug: 'lazy-load', title: 'Lazy Loaded Elements' },
  { slug: 'infinite-scroll', title: 'Infinite Scroll' },
  { slug: 'alerts', title: 'Alerts' },
  { slug: 'javascript-alerts', title: 'JavaScript Alerts' },
  { slug: 'modals', title: 'Popups / Modals' },
  { slug: 'notifications', title: 'Notifications' },
  { slug: 'toasts', title: 'Toast Messages' },
  { slug: 'file-upload', title: 'File Upload' },
  { slug: 'file-download', title: 'File Download' },
  { slug: 'pdf-download', title: 'PDF Download' },
  { slug: 'generate-text-file', title: 'Generate Text File' },
  { slug: 'broken-images', title: 'Image Handling Lab', missingFiles: [IMAGES.broken.path, IMAGES.unauthorized.path] },
  { slug: 'tabs', title: 'Tabs' },
  { slug: 'accordions', title: 'Accordions' },
  { slug: 'new-tab', title: 'New Tab / Window' },
  { slug: 'iframes', title: 'Iframes' },
  { slug: 'shadow-dom', title: 'Shadow DOM' },
];

/** Cards on /ui-testing/ that open a guide or a bigger lab. They are not one of the 46 pages. */
export const OTHER_UI_CARDS = ['/ui-testing/frames/', '/ui-testing/shop/'] as const;

/** A small phone, narrower than the Pixel 7 of the mobile project. */
export const PHONE = { width: 375, height: 812 } as const;
