# Profile Update Form — test cases

Module: `/ui-testing/form-profile/` · Automated in `tests/01_ui-testing/02-forms/08-form-profile.spec.ts`
Source of expected values: QA Practice `form-lab.tsx` (`form-profile` config) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/02-forms/lab-form.data.ts`, `data/01_ui-testing/02-forms/form-profile.data.ts` (synthetic, `.test` mail domain).

> **Scope and clock.** Client-only Form Lab form (`ConfiguredForm`): `form-lab.tsx` has no network or storage calls; the Production Guard reports confirm it. The page object (`LabFormPage`, shared by the six configured forms) installs and pauses the fake clock; `submit()` advances exactly the 360 ms validation delay.

> **Selects.** Language and timezone are always chosen explicitly in these cases. **Not asserted (OBS-09):** both selects show their first option while the form state is empty, so a profile submitted without touching them is rejected as "Language is required." and "Timezone is required."; the "email already used" trigger address is on a non-reserved domain and is not copied (privacy gate).

> **Files.** Synthetic in-memory TXT (`data/synthetic-files.ts`); only the file name is checked by the app.

## TC-PRF-001 — A user can update the profile
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-profile/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- A complete profile is saved.

**Steps**
1. Fill name, email, phone, language "de" and timezone "Europe/Berlin".
2. Click "Update profile".

**Expected result**
- `data-state="success"`; "Profile updated."; no errors.

## TC-PRF-003 — A user cannot use a text file as a profile picture
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/form-profile/` is open; fresh browser context; fake clock installed and paused.

**Acceptance criteria**
- The picture must be a PNG or JPG file.

**Steps**
1. Fill the form and choose `avatar.txt` as the picture.
2. Click "Update profile".

**Expected result**
- `data-state="error"`; the only error is "Upload invalid file type."
