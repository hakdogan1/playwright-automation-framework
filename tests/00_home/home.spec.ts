// https://qapractice.hakdogan.com/

import { test, expect, tc } from '../../fixtures';
import { HOME_CARDS, MAILBOX } from '../../data/00_home/home.data';
import { logVerified } from '../../utils/log';

// Open the home page before each test
test.beforeEach(async ({ homePage }) => {
  await homePage.goto();
});

// Positive: the home page shows one card for each area
test('the home page shows its title and six cards', { tag: '@smoke', annotation: tc('TC-HOM-001') }, async ({ homePage }) => {
  // Check the title and the cards
  await expect(homePage.heading).toBeVisible();
  await expect(homePage.cards).toHaveCount(HOME_CARDS.length + 1);
  await logVerified('title', homePage.heading);
});

for (const { name, path, heading } of HOME_CARDS) {
  // Positive: a user can open each area from its card
  test(`the card "${name}" opens its page`, { tag: '@functional', annotation: tc('TC-HOM-002') }, async ({ homePage, page }) => {
    // Click the card
    await homePage.card(name).click();

    // Check the address and the title of the new page
    await expect(page).toHaveURL((url) => url.pathname === path);
    await expect(homePage.title).toHaveText(heading);
    await logVerified('title', homePage.title);
  });
}

// Positive: the mailbox is another site, so its card opens a new tab
test('the card "Test Mailbox" links to the mail site in a new tab', { tag: '@functional', annotation: tc('TC-HOM-003') }, async ({ homePage }) => {
  // Check the link. The test does not open the other site
  await expect(homePage.card(MAILBOX.name)).toHaveAttribute('href', MAILBOX.url);
  await expect(homePage.card(MAILBOX.name)).toHaveAttribute('target', '_blank');
  await logVerified('card', homePage.card(MAILBOX.name));
});
