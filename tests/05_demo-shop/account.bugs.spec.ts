// https://qapractice.hakdogan.com/demo-shop/?mode=bug-hunt

import { test, expect, tc, bug } from '../../fixtures';
import { CUSTOMER_NAME, SETTLED_MS } from '../../data/05_demo-shop/demo-shop.data';
import { control, expected, reproduce } from './support';

test.describe('Demo Shop — account and profile defects', () => {
  test.describe('BUG-BP-04 saved display name is not shown at the top of the shop', () => {
    test('reproduce: after Save the top of the shop still shows the old name', reproduce(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();
      await expect(shop.customer).toHaveText(CUSTOMER_NAME);

      await test.step('Enter a new display name and press Save', async () => {
        await shop.profile.name.fill('Alex Morgan');
        await shop.profile.save.click();
      });

      await expect(shop.profile.message).toHaveText('Profile saved');
      await expect(shop.customer).toHaveText(CUSTOMER_NAME);
    });

    test('control: Log out ends the session of the shown customer', control(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();
      await expect(shop.customer).toHaveText(CUSTOMER_NAME);

      await test.step('Press "Log out"', () => shop.logout.click());

      // Signed out = the shop shows its sign-in form and the session flag is gone.
      await expect(shop.signIn).toBeVisible();
      await expect(shop.customer).toHaveText('Sign in');
      expect(await shop.demoSessionFlag()).toBeNull();
    });

    test.fail('expected: the top of the shop shows the saved name', expected(tc('TC-BUG-004'), bug('BUG-BP-04')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();

      await test.step('Enter a new display name and press Save', async () => {
        await shop.profile.name.fill('Alex Morgan');
        await shop.profile.save.click();
      });

      await expect(shop.customer).toHaveText('Alex Morgan', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-07 required display name accepts whitespace only', () => {
    test('reproduce: a name of spaces is saved', reproduce(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();

      await test.step('Enter three spaces as display name and press Save', async () => {
        await shop.profile.name.fill('   ');
        await shop.profile.save.click();
      });

      await expect(shop.profile.message).toHaveText('Profile saved');
    });

    test('control: an empty name is rejected with a message', control(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();

      await test.step('Press Save with an empty name', async () => {
        await shop.profile.name.fill('');
        await shop.profile.save.click();
      });

      await expect(shop.profile.message).toHaveText('Enter your name.');
      await expect(shop.profile.name).toHaveAttribute('aria-invalid', 'true');
    });

    test.fail('expected: a whitespace-only name is rejected', expected(tc('TC-BUG-007'), bug('BUG-BP-07')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();

      await test.step('Enter three spaces as display name and press Save', async () => {
        await shop.profile.name.fill('   ');
        await shop.profile.save.click();
      });

      await expect(shop.profile.message).toHaveText('Enter your name.', { timeout: SETTLED_MS });
    });
  });

  test.describe('BUG-BP-10 newsletter consent is pre-checked', () => {
    test('reproduce: the newsletter checkbox starts checked', reproduce(tc('TC-BUG-010'), bug('BUG-BP-10')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();
      await expect(shop.profile.newsletter).toBeChecked();
    });

    test.fail('expected: consent starts unchecked (explicit opt-in)', expected(tc('TC-BUG-010'), bug('BUG-BP-10')), async ({ demoShopPage: shop }) => {
      await shop.gotoAccount();
      await expect(shop.profile.newsletter).not.toBeChecked({ timeout: SETTLED_MS });
    });
  });
});
