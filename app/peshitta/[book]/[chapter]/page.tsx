import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChapterReader from "@/components/peshitta/ChapterReader";
import {
  bareSyriac,
  chapterPath,
  getPeshittaBook,
  peshittaChapters,
  peshittaName,
} from "@/lib/peshitta";
import { getChapterRows } from "@/lib/peshitta-data";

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
  const title = `${peshittaName(book, "en", +chapter)} - Mosul Peshitta`;
  const description = `${book.en}, chapter ${chapter}, in Syriac from the Mosul Peshitta, with Malayalam translation. ${bareSyriac(book.syr)}, ${book.ml}.`;
  const url = `https://hudra.day${chapterPath(slug, +chapter)}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url,
      images: ["https://hudra.day/images/sliwa.png"],
    },
    alternates: { canonical: url },
  };
}

export default async function PeshittaChapterPage({ params }: Props) {
  const { book: slug, chapter } = await params;
  const book = getPeshittaBook(slug);
  const rows = book && getChapterRows(slug, +chapter);
  if (!rows) notFound();
  return (
    <main>
      <ChapterReader slug={slug} chapter={+chapter} rows={rows} />
      <p className="mx-auto max-w-3xl px-4 pb-10 text-center text-xs leading-relaxed text-muted-foreground">
        Syriac: Peshitta of the Dominican Fathers, Mosul, 1891, with the
        corrections of the Beirut reprint of 1951. Malayalam: Fr. Emmanuel Mani
        Kathanar (Fr. Emmanuel Andumalil), Mannanam, 1935-1940
        {["matthew", "mark", "luke", "john"].includes(slug) &&
          ", and the same in modern Malayalam"}
        {slug === "mark" &&
          "; Fr. Thomas Koonammakkal, Beth Aprem Nazrani Dayra, Kuravilangad, 2017"}
        . Transcribed by Claude Opus 5.5; manual proofreading is still going on.
      </p>
    </main>
  );
}
