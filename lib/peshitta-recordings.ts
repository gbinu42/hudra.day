/** A recording of a chapter of the Peshitta. The audio is in Firebase Storage; the list is data/peshitta-recordings.json (lib/peshitta-recordings-data.ts), kept with the dev page /dev/peshitta-recordings and read while the pages are built. */
export interface PeshittaRecording {
  id: string;
  book: string;
  chapter: number;
  /** whose voice it is */
  voice: string;
  description: string;
  /** e.g. "Beth Aprem Nasrani Dayra" */
  courtesy?: string;
  /** download URL */
  url: string;
  /** path in the Storage bucket, for deleting */
  path: string;
  type: string;
  /** seconds */
  duration?: number;
  size: number;
  added: string;
}

/** 754 → "12:34" */
export function formatDuration(seconds?: number) {
  if (!seconds) return "";
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
