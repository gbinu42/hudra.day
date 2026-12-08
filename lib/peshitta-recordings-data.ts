import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { PeshittaRecording } from "@/lib/peshitta-recordings";

export const RECORDINGS_FILE = join(
  process.cwd(),
  "data/peshitta-recordings.json",
);

/** All recordings, in the order they were added */
export function getRecordings(): PeshittaRecording[] {
  try {
    return JSON.parse(readFileSync(RECORDINGS_FILE, "utf8"));
  } catch {
    return [];
  }
}

export const chapterRecordings = (book: string, chapter: number) =>
  getRecordings().filter((r) => r.book === book && r.chapter === chapter);
