import type { Page } from '@playwright/test';
import { CONTACT } from '../../data/01_ui-testing/02-forms/form-contact.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-contact/. Its fields are in form-contact.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class ContactFormPage extends LabFormPage<keyof typeof CONTACT.fields> {
  static readonly path = CONTACT.path;

  constructor(page: Page) {
    super(page, CONTACT);
  }
}
