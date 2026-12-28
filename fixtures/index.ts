import { test as core } from '../core/fixtures';
import { AnyUiPage } from '../pages/01_ui-testing/00_all-ui-test/any-ui.page';
import { ButtonsPage } from '../pages/01_ui-testing/03-buttons-mouse/buttons.page';
import { InputsPage } from '../pages/01_ui-testing/01-inputs-selection/inputs.page';
import { NativeSelectPage } from '../pages/01_ui-testing/01-inputs-selection/select.page';
import { SearchableSelectPage } from '../pages/01_ui-testing/01-inputs-selection/searchable-select.page';
import { ModalsPage } from '../pages/01_ui-testing/05-alerts-messages/modals.page';
import { CheckboxPage } from '../pages/01_ui-testing/01-inputs-selection/checkbox.page';
import { MultiSelectPage } from '../pages/01_ui-testing/01-inputs-selection/multi-select.page';
import { RadioPage } from '../pages/01_ui-testing/01-inputs-selection/radio.page';
import { AccordionsPage } from '../pages/01_ui-testing/07-tabs-frames/accordions.page';
import { TabsPage } from '../pages/01_ui-testing/07-tabs-frames/tabs.page';
import { DoubleClickPage } from '../pages/01_ui-testing/03-buttons-mouse/double-click.page';
import { RightClickPage } from '../pages/01_ui-testing/03-buttons-mouse/right-click.page';
import { PaginationPage } from '../pages/01_ui-testing/04-tables-loading/pagination.page';
import { StaticTablePage } from '../pages/01_ui-testing/04-tables-loading/static-table.page';
import { JavaScriptAlertsPage } from '../pages/01_ui-testing/05-alerts-messages/javascript-alerts.page';
import { DemoShopPage } from '../pages/05_demo-shop/demo-shop.page';
import { FullStackPage } from '../pages/04_fullstack/fullstack.page';
import { KeyboardKeysPage } from '../pages/01_ui-testing/01-inputs-selection/keyboard-keys.page';
import { SliderPage } from '../pages/01_ui-testing/01-inputs-selection/slider.page';
import { DragDropPage } from '../pages/01_ui-testing/03-buttons-mouse/drag-drop.page';
import { FileDownloadPage } from '../pages/01_ui-testing/06-files-images/file-download.page';
import { FileUploadPage } from '../pages/01_ui-testing/06-files-images/file-upload.page';
import { FormRegisterPage } from '../pages/01_ui-testing/02-forms/form-register.page';
import { DynamicTablePage } from '../pages/01_ui-testing/04-tables-loading/dynamic-table.page';
import { NotificationsPage } from '../pages/01_ui-testing/05-alerts-messages/notifications.page';
import { IframesPage } from '../pages/01_ui-testing/07-tabs-frames/iframes.page';
import { DateRangePage } from '../pages/01_ui-testing/01-inputs-selection/date-range.page';
import { AlertsPage } from '../pages/01_ui-testing/05-alerts-messages/alerts.page';
import { ToastsPage } from '../pages/01_ui-testing/05-alerts-messages/toasts.page';
import { InfiniteScrollPage } from '../pages/01_ui-testing/04-tables-loading/infinite-scroll.page';
import { LazyLoadPage } from '../pages/01_ui-testing/04-tables-loading/lazy-load.page';
import { LoaderPage } from '../pages/01_ui-testing/04-tables-loading/loader.page';
import { DatePickerPage } from '../pages/01_ui-testing/01-inputs-selection/date-picker.page';
import { NewTabPage } from '../pages/01_ui-testing/07-tabs-frames/new-tab.page';
import { ShadowDomPage } from '../pages/01_ui-testing/07-tabs-frames/shadow-dom.page';
import { BrokenImagesPage } from '../pages/01_ui-testing/06-files-images/broken-images.page';
import { LabFormPage } from '../pages/01_ui-testing/02-forms/lab-form.page';
import { MultiStepFormPage } from '../pages/01_ui-testing/02-forms/form-multi-step.page';
import { ValidationErrorsPage } from '../pages/01_ui-testing/02-forms/form-validation-errors.page';
import { ADDRESS } from '../data/01_ui-testing/02-forms/form-address.data';
import { CHECKOUT } from '../data/01_ui-testing/02-forms/form-checkout.data';
import { CONTACT } from '../data/01_ui-testing/02-forms/form-contact.data';
import { LOGIN } from '../data/01_ui-testing/02-forms/form-login.data';
import { PAYMENT } from '../data/01_ui-testing/02-forms/form-payment.data';
import { PROFILE } from '../data/01_ui-testing/02-forms/form-profile.data';
import { GenerateTextFilePage } from '../pages/01_ui-testing/06-files-images/generate-text-file.page';
import { OtpLoginPage } from '../pages/01_ui-testing/02-forms/otp-login.page';
import { PdfDownloadPage } from '../pages/01_ui-testing/06-files-images/pdf-download.page';

/** QA Practice fixtures: core guard/evidence/gates plus page objects (created lazily per test). */
interface QaPracticePages {
  anyUiPage: AnyUiPage;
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
  demoShopPage: DemoShopPage;
  fullStackPage: FullStackPage;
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
  tablesPage: DynamicTablePage;
  newTabPage: NewTabPage;
  shadowDomPage: ShadowDomPage;
  datePickerPage: DatePickerPage;
  brokenImagesPage: BrokenImagesPage;
  loginFormPage: LabFormPage<keyof typeof LOGIN.fields>;
  contactFormPage: LabFormPage<keyof typeof CONTACT.fields>;
  addressFormPage: LabFormPage<keyof typeof ADDRESS.fields>;
  paymentFormPage: LabFormPage<keyof typeof PAYMENT.fields>;
  checkoutFormPage: LabFormPage<keyof typeof CHECKOUT.fields>;
  profileFormPage: LabFormPage<keyof typeof PROFILE.fields>;
  multiStepFormPage: MultiStepFormPage;
  validationErrorsPage: ValidationErrorsPage;
  otpLoginPage: OtpLoginPage;
  pdfDownloadPage: PdfDownloadPage;
  generateTextFilePage: GenerateTextFilePage;
}

export const test = core.extend<QaPracticePages>({
  anyUiPage: async ({ page }, use) => use(new AnyUiPage(page)),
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
  demoShopPage: async ({ page }, use) => use(new DemoShopPage(page)),
  fullStackPage: async ({ page }, use) => use(new FullStackPage(page)),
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
  tablesPage: async ({ page }, use) => use(new DynamicTablePage(page, DynamicTablePage.tablesRoute)),
  newTabPage: async ({ page }, use) => use(new NewTabPage(page)),
  shadowDomPage: async ({ page }, use) => use(new ShadowDomPage(page)),
  datePickerPage: async ({ page }, use) => use(new DatePickerPage(page)),
  brokenImagesPage: async ({ page }, use) => use(new BrokenImagesPage(page)),
  loginFormPage: async ({ page }, use) => use(new LabFormPage(page, LOGIN)),
  contactFormPage: async ({ page }, use) => use(new LabFormPage(page, CONTACT)),
  addressFormPage: async ({ page }, use) => use(new LabFormPage(page, ADDRESS)),
  paymentFormPage: async ({ page }, use) => use(new LabFormPage(page, PAYMENT)),
  checkoutFormPage: async ({ page }, use) => use(new LabFormPage(page, CHECKOUT)),
  profileFormPage: async ({ page }, use) => use(new LabFormPage(page, PROFILE)),
  multiStepFormPage: async ({ page }, use) => use(new MultiStepFormPage(page)),
  validationErrorsPage: async ({ page }, use) => use(new ValidationErrorsPage(page)),
  otpLoginPage: async ({ page }, use) => use(new OtpLoginPage(page)),
  pdfDownloadPage: async ({ page }, use) => use(new PdfDownloadPage(page)),
  generateTextFilePage: async ({ page }, use) => use(new GenerateTextFilePage(page)),
});

export { expect, tc, bug } from '../core/fixtures';
