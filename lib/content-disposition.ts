/**
 * HTTP header values must be Latin-1 (code points 0–255). Filenames with
 * Syriac or other Unicode characters have to be encoded per RFC 5987.
 */
export function contentDispositionAttachment(filename: string): string {
  const ascii = filename
    .replace(/[^\x20-\x7E]/g, "_")
    .replace(/["\\]/g, "_")
    .trim();
  const fallback = ascii || "download";
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}
