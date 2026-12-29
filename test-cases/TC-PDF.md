# PDF Download — test cases

Module: `/ui-testing/pdf-download/` · Automated in `tests/01_ui-testing/06-files-images/03-pdf-download.spec.ts`
Source of expected values: QA Practice `PdfDownloadWidget / downloadBlob` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/06-files-images/pdf-download.data.ts`.

> **Reuse.** Same Blob download mechanism and helpers as File Download (`utils/downloads.ts`, TC-DWN). The file is checked in memory and never attached to evidence.

> **Content.** The same minimal PDF as OBS-04 (no xref/trailer, 0 pages): the cases assert what the app writes, not that it is a valid document.

## TC-PDF-001 — A user can download the PDF
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/pdf-download/` is open; fresh browser context.

**Acceptance criteria**
- The file has the right name and content.

**Steps**
1. Click "Download sample PDF".

**Expected result**
- `sample-validation-report.pdf` with the exact content; the page shows the file name.
