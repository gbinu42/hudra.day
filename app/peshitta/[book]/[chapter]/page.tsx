import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChapterReader from "@/components/peshitta/ChapterReader";
import {
  bareSyriac,
  chapterPath,
  getPeshittaBook,
  isOldTestament,
  peshittaBooks,
  peshittaChapters,
  peshittaName,
} from "@/lib/peshitta";
import { getChapterRows } from "@/lib/peshitta-data";
import { chapterRecordings } from "@/lib/peshitta-recordings-data";
import {
  chapterJsonLd,
  bookPreview,
  peshittaMetadata,
} from "@/lib/peshitta-seo";

type Props = { params: Promise<{ book: string; chapter: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return peshittaChapters.map(({ book, chapter }) => ({
    book: book.slug,
    chapter: String(chapter),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { book: slug, chapter } = await params;
  const book = getPeshittaBook(slug);
  if (!book) return {};
  const name = peshittaName(book, "en", +chapter);
  const syriac = bareSyriac(peshittaName(book, "syr", +chapter));
  const malayalam = peshittaName(book, "ml", +chapter);
  return peshittaMetadata({
    title: `${name} - Mosul Peshitta`,
    description: `${name} in Syriac from the Mosul Peshitta, with all its vowels, and in Malayalam beside it. ${syriac}, ${malayalam}.`,
    path: chapterPath(slug, +chapter),
    image: bookPreview(book),
    keywords: [
      `${book.en} ${chapter}`,
      `${book.en} Peshitta`,
      `${book.en} in Syriac`,
      bareSyriac(book.syr),
      book.ml,
    ],
  });
}

export default async function PeshittaChapterPage({ params }: Props) {
  const { book: slug, chapter } = await params;
  const book = getPeshittaBook(slug);
  const rows = book && getChapterRows(slug, +chapter);
  if (!rows) notFound();
  const old = isOldTestament(slug);
  // volume 1 of the Mosul edition ends with Esther, volume 2 begins with Job
  const books = peshittaBooks.map((b) => b.slug);
  const year = !old
    ? 1891
    : books.indexOf(slug) < books.indexOf("job")
      ? 1887
      : 1888;
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: chapterJsonLd(book, +chapter) }}
      />
      <ChapterReader
        slug={slug}
        chapter={+chapter}
        rows={rows}
        recordings={chapterRecordings(slug, +chapter)}
      />
      <p className="mx-auto max-w-3xl px-4 pb-10 text-center text-xs leading-relaxed text-muted-foreground">
        Syriac: Peshitta of the Dominican Fathers, Mosul, {year}, with the
        corrections of the Beirut reprint of 1951. Malayalam:{" "}
        {!old && (
          <>
            <span lang="ml">ക. നി. മൂ. സ.</span> Mani Kathanar (Fr. Emmanuel
            Andumalil T.O.C.D), Mannanam, 1935-1940
          </>
        )}
        {["matthew", "mark", "luke", "john"].includes(slug) &&
          ", and the same in modern Malayalam"}
        {slug === "mark" &&
          "; Malpan Koonammakkal Thoma Kathanar, Beth Aprem Nazrani Dayra, Kuravilangad, 2017"}
        {!old && "; "}Fr. Mathew Uppani CMI, Deepika Book House, Kottayam, 1997.{" "}
        {rows.some((r) => r.r) &&
          "Malabar reading: the Syriac in Malayalam and Latin letters as it is read in the Malabar tradition, proofread by hand. "}
        {old
          ? "Syriac transcribed by Claude Opus 5.6, Malayalam by Claude Opus 5.5; not yet proofread by hand."
          : "Transcribed by Claude Opus 5.5; manual proofreading is still going on."}
      </p>
    </main>
  );
}
