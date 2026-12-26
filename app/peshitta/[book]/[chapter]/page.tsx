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
import { ENGLISH_TEXTS, type Column } from "@/lib/peshitta-texts";

/** The printed books of the English translations, for the credits below a chapter */
const ENGLISH_CREDITS: Record<(typeof ENGLISH_TEXTS)[number], string> = {
  l: "George M. Lamsa, The Holy Bible from Ancient Eastern Manuscripts, Philadelphia, 1957, used by permission",
  d: "James Murdock, The New Testament, New York, 1851",
  e: "John Wesley Etheridge, London, 1846 (Gospels) and 1849 (Acts to Revelation)",
  n: "William Norton, London, 1889 (Hebrews, James, 1 Peter, 1 John) and 1890 (letters of Paul)",
  o: "Andrew Oliver, A Translation of the Syriac Peshito Version of the Psalms of David, Boston, 1861",
  c: "R. H. Charles, The Apocalypse of Baruch, London, 1918",
  y: "Paul D. Younan, Peshitta Aramaic/English Interlinear New Testament, 2000",
};

/** The Malayalam translations of single books of the Old Testament, printed at Mannanam */
const MANNANAM_CREDITS = {
  f: "Fr. Charles T.O.C.D., 3rd edition, Mannanam, 1940",
  t: "the translators of the T.O.C.D., Mannanam",
  v: "Mani Kathanar (Fr. Emmanuel Andumalil T.O.C.D.), poems on selected proverbs, 1921",
} as const;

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
  const english = getChapterRows(slug, +chapter).some((r) =>
    ENGLISH_TEXTS.some((c) => r[c]),
  );
  const malayalam = peshittaName(book, "ml", +chapter);
  return peshittaMetadata({
    title: `${name} - Mosul Peshitta`,
    description: `${name} in Syriac from the Mosul Peshitta, with all its vowels, and in Malayalam${english ? " and English" : ""} translation. ${syriac}, ${malayalam}.`,
    path: chapterPath(slug, +chapter),
    image: bookPreview(book),
    keywords: [
      `${book.en} ${chapter}`,
      `${book.en} Peshitta`,
      `${book.en} in Syriac`,
      ...(english ? [`${book.en} Peshitta in English`] : []),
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
  const has = (c: Column) => rows.some((r) => r[c]);
  const english = ENGLISH_TEXTS.filter(has);
  const mannanam = (["f", "t", "v"] as const).filter(has);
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
        dangerouslySetInnerHTML={{
          __html: chapterJsonLd(book, +chapter, english.length > 0),
        }}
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
        {mannanam.map(
          (c) =>
            `${MANNANAM_CREDITS[c]}${c === "t" ? `, ${slug === "joshua" ? 1942 : 1950}` : ""}; `,
        )}
        {!old && "; "}Fr. Mathew Uppani CMI, Deepika Book House, Kottayam, 1997.{" "}
        {english.length > 0 &&
          `English: ${english.map((c) => ENGLISH_CREDITS[c]).join("; ")}. `}
        {has("r") &&
          "Malabar reading: the Syriac in Malayalam and Latin letters as it is read in the Malabar tradition, proofread by hand. "}
        {old
          ? `Syriac transcribed by Claude Opus 5.6, Malayalam by Claude Opus ${mannanam.length > 0 ? "5.6 (Mannanam) and 5.5 (Uppani)" : "5.5"}; not yet proofread by hand.`
          : "Transcribed by Claude Opus 5.5; manual proofreading is still going on."}
      </p>
    </main>
  );
}
