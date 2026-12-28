import type { Locator, Page } from '@playwright/test';
import { OtpInput } from '../../components/otp-input.component';
import { moduleHeading, openModule } from '../../../utils/module';

/** /ui-testing/otp-login/ — username, "Fetch OTP", six digit boxes and "Verify OTP" (client-only demo). */
export class OtpLoginPage {
  static readonly path = '/ui-testing/otp-login/';
  readonly heading: Locator;
  readonly form: Locator;
  readonly username: Locator;
  readonly fetch: Locator;
  readonly otp: OtpInput;
  readonly verify: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'OTP Login');
    this.form = page.getByTestId('otp-login-form');
    this.username = this.form.getByLabel('Username', { exact: true });
    this.fetch = this.form.getByTestId('otp-login-fetch');
    this.otp = new OtpInput(this.form, 'otp-login-digit-');
    this.verify = this.form.getByRole('button', { name: 'Verify OTP', exact: true });
    this.result = this.form.getByTestId('otp-login-result');
  }

  /** Types the code digit by digit into the first box; the app advances the focus. */
  async typeCode(code: string): Promise<void> {
    await this.otp.box(0).pressSequentially(code);
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: OtpLoginPage.path, heading: this.heading, ready: this.fetch });
  }
}
