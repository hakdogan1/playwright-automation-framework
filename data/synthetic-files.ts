/**
 * Synthetic files for upload tests, built in memory (Playwright FilePayload). No real person,
 * photo or document: the picture is one pixel, the text and PDF are fixed strings.
 */

export interface SyntheticFile {
  name: string;
  mimeType: string;
  buffer: Buffer;
}

/** 1×1 PNG, 69 bytes. */
const PNG_1X1 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGO4o6EBAAMQAS0ujiXaAAAAAElFTkSuQmCC';

const from = (base64: string) => Buffer.from(base64, 'base64');

export const pngFile = (name = 'qa-avatar.png'): SyntheticFile => ({ name, mimeType: 'image/png', buffer: from(PNG_1X1) });

/**
 * A valid 1×1 PNG padded with zero bytes after its IEND chunk to exactly `size` bytes.
 * Decoders ignore data after IEND, so the file stays a real PNG of the requested size.
 */
export function pngOfSize(size: number, name = `qa-avatar-${size}.png`): SyntheticFile {
  const png = from(PNG_1X1);
  if (size < png.length) throw new Error(`pngOfSize: ${size} is smaller than the PNG itself (${png.length})`);
  return { name, mimeType: 'image/png', buffer: Buffer.concat([png, Buffer.alloc(size - png.length)]) };
}

export const textFile = (name = 'qa-notes.txt'): SyntheticFile => ({ name, mimeType: 'text/plain', buffer: Buffer.from('Synthetic QA note.\n') });

export const pdfFile = (name = 'qa-report.pdf'): SyntheticFile => ({
  name,
  mimeType: 'application/pdf',
  buffer: Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 0>>endobj\n%%EOF\n'),
});
