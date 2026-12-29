# Generate Text File — test cases

Module: `/ui-testing/generate-text-file/` · Automated in `tests/01_ui-testing/06-files-images/04-generate-text-file.spec.ts`
Source of expected values: QA Practice `GenerateTextFileWidget / downloadBlob` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264.

> **Reuse.** Same Blob download helpers as File Download (TC-DWN); content checked in memory only. Texts are synthetic.

> **Not asserted (see `docs/observations/OBS-10-otp-and-text-file.md`).** An empty textarea is downloaded as a 0-byte file with "ready · 0 bytes" and no hint.

## TC-TXT-002 — A user can write a text and download it
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/generate-text-file/` is open; fresh browser context.

**Acceptance criteria**
- The file has the text of the user.

**Steps**
1. Write a text with two lines.
2. Click "Generate file".

**Expected result**
- `generated-qa-notes.txt` has the same text; the page shows the file name.
