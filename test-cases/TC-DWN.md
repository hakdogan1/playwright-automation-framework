# File Download — test cases

Module: `/ui-testing/file-download/` · Automated in `tests/01_ui-testing/06-files-images/02-file-download.spec.ts`
Source of expected values: QA Practice `FileDownloadWidget` / `downloadBlob` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/06-files-images/file-download.data.ts`.

> **Scope and safety.** The files are Blobs built in the browser and downloaded through a temporary `<a download>`; nothing is fetched or sent, and the Production Guard reports confirm it. Downloaded files live only in Playwright's temporary download folder for the test and are never attached to evidence.

> **Personal data.** The CSV contains a real-looking e-mail address on the app owner's domain. It is not copied into test data or this document. The test checks only the first line, so a failure message cannot contain it.

## TC-DWN-001 — A user can download the text file
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-download/` is open; fresh browser context.

**Acceptance criteria**
- The file has the right name and text.

**Steps**
1. Click "Download TXT".

**Expected result**
- `validation-lab-sample.txt` with the exact text; the page shows the file name.

## TC-DWN-002 — A user can download the CSV file
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-download/` is open; fresh browser context.

**Acceptance criteria**
- The file has the right name and columns.

**Steps**
1. Click "Download CSV".

**Expected result**
- `validation-lab-users.csv`; the first line is `name,email,role,status`.

## TC-DWN-003 — A user can download the PDF file
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/file-download/` is open; fresh browser context.

**Acceptance criteria**
- The file is a PDF.

**Steps**
1. Click "Download PDF".

**Expected result**
- `validation-lab-sample.pdf`; the file starts with `%PDF-`.
