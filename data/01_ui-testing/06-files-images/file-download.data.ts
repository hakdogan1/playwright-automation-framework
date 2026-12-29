/**
 * Expected values of /ui-testing/file-download/. Source: QA Practice revision 3d14d23 (`FileDownloadWidget`).
 * The CSV file holds a real-looking email. It is not copied here, and the tests do not print it.
 */

export type DownloadKind = 'txt' | 'csv' | 'pdf';

export const DOWNLOADS = {
  txt: 'validation-lab-sample.txt',
  csv: 'validation-lab-users.csv',
  pdf: 'validation-lab-sample.pdf',
} as const satisfies Record<DownloadKind, string>;

export const TXT_CONTENT = 'Validation Lab TXT download\nDownloaded from UI Elements.\n';
export const CSV_HEADER = 'name,email,role,status';
