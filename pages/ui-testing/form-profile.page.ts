import type { Page } from '@playwright/test';
import { PROFILE } from '../../data/01_ui-testing/02-forms/form-profile.data';
import { LabFormPage } from '../components/lab-form-page.component';

/** /ui-testing/form-profile/. Its fields are in form-profile.data.ts; filling and sending work the same in six forms, see LabFormPage. */
export class ProfileFormPage extends LabFormPage<keyof typeof PROFILE.fields> {
  static readonly path = PROFILE.path;

  constructor(page: Page) {
    super(page, PROFILE);
  }
}
