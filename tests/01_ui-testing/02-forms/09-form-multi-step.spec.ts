// https://qapractice.hakdogan.com/ui-testing/form-multi-step/

import { test, expect, tc } from '../../../fixtures';
import { VALID_WIZARD, WIZARD_MESSAGES, wizardProgress } from '../../../data/01_ui-testing/02-forms/form-multi-step.data';
import { logVerified } from '../../../utils/log';

// Open the Multi-Step Form page before each test
test.beforeEach(async ({ multiStepFormPage }) => {
  await multiStepFormPage.goto();
});

// Positive: a user can complete all five steps
test('user can complete all five steps', { tag: '@smoke', annotation: tc('TC-MSF-001') }, async ({ multiStepFormPage }) => {
  // Step 1: enter the name and email, then click "Next"
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await multiStepFormPage.next.click();

  // Step 2: enter the address, then click "Next"
  await multiStepFormPage.address.fill(VALID_WIZARD.address);
  await multiStepFormPage.city.fill(VALID_WIZARD.city);
  await multiStepFormPage.next.click();

  // Step 3: choose a language, then click "Next"
  await multiStepFormPage.language.selectOption('tr');
  await multiStepFormPage.next.click();

  // Step 4: check the data on the review, then click "Next"
  await expect(multiStepFormPage.reviewSummary).toHaveText(`${VALID_WIZARD.firstName} · ${VALID_WIZARD.email} · ${VALID_WIZARD.address}, ${VALID_WIZARD.city}`);
  await multiStepFormPage.next.click();

  // Step 5: check the step and submit the form
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(4));
  await multiStepFormPage.submit.click();

  // Check the success message
  await expect(multiStepFormPage.result).toHaveAttribute('data-state', 'success');
  await expect(multiStepFormPage.message).toHaveText(WIZARD_MESSAGES.done);
  await logVerified('message', multiStepFormPage.message);
});

// Negative: a user cannot leave step 1 when it is empty
test('user cannot leave step 1 when it is empty', { tag: '@negative', annotation: tc('TC-MSF-002') }, async ({ multiStepFormPage }) => {
  // Click "Next" without filling the step
  await multiStepFormPage.next.click();

  // Check the errors, and that step 1 is still open
  await expect(multiStepFormPage.result).toHaveAttribute('data-state', 'error');
  await expect(multiStepFormPage.errors).toHaveText([...WIZARD_MESSAGES.step1Errors]);
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await logVerified('step', multiStepFormPage.progress);
});

// Positive: Back keeps what the user typed
test('Back keeps what the user typed', { tag: '@functional', annotation: tc('TC-MSF-004') }, async ({ multiStepFormPage }) => {
  // Step 1: enter the name and email, then click "Next"
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await multiStepFormPage.next.click();
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(1));

  // Click "Back"
  await multiStepFormPage.back.click();

  // Check that step 1 is open and still has the name and email
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await expect(multiStepFormPage.firstName).toHaveValue(VALID_WIZARD.firstName);
  await expect(multiStepFormPage.email).toHaveValue(VALID_WIZARD.email);
  await logVerified('step', multiStepFormPage.progress);
});
