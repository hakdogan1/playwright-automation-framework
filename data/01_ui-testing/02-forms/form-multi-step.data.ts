/** Expected values of /ui-testing/form-multi-step/. Source: QA Practice revision 3d14d23 (`form-lab.tsx`). */

export const WIZARD_STEPS = ['Personal Info', 'Address', 'Preferences', 'Review', 'Submit'] as const;
export const wizardProgress = (index: number) => `Step ${index + 1} of ${WIZARD_STEPS.length}: ${WIZARD_STEPS[index] ?? ''}`;
export const VALID_WIZARD = { firstName: 'Test', email: 'qa.wizard@example.test', address: 'Teststrasse 1', city: 'Berlin' } as const;
export const WIZARD_MESSAGES = {
  incomplete: 'Complete required fields before continuing.',
  valid: 'Step is valid. Continue when ready.',
  ready: 'Ready to submit the completed wizard.',
  done: 'Multi-step form submitted successfully.',
  step1Errors: ['First Name is required.', 'Email must be valid.'],
  step2Errors: ['Address is required.', 'City is required.'],
} as const;
