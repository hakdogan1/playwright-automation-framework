/**
 * Form Lab — the eight forms besides Form Register: login, contact, address, payment, checkout,
 * profile, multi-step and validation-errors. Expectations read from the app source (`form-lab.tsx`,
 * QA Practice revision 3d14d23; identical in the local build d856264). The widget is client-only
 * (no network or storage calls).
 *
 * All values are synthetic and use the reserved `.test` mail domain. The app's own trigger
 * addresses for "locked account" (login) and "email already used" (profile) are on a
 * non-reserved domain; they are deliberately not copied here (privacy gate, OBS-09).
 * No card number is used anywhere: the payment tests check only the rules that can be exercised
 * without one (see TC-PAY.md).
 */
export const LAB_FORM_SUBMIT_DELAY_MS = 360;

export interface LabFormDefinition<F extends string = string> {
  slug: string;
  path: string;
  title: string;
  submitLabel: string;
  /** Field key → the app's field id (test id `<slug>-<id>`). */
  fields: Record<F, string>;
}

export const def = <F extends string>(slug: string, title: string, submitLabel: string, fields: Record<F, string>): LabFormDefinition<F> => ({
  slug,
  path: `/ui-testing/${slug}/`,
  title,
  submitLabel,
  fields,
});

export const IDLE_MESSAGE = 'Awaiting submission.';
export const VALIDATING_LABEL = 'Validating...';
export const ERROR_TOAST = 'Error toast: Fix validation errors before submitting.';
export const successToast = (message: string) => `Success toast: ${message}`;
export const issuesMessage = (count: number) => `${count} validation issue${count === 1 ? '' : 's'} found.`;
