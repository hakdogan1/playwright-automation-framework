# File Upload — test cases

Module: `/ui-testing/file-upload/` · Automated in `tests/01_ui-testing/06-files-images/01-file-upload.spec.ts`
Source of expected values: QA Practice `FileUploadWidget` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Texts: `data/01_ui-testing/06-files-images/file-upload.data.ts`.

> **Scope and safety.** The widget validates and previews the file in the browser only (`URL.createObjectURL`). There is no upload request; the Production Guard reports confirm that nothing was written. All files are synthetic (generated pixels, fixed strings).

> **Not asserted here (see `docs/observations/OBS-03-file-upload-validation.md`).** Measured in all three engines:
> - After a rejected file, the previous preview stays.
> - Any `image/*` (for example GIF) is accepted, although the message says PNG or JPG.
> - Content is not checked (text bytes declared as PNG are accepted).
> - Clearing the selection keeps the old name and preview.
> These look unintended. They are reported, not encoded as expected behaviour.

## TC-UPL-001 — A user can choose a PNG picture
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-upload/` is open; fresh browser context.

**Acceptance criteria**
- A correct picture shows on the page.

**Steps**
1. Choose a PNG picture.

**Expected result**
- The file name and the picture show; there is no error.

## TC-UPL-003 — A user cannot choose a PDF file
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-upload/` is open; fresh browser context.

**Acceptance criteria**
- Only pictures are allowed.

**Steps**
1. Choose a PDF file.

**Expected result**
- "Unsupported file type. Use a PNG or JPG."; no picture.

## TC-UPL-005 — A user cannot choose a picture that is too big
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-upload/` is open; fresh browser context.

**Acceptance criteria**
- A picture can have 1 MB at most.

**Steps**
1. Choose a picture of 1,048,577 bytes (one byte over 1 MB).

**Expected result**
- "File exceeds 1MB cap."; no picture.
