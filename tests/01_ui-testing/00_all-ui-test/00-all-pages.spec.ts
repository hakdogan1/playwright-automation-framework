// https://qapractice.hakdogan.com/ui-testing/

import { test, expect, tc } from '../../../fixtures';
import { OTHER_UI_CARDS, PHONE, UI_PAGES } from '../../../data/01_ui-testing/00_all-ui-test/ui-pages.data';
import { AnyUiPage } from '../../../pages/01_ui-testing/00_all-ui-test/any-ui.page';
import { logVerified } from '../../../utils/log';
import { collectPageProblems } from '../../../utils/page-problems';

// One test for every page, so one broken page does not hide the others
for (const { slug, title, missingFiles = [] } of UI_PAGES) {
  // Positive: the page opens without errors, fits on a phone and has a dark theme
  test(`${title} (${slug}) opens and is healthy`, { tag: '@functional', annotation: tc('TC-UIP-001') }, async ({ page, anyUiPage }) => {
    // Collect every error of the page
    const problems = collectPageProblems(page);

    // Open the page
    const status = await anyUiPage.open(AnyUiPage.pathOf(slug));

    // Check the status and the title. A soft check does not stop the test, so one run shows every problem
    expect.soft(status, 'HTTP status').toBe(200);
    await expect.soft(anyUiPage.title).toHaveText(title);

    // Make the screen as small as a phone
    await page.setViewportSize(PHONE);

    // Check that the page is not wider than the phone
    await expect.soft.poll(() => anyUiPage.sidewaysScroll(), { message: 'pixels wider than the phone' }).toBeLessThanOrEqual(0);

    // Switch to the dark theme
    const lightBackground = await anyUiPage.backgroundColor();
    await anyUiPage.darkTheme.click();

    // Check that the background is different
    await expect.soft(anyUiPage.lightTheme).toBeVisible();
    await expect.soft.poll(() => anyUiPage.backgroundColor(), { message: 'background after the switch' }).not.toBe(lightBackground);

    // Check that there was no error and every file loaded
    expect.soft(problems.errors, 'errors in the browser console').toEqual([]);
    expect.soft(problems.files.filter((file) => !missingFiles.some((path) => file.endsWith(` ${path}`))), 'files that did not load').toEqual([]);
    await logVerified('title', anyUiPage.title);
  });
}

// Positive: the UI Testing page has a card for every page
test('the overview has one card for every page', { tag: '@functional', annotation: tc('TC-UIP-002') }, async ({ anyUiPage }) => {
  // Open the UI Testing page
  await anyUiPage.open(AnyUiPage.overviewPath);

  // Check the links and the names of the cards
  expect((await anyUiPage.cardPaths()).sort()).toEqual([...UI_PAGES.map(({ slug }) => AnyUiPage.pathOf(slug)), ...OTHER_UI_CARDS].sort());
  for (const { slug, title } of UI_PAGES) await expect.soft(anyUiPage.card(AnyUiPage.pathOf(slug))).toContainText(title);
  await logVerified('title', anyUiPage.title);
});

// Positive: a user can open a page from its card
test('a card opens its page', { tag: '@functional', annotation: tc('TC-UIP-003') }, async ({ page, anyUiPage }) => {
  // Open the UI Testing page
  await anyUiPage.open(AnyUiPage.overviewPath);

  // Click the card "Checkboxes"
  await anyUiPage.card(AnyUiPage.pathOf('checkbox')).click();

  // Check the address and the title
  await expect(page).toHaveURL(/\/ui-testing\/checkbox\/$/);
  await expect(anyUiPage.title).toHaveText('Checkboxes');
  await logVerified('title', anyUiPage.title);
});
