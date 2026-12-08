import Link from "next/link";
import { Mic } from "lucide-react";
import {
  chapterPath,
  getPeshittaBook,
  peshittaName,
} from "@/lib/peshitta";
import { formatDuration } from "@/lib/peshitta-recordings";
import { getRecordings } from "@/lib/peshitta-recordings-data";
import RecordingPlayer from "./RecordingPlayer";

/** "Recordings" on the home page: one card for each voice, in the order the voices were first added, with their first recording to play and links to every chapter they read. Not shown while there are none. */
export default function HomeRecordings() {
  const recordings = getRecordings();
  if (!recordings.length) return null;

  const voices = [...new Set(recordings.map((r) => r.voice))].map((voice) => {
    const own = recordings.filter((r) => r.voice === voice);
    const books = [...new Set(own.map((r) => r.book))].map((slug) => ({
      book: getPeshittaBook(slug)!,
      chapters: [...new Set(own.filter((r) => r.book === slug).map((r) => r.chapter))].sort(
        (a, b) => a - b,
      ),
    }));
    return { voice, first: own[0], books };
  });

  return (
    <section
      id="recordings"
      className="scroll-mt-16 border-t border-gray-100 bg-white px-4 py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold sm:text-3xl">Recordings</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {voices.map(({ voice, first, books }) => (
            <article
              key={voice}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mic className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-medium">{voice}</h3>
                  {first.courtesy && (
                    <p className="text-sm text-muted-foreground">
                      Courtesy of {first.courtesy}
                    </p>
                  )}
                </div>
              </div>
              {first.description && (
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {first.description}
                </p>
              )}
              <div className="mt-auto pt-5">
                <p className="mb-1.5 flex justify-between gap-3 text-sm">
                  <Link
                    href={chapterPath(first.book, first.chapter)}
                    className="text-primary hover:underline"
                  >
                    {peshittaName(
                      getPeshittaBook(first.book)!,
                      "en",
                      first.chapter,
                    )}
                  </Link>
                  <span className="text-muted-foreground">
                    {formatDuration(first.duration)}
                  </span>
                </p>
                <RecordingPlayer src={first.url} />
                {books.map(({ book, chapters }) => (
                  <p
                    key={book.slug}
                    className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm"
                  >
                    <span className="text-muted-foreground">
                      {peshittaName(book, "en")}:
                    </span>
                    {chapters.map((c) => (
                      <Link
                        key={c}
                        href={chapterPath(book.slug, c)}
                        className="text-primary hover:underline"
                      >
                        {c}
                      </Link>
                    ))}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
