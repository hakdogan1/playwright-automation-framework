# Payment Form — test cases

Module: `/ui-testing/form-payment/` · Automated in `tests/01_ui-testing/02-forms/06-form-payment.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-payment` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-payment.data.ts` (synthetic, `.test` mail domain).

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **No real card number.** The tests use sixteen zeros. The page accepts any 13 to 19 digits, and this is nobody's card. The success message always says "TEST CARD 4242", whatever the number is.

> **Not automated:** the special test cards 4000…0002 (declined) and 4000…3155 (authentication required).

> **Not asserted (OBS-09).** The required messages say "Cvv is required." and "Billing Zip is required." (labels "CVV", "Billing ZIP"); the expiry check is a fixed regular expression (years 26–99), so an expired date such as 01/26 passes in November 2026.

## TC-PAY-003 — A user cannot pay when the card number has letters
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-payment/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A card number can only have digits.

**Steps**
1. Fill the form with the card number `abcd efgh ijkl mnop`.
2. Click "Pay with test card".

**Expected result**
- `data-state="error"`; the only error is "Card number format is invalid."

## TC-PAY-004 — Expiry date rules (data-driven: 6 rows)
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-payment/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- The expiry date is MM/YY: month 01 to 12, year 26 or later.

**Steps**
1. Fill the form with the expiry date 12/30 / 1/30 / 13/30 / 00/30 / 12/25 / 12-30.
2. Click "Pay with test card".

**Expected result**
- Accepted: 12/30. The others are rejected with the only error "Expiry Date is required and must be future MM/YY."

## TC-PAY-007 — A user can pay with a test card
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-payment/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A complete form is paid.

**Steps**
1. Fill the form with the card number `0000 0000 0000 0000`.
2. Click "Pay with test card".

**Expected result**
- `data-state="success"`; "Payment successful with TEST CARD 4242."; no errors.
