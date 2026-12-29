import type { Page } from '@playwright/test';
import { ADDRESS } from '../../data/01_ui-testing/02-forms/form-address.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-address/. Its fields are in form-address.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class AddressFormPage extends LabFormPage<keyof typeof ADDRESS.fields> {
  static readonly path = ADDRESS.path;

  constructor(page: Page) {
    super(page, ADDRESS);
  }
}
