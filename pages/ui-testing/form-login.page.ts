import type { Page } from '@playwright/test';
import { LOGIN } from '../../data/01_ui-testing/02-forms/form-login.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-login/. Its fields are in form-login.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class LoginFormPage extends LabFormPage<keyof typeof LOGIN.fields> {
  static readonly path = LOGIN.path;

  constructor(page: Page) {
    super(page, LOGIN);
  }
}
