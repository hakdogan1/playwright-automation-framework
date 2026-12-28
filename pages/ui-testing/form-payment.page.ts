import type { Page } from '@playwright/test';
import { PAYMENT } from '../../data/01_ui-testing/02-forms/form-payment.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-payment/. Its fields are in form-payment.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class PaymentFormPage extends LabFormPage<keyof typeof PAYMENT.fields> {
  static readonly path = PAYMENT.path;

  constructor(page: Page) {
    super(page, PAYMENT);
  }
}
