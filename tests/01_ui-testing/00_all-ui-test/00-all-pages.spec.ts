// https://qapractice.hakdogan.com/ui-testing/

import { test, expect, tc } from '../../../fixtures';
import { OTHER_UI_CARDS, PHONE, UI_PAGES } from '../../../data/01_ui-testing/00_all-ui-test/ui-pages.data';
import { AnyUiPage } from '../../../pages/01_ui-testing/00_all-ui-test/any-ui.page';
import { collectPageProblems } from '../../../utils/page-problems';

// Is every page of the UI Testing area healthy? The spec of each page checks what the page does.
// One test per page, so one broken page does not hide the others. The checks are soft, so one run
// shows every problem of a page.

test.describe('All UI pages', () => {
  for (const { slug, title, missingFiles = [] } of UI_PAGES) {
    test(`${title} (${slug}) opens and is healthy`, { tag: ['@functional'], annotation: [tc('TC-UIP-001')] }, async ({ page, anyUiPage: ui }) => {
      const problems = collectPageProblems(page);

      const status = await test.step('Open the page', () => ui.open(AnyUiPage.pathOf(slug)));

      expect.soft(status, 'HTTP status').toBe(200);
      await expect.soft(ui.title).toHaveText(title);

      await test.step('Make the screen as small as a phone', () => page.setViewportSize(PHONE));

      await expect.soft.poll(() => ui.sidewaysScroll(), { message: 'pixels wider than the phone' }).toBeLessThanOrEqual(0);

      const lightBackground = await ui.backgroundColor();

      await test.step('Switch to the dark theme', () => ui.darkTheme.click());

      await expect.soft(ui.lightTheme).toBeVisible();
      await expect.soft.poll(() => ui.backgroundColor(), { message: 'background after the switch' }).not.toBe(lightBackground);

      expect.soft(problems.errors, 'errors in the browser console').toEqual([]);
      expect.soft(problems.files.filter((file) => !missingFiles.some((path) => file.endsWith(` ${path}`))), 'files that did not load').toEqual([]);
    });
  }

  test('the overview has one card for every page', { tag: ['@functional'], annotation: [tc('TC-UIP-002')] }, async ({ anyUiPage: ui }) => {
    await ui.open(AnyUiPage.overviewPath);

    expect((await ui.cardPaths()).sort()).toEqual([...UI_PAGES.map(({ slug }) => AnyUiPage.pathOf(slug)), ...OTHER_UI_CARDS].sort());
    for (const { slug, title } of UI_PAGES) await expect.soft(ui.card(AnyUiPage.pathOf(slug))).toContainText(title);
  });

  test('a card opens its page', { tag: ['@functional'], annotation: [tc('TC-UIP-003')] }, async ({ page, anyUiPage: ui }) => {
    await ui.open(AnyUiPage.overviewPath);

    await test.step('Click the card "Checkboxes"', () => ui.card(AnyUiPage.pathOf('checkbox')).click());

    await expect(page).toHaveURL(/\/ui-testing\/checkbox\/$/);
    await expect(ui.title).toHaveText('Checkboxes');
  });
});
