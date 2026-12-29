# Address Form — test cases

Module: `/ui-testing/form-address/` · Automated in `tests/01_ui-testing/02-forms/05-form-address.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-address` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-address.data.ts` (synthetic, `.test` mail domain).

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **Rules.** Postal code `/^[A-Za-z0-9 -]{4,10}$/`. The success message shows the country code (e.g. `DE`), as the source does.

## TC-ADR-001 — A user can save an address
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-address/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A complete address is saved. Line 2 is optional.

**Steps**
1. Fill every field except line 2 (Berlin, DE).
2. Click "Save address".

**Expected result**
- `data-state="success"`; "Address saved for Berlin, DE."; no errors.

## TC-ADR-003 — Postal code rules (data-driven: 6 rows)
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-address/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A postal code has 4 to 10 letters, numbers, spaces or hyphens.

**Steps**
1. Fill a correct address with the postal code 123 / 1234 / SW1A 1AA / AB-12345-C / AB-12345-CD / 1234#.
2. Click "Save address".

**Expected result**
- Rejected with the only error "Postal code format is invalid.": 123, AB-12345-CD, 1234#. Accepted: the others.

## TC-ADR-005 — A user cannot save an address without a country
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-address/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- The country is required.

**Steps**
1. Fill the form, but leave "Select country".
2. Click "Save address".

**Expected result**
- `data-state="error"`; the only error is "Country is required."
