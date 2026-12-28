// https://qapractice.hakdogan.com/ui-testing/form-multi-step/

import { test, expect, tc } from '../../../fixtures';
import { VALID_WIZARD, WIZARD_MESSAGES, wizardProgress } from '../../../data/01_ui-testing/02-forms/form-multi-step.data';
import { logVerified } from '../../../utils/log';

// Open the Multi-Step Form page before each test
test.beforeEach(async ({ multiStepFormPage }) => {
  await multiStepFormPage.goto();
});

// Positive: a user can go through all five steps and send the form
test('a valid wizard goes through all five steps and submits', { tag: '@smoke', annotation: tc('TC-MSF-001') }, async ({ multiStepFormPage }) => {
  // Check that step 1 is open and Back is off
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await expect(multiStepFormPage.back).toBeDisabled();

  // Fill personal info and press Next
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await expect(multiStepFormPage.message).toHaveText(WIZARD_MESSAGES.valid);
  await multiStepFormPage.next.click();

  // Check that step 2 is open
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(1));

  // Fill the address and press Next
  await multiStepFormPage.address.fill(VALID_WIZARD.address);
  await multiStepFormPage.city.fill(VALID_WIZARD.city);
  await multiStepFormPage.next.click();

  // Check that step 3 is open
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(2));

  // Choose preferences and press Next
  await multiStepFormPage.language.selectOption('tr');
  await multiStepFormPage.newsletter.check();
  await multiStepFormPage.next.click();

  // Check that step 4 shows everything the user typed
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(3));
  await expect(multiStepFormPage.reviewSummary).toHaveText(`${VALID_WIZARD.firstName} · ${VALID_WIZARD.email} · ${VALID_WIZARD.address}, ${VALID_WIZARD.city}`);

  // Press Next on the review
  await multiStepFormPage.next.click();

  // Check that step 5 is open and there is no Next button
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(4));
  await expect(multiStepFormPage.root.getByText(WIZARD_MESSAGES.ready, { exact: true })).toBeVisible();
  await expect(multiStepFormPage.next).toHaveCount(0);

  // Submit
  await multiStepFormPage.submit.click();

  // Check the success message
  await expect(multiStepFormPage.result).toHaveAttribute('data-state', 'success');
  await expect(multiStepFormPage.message).toHaveText(WIZARD_MESSAGES.done);
  await logVerified('message', multiStepFormPage.message);
});

// Negative: a user cannot leave step 1 without a name and a correct email
test('step 1 blocks Next until first name and a valid email are given', { tag: '@negative', annotation: tc('TC-MSF-002') }, async ({ multiStepFormPage }) => {
  // Check that the step is not complete
  await expect(multiStepFormPage.message).toHaveText(WIZARD_MESSAGES.incomplete);

  // Press Next on the empty step
  await multiStepFormPage.next.click();

  // Check the errors, and that step 1 is still open
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await expect(multiStepFormPage.result).toHaveAttribute('data-state', 'error');
  await expect(multiStepFormPage.errors).toHaveText([...WIZARD_MESSAGES.step1Errors]);

  // Enter an invalid email and press Next
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill('qa.wizard@example');
  await multiStepFormPage.next.click();

  // Check that only the email error is left
  await expect(multiStepFormPage.errors).toHaveText([WIZARD_MESSAGES.step1Errors[1]]);
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await logVerified('error', multiStepFormPage.errors);
});

// Negative: a user cannot leave step 2 without an address and a city
test('step 2 blocks Next until address and city are given', { tag: '@negative', annotation: tc('TC-MSF-003') }, async ({ multiStepFormPage }) => {
  // Complete step 1
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await multiStepFormPage.next.click();

  // Press Next on the empty address step
  await multiStepFormPage.next.click();

  // Check the errors, and that step 2 is still open
  await expect(multiStepFormPage.errors).toHaveText([...WIZARD_MESSAGES.step2Errors]);
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(1));
  await logVerified('step', multiStepFormPage.progress);
});

// Positive: Back keeps what the user typed
test('Back keeps the entered values and clears the errors', { tag: '@functional', annotation: tc('TC-MSF-004') }, async ({ multiStepFormPage }) => {
  // Complete step 1, then press Next on the empty step 2
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await multiStepFormPage.next.click();
  await multiStepFormPage.next.click();
  await expect(multiStepFormPage.errors).toHaveCount(2);

  // Press Back
  await multiStepFormPage.back.click();

  // Check that step 1 still has the values and no errors
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(0));
  await expect(multiStepFormPage.firstName).toHaveValue(VALID_WIZARD.firstName);
  await expect(multiStepFormPage.email).toHaveValue(VALID_WIZARD.email);
  await expect(multiStepFormPage.errors).toHaveCount(0);
  await expect(multiStepFormPage.back).toBeDisabled();
  await logVerified('step', multiStepFormPage.progress);
});

// Edge case: Back works after the form is sent
test('Back after submitting leaves the success state', { tag: '@edge', annotation: tc('TC-MSF-005') }, async ({ multiStepFormPage }) => {
  // Complete every step and submit
  await multiStepFormPage.firstName.fill(VALID_WIZARD.firstName);
  await multiStepFormPage.email.fill(VALID_WIZARD.email);
  await multiStepFormPage.next.click();
  await multiStepFormPage.address.fill(VALID_WIZARD.address);
  await multiStepFormPage.city.fill(VALID_WIZARD.city);
  for (let i = 0; i < 3; i++) await multiStepFormPage.next.click();
  await multiStepFormPage.submit.click();
  await expect(multiStepFormPage.result).toHaveAttribute('data-state', 'success');

  // Press Back
  await multiStepFormPage.back.click();

  // Check that step 4 is open and the success message is gone
  await expect(multiStepFormPage.progress).toHaveText(wizardProgress(3));
  await expect(multiStepFormPage.result).not.toHaveAttribute('data-state', 'success');
  await expect(multiStepFormPage.message).toHaveText(WIZARD_MESSAGES.valid);
  await logVerified('step', multiStepFormPage.progress);
});
