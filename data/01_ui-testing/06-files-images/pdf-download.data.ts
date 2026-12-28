/** Expected values of /ui-testing/pdf-download/. Source: QA Practice revision 3d14d23 (`PdfDownloadWidget`). */
export const PDF_DOWNLOAD = {
  name: 'sample-validation-report.pdf',
  mimeType: 'application/pdf',
  idle: 'No PDF download yet.',
  result: (name: string, bytes: number) => `${name} · ${bytes} bytes`,
  /** Exact content written by the app (structure only; see OBS-04 for the same minimal PDF). */
  content: '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 0>>endobj\n%%EOF\n',
} as const;
