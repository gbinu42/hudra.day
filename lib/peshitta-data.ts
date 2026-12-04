import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { VerseRow } from "@/lib/peshitta";

const cache = new Map<string, VerseRow[][]>();

/** The text of a chapter, read while the pages are built. The files are written by scripts/build-peshitta.py. */
export function getChapterRows(slug: string, chapter: number): VerseRow[] {
  let book = cache.get(slug);
  if (!book) {
    book = JSON.parse(
      readFileSync(
        join(process.cwd(), "data/peshitta", `${slug}.json`),
        "utf8",
      ),
    ) as VerseRow[][];
    if (process.env.NODE_ENV === "production") cache.set(slug, book);
  }
  return book[chapter - 1];
}
