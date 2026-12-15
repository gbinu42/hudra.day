import { numberToSyriac } from "@/lib/utils/syriacNumerals";

/** The script in which names of books and numbers are shown */
export type NameLang = "syr" | "en" | "ml";

export interface PeshittaBook {
  slug: string;
  chapters: number;
  /** Syriac names as in the titles of the Mosul edition. These are printed without vowels; the vowels are those the words have in its text, or in the hymns */
  syr: string;
  /** The Syriac name in Latin letters, for the books that have the name of a person, and Revelation */
  translit?: string;
  en: string;
  /** Malayalam names as in the edition of Fr. Andumalil, in today's spelling */
  ml: string;
}

/** Without vowels and points, as people search */
export const bareSyriac = (text: string) =>
  text.replace(/[\u0300-\u036f\u0730-\u074a]/g, "");

/** Title of the whole: Mosul Peshitta, New Testament */
export const peshittaTitle: Record<NameLang, string> = {
  syr: "ܦܫܝܼܛܬܵܐ ܕܡܵܘܨܸܠ - ܕܝܵܬܹܩܹܐ ܚܕܲܬܵܐ",
  en: "Mosul Peshitta - New Testament",
  ml: "മൊസൂൾ പ്ശീത്താ - പുതിയനിയമം",
};

export const peshittaBooks: PeshittaBook[] = [
  {
    slug: "matthew",
    chapters: 28,
    syr: "ܡܲܬܲܝ",
    translit: "Mathai",
    en: "Matthew",
    ml: "മത്തായി",
  },
  {
    slug: "mark",
    chapters: 16,
    syr: "ܡܲܪܩܘܿܣ",
    translit: "Marqos",
    en: "Mark",
    ml: "മർക്കോസ്",
  },
  {
    slug: "luke",
    chapters: 24,
    syr: "ܠܘܼܩܵܐ",
    translit: "Luqa",
    en: "Luke",
    ml: "ലൂക്കാ",
  },
  {
    slug: "john",
    chapters: 21,
    syr: "ܝܘܿܚܲܢܵܢ",
    translit: "Yohannan",
    en: "John",
    ml: "യോഹന്നാൻ",
  },
  {
    slug: "acts",
    chapters: 28,
    syr: "ܦܪܲܟ݁ܣܝܼܣ ܕܲܫܠܝܼܚܹ̈ܐ",
    en: "Acts of the Apostles",
    ml: "ശ്ലീഹന്മാരുടെ നടപടി",
  },
  {
    slug: "romans",
    chapters: 16,
    syr: "ܪ̈ܗ݇ܘܿܡܵܝܹܐ",
    en: "Romans",
    ml: "റോമാക്കാർക്ക്",
  },
  {
    slug: "1corinthians",
    chapters: 16,
    syr: "ܩܘܿܪ̈ܲܢܬܵܝܹܐ ܩܲܕ݂ܡܵܝܬܵܐ",
    en: "1 Corinthians",
    ml: "1 കോറന്തോസ്",
  },
  {
    slug: "2corinthians",
    chapters: 13,
    syr: "ܩܘܿܪ̈ܲܢܬܵܝܹܐ ܬܪܲܝܵܢܝܼܬ݂ܵܐ",
    en: "2 Corinthians",
    ml: "2 കോറന്തോസ്",
  },
  {
    slug: "galatians",
    chapters: 6,
    syr: "ܓܵܠܵܛܵܝܹ̈ܐ",
    en: "Galatians",
    ml: "ഗാലാത്തിയാ",
  },
  {
    slug: "ephesians",
    chapters: 6,
    syr: "ܐܲܦܸܣܵܝܹ̈ܐ",
    en: "Ephesians",
    ml: "അപ്പെസോസ്",
  },
  {
    slug: "philippians",
    chapters: 4,
    syr: "ܦܝܼܠܝܼܦܸܣܵܝܹ̈ܐ",
    en: "Philippians",
    ml: "പീലിപ്പോസ്",
  },
  {
    slug: "colossians",
    chapters: 4,
    syr: "ܩܘܿܠܸܣܵܝܹ̈ܐ",
    en: "Colossians",
    ml: "കൊലെസോസ്",
  },
  {
    slug: "1thessalonians",
    chapters: 5,
    syr: "ܬܸܣܵܠܘܿܢܝܼܩܵܝܹ̈ܐ ܩܲܕ݂ܡܵܝܬܵܐ",
    en: "1 Thessalonians",
    ml: "1 തെസാലോനിക്കേ",
  },
  {
    slug: "2thessalonians",
    chapters: 3,
    syr: "ܬܸܣܵܠܘܿܢܝܼܩܵܝܹ̈ܐ ܕܬܲܪܬܹ݁ܝܢ",
    en: "2 Thessalonians",
    ml: "2 തെസാലോനിക്കേ",
  },
  {
    slug: "1timothy",
    chapters: 6,
    syr: "ܛܝܼܡܵܬܹܐܘܿܣ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "1 Timateos",
    en: "1 Timothy",
    ml: "1 തിമാത്തേയോസ്",
  },
  {
    slug: "2timothy",
    chapters: 4,
    syr: "ܛܝܼܡܵܬܹܐܘܿܣ ܕܬܲܪܬܹ݁ܝܢ",
    translit: "2 Timateos",
    en: "2 Timothy",
    ml: "2 തിമാത്തേയോസ്",
  },
  {
    slug: "titus",
    chapters: 3,
    syr: "ܛܸܛܘܿܣ",
    translit: "Tetos",
    en: "Titus",
    ml: "തെത്തോസ്",
  },
  {
    slug: "philemon",
    chapters: 1,
    syr: "ܦܝܼܠܝܼܡܘܿܢ",
    translit: "Pilimon",
    en: "Philemon",
    ml: "പീലിമോൻ",
  },
  {
    slug: "hebrews",
    chapters: 13,
    syr: "ܥܸܒ݂ܪ̈ܵܝܹܐ",
    en: "Hebrews",
    ml: "എബ്രായക്കാർക്ക്",
  },
  {
    slug: "james",
    chapters: 5,
    syr: "ܝܲܥܩܘܿܒ݂",
    translit: "Yakov",
    en: "James",
    ml: "യാക്കോബ്",
  },
  {
    slug: "1peter",
    chapters: 5,
    syr: "ܦܲܛܪܘܿܣ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "1 Patros",
    en: "1 Peter",
    ml: "1 പത്രോസ്",
  },
  {
    slug: "2peter",
    chapters: 3,
    syr: "ܦܲܛܪܘܿܣ ܬܪܲܝܵܢܝܼܬ݂ܵܐ",
    translit: "2 Patros",
    en: "2 Peter",
    ml: "2 പത്രോസ്",
  },
  {
    slug: "1john",
    chapters: 5,
    syr: "ܝܘܿܚܲܢܵܢ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "1 Yohannan",
    en: "1 John",
    ml: "1 യോഹന്നാൻ",
  },
  {
    slug: "2john",
    chapters: 1,
    syr: "ܝܘܿܚܲܢܵܢ ܕܬܲܪܬܹ݁ܝܢ",
    translit: "2 Yohannan",
    en: "2 John",
    ml: "2 യോഹന്നാൻ",
  },
  {
    slug: "3john",
    chapters: 1,
    syr: "ܝܘܿܚܲܢܵܢ ܕܲܬ݂ܠܵܬ݂",
    translit: "3 Yohannan",
    en: "3 John",
    ml: "3 യോഹന്നാൻ",
  },
  {
    slug: "jude",
    chapters: 1,
    syr: "ܝܼܗܘܼܕ݂ܵܐ",
    translit: "Ihuda",
    en: "Jude",
    ml: "യൂദാ",
  },
  {
    slug: "revelation",
    chapters: 22,
    syr: "ܓܸܠܝܵܢܵܐ",
    translit: "Gelyana",
    en: "Revelation",
    ml: "വെളിപാട്",
  },
];

/** Name of a book, or of a chapter of it: ܡܪܩܘܣ ܐ, Markos 1 (Mark 1), മർക്കോസ് 1 */
export function peshittaName(
  book: PeshittaBook,
  lang: NameLang,
  chapter?: number,
): string {
  const n = chapter ? ` ${formatNumber(chapter, lang)}` : "";
  return lang === "en"
    ? book.translit
      ? `${book.translit}${n} (${book.en}${n})`
      : `${book.en}${n}`
    : `${book[lang]}${n}`;
}

export const getPeshittaBook = (slug: string) =>
  peshittaBooks.find((b) => b.slug === slug);

export const peshittaChapters = peshittaBooks.flatMap((b) =>
  Array.from({ length: b.chapters }, (_, i) => ({ book: b, chapter: i + 1 })),
);

export const chapterPath = (slug: string, chapter: number) =>
  `/peshitta/${slug}/${chapter}`;

/** A number as it goes with the names: ܝܒ in Syriac, 12 in English and Malayalam */
export const formatNumber = (n: number, lang: NameLang): string =>
  lang === "syr" ? numberToSyriac(n) : String(n);

/** [first verse, last verse, text]; a translation may join several verses in one paragraph */
export type VerseText = [number, number, string];

/** One row of the page: s Mosul Peshitta, a Mani Kathanar (Andumalil), m the same modernised (Gospels only), k Koonammakkal (Mark only), u Uppani, r the Malabar reading of the Syriac ("Malayalam\nLatin"; Matthew 1-10 so far) */
export interface VerseRow {
  s?: VerseText[];
  a?: VerseText[];
  m?: VerseText[];
  k?: VerseText[];
  u?: VerseText[];
  r?: VerseText[];
}

/** Books of the library whose text can be read here: their descriptions are followed by a sentence with a link */
export const peshittaOfBook: Record<
  string,
  { text: string; link: string; href: string } | undefined
> = Object.fromEntries([
  ...(
    [
      ["gospel-according-to-mathai", "matthew"],
      ["gospel-according-to-markos", "mark"],
      ["gospel-according-to-luka", "luke"],
      ["gospel-according-to-yohannan", "john"],
      ["the-gospel-of-mark-koonammakkal-thoma-kathanar", "mark"],
    ] as const
  ).map(([id, slug]) => [
    id,
    {
      text: "The whole Gospel can be read in",
      link: `${peshittaTitle.en}, ${peshittaName(getPeshittaBook(slug)!, "en")}`,
      href: chapterPath(slug, 1),
    },
  ]),
  [
    "peshitta-bible-malayalam-gospels",
    {
      text: "The whole New Testament of Mani Kathanar can be read beside the Syriac in",
      link: peshittaTitle.en,
      href: "/peshitta",
    },
  ],
]);
