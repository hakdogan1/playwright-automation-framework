import type { Locator, Page } from '@playwright/test';
import { USERS_PATH, type NewUser } from '../../data/04_fullstack/users.data';
import { moduleHeading, openModule } from '../../utils/module';

/** /full-stack-testing/users/ has the users of the practice database. Every button is one request to the API. */
export class UsersPage {
  readonly heading: Locator;
  readonly search: Locator;
  readonly rows: Locator;
  readonly noUser: Locator;
  /** "2 users · Page 1 of 1". */
  readonly count: Locator;
  readonly addUser: Locator;
  /** Message after a change, with the request to the API. */
  readonly lastChange: Locator;
  /** The form opens in a dialog. */
  readonly form: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly createUser: Locator;
  readonly formError: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Users');
    this.search = page.getByLabel('Search users', { exact: true });
    this.rows = page.getByRole('table').locator('tbody').getByRole('row');
    this.noUser = page.getByText('No user found.', { exact: true });
    this.count = page.getByRole('navigation', { name: 'Pages' }).getByText(/users? · Page/);
    this.addUser = page.getByRole('button', { name: 'Add user', exact: true });
    this.lastChange = page.getByRole('status', { name: 'Last change', exact: true });
    this.form = page.getByRole('dialog', { name: 'Add user', exact: true });
    this.firstName = this.form.getByLabel('First name', { exact: true });
    this.lastName = this.form.getByLabel('Last name', { exact: true });
    this.email = this.form.getByLabel('Email', { exact: true });
    this.createUser = this.form.getByRole('button', { name: 'Create user', exact: true });
    this.formError = this.form.getByRole('alert');
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: USERS_PATH, heading: this.heading, ready: this.addUser });
  }

  async fillForm(user: NewUser): Promise<void> {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.email.fill(user.email);
  }
}
