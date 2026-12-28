// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { CUSTOMER_NAME, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';
import { logVerified } from '../../utils/log';

// Each bug has these tests:
// reproduce = the bug is there, control = the part next to it works,
// expected = how it should work (test.fail: it fails on purpose until the bug is fixed)

// BUG-BP-04 saved display name is not shown at the top of the shop
// Reproduce: the old name stays after Save
test('reproduce: after Save the top of the shop still shows the old name', reproduce(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage }) => {
  // Open the account page and check the name
  await demoShopPage.gotoAccount();
  await expect(demoShopPage.customer).toHaveText(CUSTOMER_NAME);

  // Enter a new display name and press Save
  await demoShopPage.profile.name.fill('Alex Morgan');
  await demoShopPage.profile.save.click();

  // Check that the name is saved, but the old name still shows
  await expect(demoShopPage.profile.message).toHaveText('Profile saved');
  await expect(demoShopPage.customer).toHaveText(CUSTOMER_NAME);
  await logVerified('name at the top', demoShopPage.customer);
});

// Control: a user can log out
test('control: Log out ends the session of the shown customer', control(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage }) => {
  // Open the account page and check the name
  await demoShopPage.gotoAccount();
  await expect(demoShopPage.customer).toHaveText(CUSTOMER_NAME);

  // Press "Log out"
  await demoShopPage.logout.click();

  // Check that the sign-in form shows and the session is gone
  await expect(demoShopPage.signIn).toBeVisible();
  await expect(demoShopPage.customer).toHaveText('Sign in');
  expect(await demoShopPage.demoSessionFlag()).toBeNull();
  await logVerified('name at the top', demoShopPage.customer);
});

// Expected: the new name shows after Save
test.fail('expected: the top of the shop shows the saved name', expected(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage }) => {
  // Open the account page
  await demoShopPage.gotoAccount();

  // Enter a new display name and press Save
  await demoShopPage.profile.name.fill('Alex Morgan');
  await demoShopPage.profile.save.click();

  // Check the new name
  await expect(demoShopPage.customer).toHaveText('Alex Morgan', { timeout: SETTLED_MS });
});

// BUG-BP-07 required display name accepts whitespace only
// Reproduce: a user can save three spaces as a name
test('reproduce: a name of spaces is saved', reproduce(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage }) => {
  // Open the account page
  await demoShopPage.gotoAccount();

  // Enter three spaces as display name and press Save
  await demoShopPage.profile.name.fill('   ');
  await demoShopPage.profile.save.click();

  // Check that the name is saved
  await expect(demoShopPage.profile.message).toHaveText('Profile saved');
  await logVerified('message', demoShopPage.profile.message);
});

// Control: a user cannot save an empty name
test('control: an empty name is rejected with a message', control(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage }) => {
  // Open the account page
  await demoShopPage.gotoAccount();

  // Press Save with an empty name
  await demoShopPage.profile.name.fill('');
  await demoShopPage.profile.save.click();

  // Check the error
  await expect(demoShopPage.profile.message).toHaveText('Enter your name.');
  await expect(demoShopPage.profile.name).toHaveAttribute('aria-invalid', 'true');
  await logVerified('message', demoShopPage.profile.message);
});

// Expected: three spaces give an error
test.fail('expected: a whitespace-only name is rejected', expected(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage }) => {
  // Open the account page
  await demoShopPage.gotoAccount();

  // Enter three spaces as display name and press Save
  await demoShopPage.profile.name.fill('   ');
  await demoShopPage.profile.save.click();

  // Check the error
  await expect(demoShopPage.profile.message).toHaveText('Enter your name.', { timeout: SETTLED_MS });
});

// BUG-BP-10 newsletter consent is pre-checked
// Reproduce: the newsletter is already chosen
test('reproduce: the newsletter checkbox starts checked', reproduce(tc('TC-BUG-010'), bug('BUG-BP-10')), async ({ demoShopPage }) => {
  // Open the account page and check the newsletter checkbox
  await demoShopPage.gotoAccount();
  await expect(demoShopPage.profile.newsletter).toBeChecked();
  await logVerified('newsletter', demoShopPage.profile.newsletter);
});

// Expected: the user chooses the newsletter
test.fail('expected: consent starts unchecked (explicit opt-in)', expected(tc('TC-BUG-010'), bug('BUG-BP-10')), async ({ demoShopPage }) => {
  // Open the account page and check the newsletter checkbox
  await demoShopPage.gotoAccount();
  await expect(demoShopPage.profile.newsletter).not.toBeChecked({ timeout: SETTLED_MS });
});
