import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getChapterRows } from "@/lib/peshitta-data";
import {
  chapterPath,
  formatNumber,
  getPeshittaBook,
  peshittaName,
  peshittaTitle,
} from "@/lib/peshitta";
import { readerFont } from "@/lib/peshitta-fonts";
import { cn } from "@/lib/utils";

const books = [
  "genesis",
  "psalms",
  "isaiah",
  "matthew",
  "mark",
  "luke",
  "john",
].map((slug) => getPeshittaBook(slug)!);

/** A title with its second part, after the dash, on a line of its own */
const lines = (title: string) =>
  title.split(" - ").map((part) => (
    <span key={part} className="block">
      {part}
    </span>
  ));

/** The Peshitta on the home page, with the beginning of the Gospel of John */
export default function HomeFeature() {
  const rows = getChapterRows("john", 1).slice(0, 3);
  const malayalam = readerFont("a", "");
  return (
    <section id="peshitta" className="bg-white px-4 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <h2 className="space-y-2 text-center lg:text-left">
            <span
              lang="syc"
              dir="rtl"
              className="block font-east-syriac-mosul text-[1.6rem] leading-relaxed text-primary sm:text-[2.6rem] sm:leading-relaxed"
            >
              {lines(peshittaTitle.syr)}
            </span>
            <span className="block text-2xl font-semibold sm:text-3xl">
              {lines(peshittaTitle.en)}
            </span>
            <span lang="ml" className="block text-xl text-muted-foreground">
              {peshittaTitle.ml}
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            This is the first digitized version of the Mosul Peshitta to be
            published: the complete East Syriac Bible, Old and New Testaments,
            printed in Mosul between 1887 and 1891, with all its vowels, in a
            font made after the type of the book. Malayalam translations made
            from the Peshitta stand beside it verse by verse: that of Fr. Uppani
            (1997) for the whole Bible, and that of Mani Kathanar, printed at
            Mannanam between 1935 and 1940, for the New Testament.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-primary">
            {books.map((book) => (
              <Link
                key={book.slug}
                href={chapterPath(book.slug, 1)}
                className="hover:underline"
              >
                {peshittaName(book, "en")}
              </Link>
            ))}
          </div>
          <Button size="lg" className="px-6 text-base" asChild>
            <Link href="/peshitta">
              <BookOpen aria-hidden />
              Read the Peshitta
            </Link>
          </Button>
        </div>
        <Link
          href={chapterPath("john", 1)}
          aria-label={peshittaName(getPeshittaBook("john")!, "en", 1)}
          className="block rounded-xl border border-gray-200 bg-white p-6 text-black shadow-sm transition hover:border-primary/30 hover:shadow-md sm:p-8"
        >
          <div
            lang="syc"
            dir="rtl"
            className="font-east-syriac-mosul text-[1.6rem] leading-[1.75] sm:text-3xl sm:leading-[1.75]"
          >
            {rows.map((row) =>
              row.s?.map(([n, , text]) => (
                <p key={n}>
                  <span className="me-2 text-[0.85em] text-primary/70">
                    {formatNumber(n, "syr")}:
                  </span>
                  {text}
                </p>
              )),
            )}
          </div>
          <div
            lang="ml"
            className={cn(
              malayalam.className,
              "mt-5 border-t border-gray-200 pt-5 text-lg leading-loose",
            )}
          >
            {rows.map((row) =>
              row.a?.map(([n, , text]) => (
                <p key={n}>
                  <span className="me-2 text-[0.8em] text-primary/70">
                    {n}.
                  </span>
                  {malayalam.adapt ? malayalam.adapt(text) : text}
                </p>
              )),
            )}
          </div>
        </Link>
      </div>
    </section>
  );
}
