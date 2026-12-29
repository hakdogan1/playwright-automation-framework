// https://qapractice.hakdogan.com/ui-testing/select/

import { test, expect, tc } from '../../../fixtures';
import { QA_TOOLS } from '../../../data/01_ui-testing/01-inputs-selection/select.data';
import { logVerified } from '../../../utils/log';

// Open the Single Select page before each test
test.beforeEach(async ({ nativeSelectPage }) => {
  await nativeSelectPage.goto();
});

// Positive: a user can select each tool
for (const tool of QA_TOOLS) {
  test(`user can select "${tool}"`, { tag: '@smoke', annotation: tc('TC-DDL-002') }, async ({ nativeSelectPage }) => {
    // Select the tool
    await nativeSelectPage.select.selectOption({ label: tool });

    // Check that the page shows this tool
    await expect(nativeSelectPage.summary).toHaveText(`Tool: ${tool}`);
    await logVerified('selected tool', nativeSelectPage.summary);
  });
}
