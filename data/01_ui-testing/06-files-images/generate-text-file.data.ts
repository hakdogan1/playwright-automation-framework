/** Expected values of /ui-testing/generate-text-file/. Source: QA Practice revision 3d14d23 (`GenerateTextFileWidget`). */
export const TEXT_FILE = {
  name: 'generated-qa-notes.txt',
  mimeType: 'text/plain',
  defaultText: 'Release notes\n- Login smoke passed\n- Dashboard metrics verified\n',
  idle: 'Generated file not downloaded yet.',
  result: (name: string, bytes: number) => `${name} ready · ${bytes} bytes`,
  /** Multi-byte UTF-8 sample (more bytes than characters, including a 4-byte emoji). */
  unicode: 'Ünïcødé ✓ 🙂',
} as const;
