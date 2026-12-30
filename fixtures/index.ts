import { test as core } from '../core/fixtures';
import { HomePage } from '../pages/home.page';
import { UiTestingPage } from '../pages/ui-testing/ui-testing.page';
import { ButtonsPage } from '../pages/ui-testing/buttons.page';
import { InputsPage } from '../pages/ui-testing/inputs.page';
import { NativeSelectPage } from '../pages/ui-testing/select.page';
import { SearchableSelectPage } from '../pages/ui-testing/searchable-select.page';
import { ModalsPage } from '../pages/ui-testing/modals.page';
import { CheckboxPage } from '../pages/ui-testing/checkbox.page';
import { MultiSelectPage } from '../pages/ui-testing/multi-select.page';
import { RadioPage } from '../pages/ui-testing/radio.page';
import { AccordionsPage } from '../pages/ui-testing/accordions.page';
import { TabsPage } from '../pages/ui-testing/tabs.page';
import { DoubleClickPage } from '../pages/ui-testing/double-click.page';
import { RightClickPage } from '../pages/ui-testing/right-click.page';
import { PaginationPage } from '../pages/ui-testing/pagination.page';
import { StaticTablePage } from '../pages/ui-testing/static-table.page';
import { JavaScriptAlertsPage } from '../pages/ui-testing/javascript-alerts.page';
import { FullStackPage } from '../pages/full-stack-testing/full-stack.page';
import { CancelOrderPage } from '../pages/full-stack-testing/cancel-order.page';
import { UsersPage } from '../pages/full-stack-testing/users.page';
import { DemoShop } from '../pages/components/demo-shop.component';
import { CatalogPage } from '../pages/demo-shop/catalog.page';
import { ProductDetailsPage } from '../pages/demo-shop/product-details.page';
import { CartPage } from '../pages/demo-shop/cart.page';
import { CheckoutPage } from '../pages/demo-shop/checkout.page';
import { SignInPage } from '../pages/demo-shop/sign-in.page';
import { AccountPage } from '../pages/demo-shop/account.page';
import { OrdersPage } from '../pages/demo-shop/orders.page';
import { OrderConfirmedPage } from '../pages/demo-shop/order-confirmed.page';
import { WishlistPage } from '../pages/demo-shop/wishlist.page';
import { ComparePage } from '../pages/demo-shop/compare.page';
import { ReturnsPage } from '../pages/demo-shop/returns.page';
import { WalletPage } from '../pages/demo-shop/wallet.page';
import { ShippingPolicyPage } from '../pages/demo-shop/shipping-policy.page';
import { BugReportsPage } from '../pages/demo-shop/bug-reports.page';
import { KeyboardKeysPage } from '../pages/ui-testing/keyboard-keys.page';
import { SliderPage } from '../pages/ui-testing/slider.page';
import { DragDropPage } from '../pages/ui-testing/drag-drop.page';
import { FileDownloadPage } from '../pages/ui-testing/file-download.page';
import { FileUploadPage } from '../pages/ui-testing/file-upload.page';
import { FormRegisterPage } from '../pages/ui-testing/form-register.page';
import { DynamicTablePage } from '../pages/ui-testing/dynamic-table.page';
import { NotificationsPage } from '../pages/ui-testing/notifications.page';
import { IframesPage } from '../pages/ui-testing/iframes.page';
import { FramesPage } from '../pages/ui-testing/frames.page';
import { ShopPage } from '../pages/ui-testing/shop.page';
import { TablesPage } from '../pages/ui-testing/tables.page';
import { DateRangePage } from '../pages/ui-testing/date-range.page';
import { AlertsPage } from '../pages/ui-testing/alerts.page';
import { ToastsPage } from '../pages/ui-testing/toasts.page';
import { InfiniteScrollPage } from '../pages/ui-testing/infinite-scroll.page';
import { LazyLoadPage } from '../pages/ui-testing/lazy-load.page';
import { LoaderPage } from '../pages/ui-testing/loader.page';
import { DatePickerPage } from '../pages/ui-testing/date-picker.page';
import { NewTabPage } from '../pages/ui-testing/new-tab.page';
import { ShadowDomPage } from '../pages/ui-testing/shadow-dom.page';
import { BrokenImagesPage } from '../pages/ui-testing/broken-images.page';
import { LoginFormPage } from '../pages/ui-testing/form-login.page';
import { ContactFormPage } from '../pages/ui-testing/form-contact.page';
import { AddressFormPage } from '../pages/ui-testing/form-address.page';
import { PaymentFormPage } from '../pages/ui-testing/form-payment.page';
import { CheckoutFormPage } from '../pages/ui-testing/form-checkout.page';
import { ProfileFormPage } from '../pages/ui-testing/form-profile.page';
import { MultiStepFormPage } from '../pages/ui-testing/form-multi-step.page';
import { ValidationErrorsPage } from '../pages/ui-testing/form-validation-errors.page';
import { GenerateTextFilePage } from '../pages/ui-testing/generate-text-file.page';
import { OtpLoginPage } from '../pages/ui-testing/otp-login.page';
import { PdfDownloadPage } from '../pages/ui-testing/pdf-download.page';

/** QA Practice fixtures: core guard/evidence/gates plus page objects (created lazily per test). */
interface QaPracticePages {
  homePage: HomePage;
  uiTestingPage: UiTestingPage;
  framesPage: FramesPage;
  shopPage: ShopPage;
  buttonsPage: ButtonsPage;
  inputsPage: InputsPage;
  nativeSelectPage: NativeSelectPage;
  searchableSelectPage: SearchableSelectPage;
  modalsPage: ModalsPage;
  checkboxPage: CheckboxPage;
  radioPage: RadioPage;
  multiSelectPage: MultiSelectPage;
  tabsPage: TabsPage;
  accordionsPage: AccordionsPage;
  doubleClickPage: DoubleClickPage;
  rightClickPage: RightClickPage;
  staticTablePage: StaticTablePage;
  paginationPage: PaginationPage;
  javaScriptAlertsPage: JavaScriptAlertsPage;
  /** Header, footer, chat and messages around every page of the Demo Shop. */
  demoShop: DemoShop;
  catalogPage: CatalogPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  signInPage: SignInPage;
  accountPage: AccountPage;
  ordersPage: OrdersPage;
  orderConfirmedPage: OrderConfirmedPage;
  wishlistPage: WishlistPage;
  comparePage: ComparePage;
  returnsPage: ReturnsPage;
  walletPage: WalletPage;
  shippingPolicyPage: ShippingPolicyPage;
  bugReportsPage: BugReportsPage;
  usersPage: UsersPage;
  fullStackPage: FullStackPage;
  cancelOrderPage: CancelOrderPage;
  keyboardKeysPage: KeyboardKeysPage;
  sliderPage: SliderPage;
  dragDropPage: DragDropPage;
  formRegisterPage: FormRegisterPage;
  fileUploadPage: FileUploadPage;
  fileDownloadPage: FileDownloadPage;
  dynamicTablePage: DynamicTablePage;
  notificationsPage: NotificationsPage;
  iframesPage: IframesPage;
  dateRangePage: DateRangePage;
  alertsPage: AlertsPage;
  toastsPage: ToastsPage;
  loaderPage: LoaderPage;
  lazyLoadPage: LazyLoadPage;
  infiniteScrollPage: InfiniteScrollPage;
  tablesPage: TablesPage;
  newTabPage: NewTabPage;
  shadowDomPage: ShadowDomPage;
  datePickerPage: DatePickerPage;
  brokenImagesPage: BrokenImagesPage;
  loginFormPage: LoginFormPage;
  contactFormPage: ContactFormPage;
  addressFormPage: AddressFormPage;
  paymentFormPage: PaymentFormPage;
  checkoutFormPage: CheckoutFormPage;
  profileFormPage: ProfileFormPage;
  multiStepFormPage: MultiStepFormPage;
  validationErrorsPage: ValidationErrorsPage;
  otpLoginPage: OtpLoginPage;
  pdfDownloadPage: PdfDownloadPage;
  generateTextFilePage: GenerateTextFilePage;
}

export const test = core.extend<QaPracticePages>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  framesPage: async ({ page }, use) => use(new FramesPage(page)),
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
  uiTestingPage: async ({ page }, use) => use(new UiTestingPage(page)),
  buttonsPage: async ({ page }, use) => use(new ButtonsPage(page)),
  inputsPage: async ({ page }, use) => use(new InputsPage(page)),
  nativeSelectPage: async ({ page }, use) => use(new NativeSelectPage(page)),
  searchableSelectPage: async ({ page }, use) => use(new SearchableSelectPage(page)),
  modalsPage: async ({ page }, use) => use(new ModalsPage(page)),
  checkboxPage: async ({ page }, use) => use(new CheckboxPage(page)),
  radioPage: async ({ page }, use) => use(new RadioPage(page)),
  multiSelectPage: async ({ page }, use) => use(new MultiSelectPage(page)),
  tabsPage: async ({ page }, use) => use(new TabsPage(page)),
  accordionsPage: async ({ page }, use) => use(new AccordionsPage(page)),
  doubleClickPage: async ({ page }, use) => use(new DoubleClickPage(page)),
  rightClickPage: async ({ page }, use) => use(new RightClickPage(page)),
  staticTablePage: async ({ page }, use) => use(new StaticTablePage(page)),
  paginationPage: async ({ page }, use) => use(new PaginationPage(page)),
  javaScriptAlertsPage: async ({ page }, use) => use(new JavaScriptAlertsPage(page)),
  demoShop: async ({ page }, use) => use(new DemoShop(page)),
  catalogPage: async ({ page }, use) => use(new CatalogPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  signInPage: async ({ page }, use) => use(new SignInPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  ordersPage: async ({ page }, use) => use(new OrdersPage(page)),
  orderConfirmedPage: async ({ page }, use) => use(new OrderConfirmedPage(page)),
  wishlistPage: async ({ page }, use) => use(new WishlistPage(page)),
  comparePage: async ({ page }, use) => use(new ComparePage(page)),
  returnsPage: async ({ page }, use) => use(new ReturnsPage(page)),
  walletPage: async ({ page }, use) => use(new WalletPage(page)),
  shippingPolicyPage: async ({ page }, use) => use(new ShippingPolicyPage(page)),
  bugReportsPage: async ({ page }, use) => use(new BugReportsPage(page)),
  usersPage: async ({ page }, use) => use(new UsersPage(page)),
  fullStackPage: async ({ page }, use) => use(new FullStackPage(page)),
  cancelOrderPage: async ({ page }, use) => use(new CancelOrderPage(page)),
  keyboardKeysPage: async ({ page }, use) => use(new KeyboardKeysPage(page)),
  sliderPage: async ({ page }, use) => use(new SliderPage(page)),
  dragDropPage: async ({ page }, use) => use(new DragDropPage(page)),
  dynamicTablePage: async ({ page }, use) => use(new DynamicTablePage(page)),
  notificationsPage: async ({ page }, use) => use(new NotificationsPage(page)),
  formRegisterPage: async ({ page }, use) => use(new FormRegisterPage(page)),
  fileUploadPage: async ({ page }, use) => use(new FileUploadPage(page)),
  fileDownloadPage: async ({ page }, use) => use(new FileDownloadPage(page)),
  iframesPage: async ({ page }, use) => use(new IframesPage(page)),
  dateRangePage: async ({ page }, use) => use(new DateRangePage(page)),
  alertsPage: async ({ page }, use) => use(new AlertsPage(page)),
  toastsPage: async ({ page }, use) => use(new ToastsPage(page)),
  loaderPage: async ({ page }, use) => use(new LoaderPage(page)),
  lazyLoadPage: async ({ page }, use) => use(new LazyLoadPage(page)),
  infiniteScrollPage: async ({ page }, use) => use(new InfiniteScrollPage(page)),
  tablesPage: async ({ page }, use) => use(new TablesPage(page)),
  newTabPage: async ({ page }, use) => use(new NewTabPage(page)),
  shadowDomPage: async ({ page }, use) => use(new ShadowDomPage(page)),
  datePickerPage: async ({ page }, use) => use(new DatePickerPage(page)),
  brokenImagesPage: async ({ page }, use) => use(new BrokenImagesPage(page)),
  loginFormPage: async ({ page }, use) => use(new LoginFormPage(page)),
  contactFormPage: async ({ page }, use) => use(new ContactFormPage(page)),
  addressFormPage: async ({ page }, use) => use(new AddressFormPage(page)),
  paymentFormPage: async ({ page }, use) => use(new PaymentFormPage(page)),
  checkoutFormPage: async ({ page }, use) => use(new CheckoutFormPage(page)),
  profileFormPage: async ({ page }, use) => use(new ProfileFormPage(page)),
  multiStepFormPage: async ({ page }, use) => use(new MultiStepFormPage(page)),
  validationErrorsPage: async ({ page }, use) => use(new ValidationErrorsPage(page)),
  otpLoginPage: async ({ page }, use) => use(new OtpLoginPage(page)),
  pdfDownloadPage: async ({ page }, use) => use(new PdfDownloadPage(page)),
  generateTextFilePage: async ({ page }, use) => use(new GenerateTextFilePage(page)),
});

export { expect, tc, bug } from '../core/fixtures';
