import type { Page } from '@playwright/test';
import { CHECKOUT } from '../../data/01_ui-testing/02-forms/form-checkout.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-checkout/. Its fields are in form-checkout.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class CheckoutFormPage extends LabFormPage<keyof typeof CHECKOUT.fields> {
  static readonly path = CHECKOUT.path;

  constructor(page: Page) {
    super(page, CHECKOUT);
  }
}
