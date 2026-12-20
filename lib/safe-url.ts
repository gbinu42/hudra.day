/**
 * Recording links come from visitors. Only open or link to plain web
 * addresses: a "javascript:" or "data:" address would run code on hudra.day.
 */
export function safeHttpUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

export function openExternal(url?: string | null): void {
  const safe = safeHttpUrl(url);
  if (safe) window.open(safe, "_blank", "noopener,noreferrer");
}

export function isHttpUrl(url?: string | null): boolean {
  return safeHttpUrl(url) !== null;
}
