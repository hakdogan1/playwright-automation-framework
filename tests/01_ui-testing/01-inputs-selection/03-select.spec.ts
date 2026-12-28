// https://qapractice.hakdogan.com/ui-testing/select/

import { test, expect, tc } from '../../../fixtures';
import { QA_TOOLS } from '../../../data/01_ui-testing/01-inputs-selection/select.data';
import { logVerified } from '../../../utils/log';

// Open the Single Select page before each test
test.beforeEach(async ({ nativeSelectPage }) => {
  await nativeSelectPage.goto();
});

// Positive: the list shows every tool and Playwright is selected first
test('defaults to Playwright and lists exactly the supported tools', { tag: '@smoke', annotation: tc('TC-DDL-001') }, async ({ nativeSelectPage }) => {
  // Check the list of tools
  await expect(nativeSelectPage.select.getByRole('option')).toHaveText([...QA_TOOLS]);

  // Check that Playwright is selected
  await expect(nativeSelectPage.select).toHaveValue('playwright');
  await expect(nativeSelectPage.summary).toHaveText('Tool: Playwright');
  await logVerified('selected tool', nativeSelectPage.summary);
});

// Positive: a user can select each tool
for (const tool of QA_TOOLS) {
  test(`selecting "${tool}" updates the summary`, { tag: '@functional', annotation: tc('TC-DDL-002') }, async ({ nativeSelectPage }) => {
    // Select the tool
    await nativeSelectPage.select.selectOption({ label: tool });

    // Check that the page shows this tool
    await expect(nativeSelectPage.summary).toHaveText(`Tool: ${tool}`);
    await logVerified('selected tool', nativeSelectPage.summary);
  });
}
