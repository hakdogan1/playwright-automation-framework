# Checkout Form — test cases

Module: `/ui-testing/form-checkout/` · Automated in `tests/01_ui-testing/02-forms/07-form-checkout.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-checkout` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-checkout.data.ts` (synthetic, `.test` mail domain).

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **Payment method.** A select with two test options (`test-success`, `test-declined`); the form has no card fields.

## TC-CKO-001 — A user can order
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-checkout/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A complete order is sent.

**Steps**
1. Fill the form with "Test card - successful" and check both boxes.
2. Click "Submit order".

**Expected result**
- `data-state="success"`; "Order submitted successfully. Confirmation VL-2042 is ready."; no errors.

## TC-CKO-002 — A user cannot order when the payment is declined
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-checkout/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A declined payment stops the order.

**Steps**
1. Fill the form with "Test card - declined".
2. Click "Submit order".

**Expected result**
- `data-state="error"`; the only error is "Declined payment blocks checkout."
