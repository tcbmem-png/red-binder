// @red-binder/engine/browser — the ONLY browser-coupled export, kept in its own entry so the
// core stays pure (no window/fs/network). Per docs/ARCHITECTURE.md §3.
import type { RenderResult } from './types';

/** A finished document held in the page's memory, with a local blob: link to save it from. */
export interface SavedFile {
  filename: string;
  url: string;
}

/**
 * Give each result a local link. Nothing is uploaded — the bytes were generated on-device and
 * only the user receives them. The links work until releaseFiles() runs or the page closes.
 */
export function toSavedFiles(results: RenderResult[]): SavedFile[] {
  return results.map(({ filename, bytes }) => {
    // Cast: TS 5.7 types Uint8Array as Uint8Array<ArrayBufferLike>, which the DOM lib's
    // BlobPart (ArrayBufferView<ArrayBuffer>) rejects. The bytes are plain ArrayBuffer-backed.
    const blob = new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' });
    return { filename, url: URL.createObjectURL(blob) };
  });
}

/**
 * Start a download for each file, one at a time, which also keeps outputs separate (the Pocket
 * Plan is never auto-bundled). Some phones allow only the first of several automatic downloads,
 * so the caller must also show every file as its own link.
 */
export async function downloadFiles(files: SavedFile[], gapMs = 300): Promise<void> {
  for (const file of files) {
    const anchor = document.createElement('a');
    anchor.href = file.url;
    anchor.download = file.filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    await new Promise((resolve) => setTimeout(resolve, gapMs));
  }
}

/** Drop the documents from memory. */
export function releaseFiles(files: SavedFile[]): void {
  for (const file of files) URL.revokeObjectURL(file.url);
}
