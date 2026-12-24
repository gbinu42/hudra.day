import type { Metadata } from "next";
import {
  bareSyriac,
  chapterPath,
  peshittaName,
  peshittaTitle,
  type PeshittaBook,
} from "@/lib/peshitta";

const SITE = "https://hudra.day";
const BIBLE = `${SITE}/peshitta#book`;

/** The preview on social media, 1200 x 630: the name in Syriac and in English. Drawn by scripts/peshitta-previews.mjs */
const preview = (file: string, alt: string) => ({
  url: `${SITE}/images/${file}.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt,
});
export const biblePreview = preview("peshitta", "ܦܫܝܼܛܬܵܐ - Peshitta");
export const bookPreview = (book: PeshittaBook) =>
  preview(`peshitta/${book.slug}`, `${book.syr} - ${peshittaName(book, "en")}`);

/** All that search engines and social media read. Open Graph and Twitter have to be given whole, or the tags of the general site are used. */
export function peshittaMetadata({
  title,
  description,
  path,
  keywords,
  image,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  image: ReturnType<typeof preview>;
}): Metadata {
  const url = SITE + path;
  return {
    title,
    description,
    keywords: [
      ...keywords,
      "Peshitta",
      "Mosul Peshitta",
      "ܦܫܝܛܬܐ ܕܡܘܨܠ",
      "ܨܘܪܬ ܟܬܒ",
      "Syriac Old Testament",
      "Syriac New Testament",
      "East Syriac Bible",
      "Syriac Bible",
      "Aramaic Bible",
      "Aramaic New Testament",
      "Malayalam Peshitta",
      "Peshitta in English",
      "Lamsa",
      "Murdock",
      "Etheridge",
      "Younan",
      "Mani Kathanar",
      "Uppani",
      "ܦܫܝܛܬܐ",
      "പ്ശീത്താ",
    ],
    category: "Religion",
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Hudra",
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: { url: image.url, alt: image.alt },
    },
    alternates: { canonical: url },
    // the general site sets these as well
    other: {
      "whatsapp:title": title,
      "whatsapp:description": description,
      "whatsapp:image": image.url,
    },
  };
}

const breadcrumbs = (items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE + path,
  })),
});

const graph = (...items: object[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": items });

/** Structured data of the list of books */
export const bibleJsonLd = (description: string) =>
  graph(
    {
      "@type": "Book",
      "@id": BIBLE,
      name: peshittaTitle.en,
      alternateName: [bareSyriac(peshittaTitle.syr), peshittaTitle.ml],
      description,
      url: `${SITE}/peshitta`,
      image: biblePreview.url,
      inLanguage: ["syc", "ml", "en"],
      genre: "Bible",
      bookFormat: "https://schema.org/EBook",
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: "Hendo Academy",
        url: "https://www.hendoacademy.org",
      },
      isBasedOn: [
        ["Peshitta, volume 1: Old Testament, Genesis to Esther", "1887"],
        ["Peshitta, volume 2: Old Testament, Job to Maccabees", "1888"],
        ["Peshitta, volume 3: New Testament", "1891"],
      ].map(([name, datePublished]) => ({
        "@type": "Book",
        name,
        inLanguage: "syc",
        datePublished,
        publisher: {
          "@type": "Organization",
          name: "Press of the Dominican Fathers, Mosul",
        },
      })),
    },
    breadcrumbs([
      ["Hudra", "/"],
      [peshittaTitle.en, "/peshitta"],
    ]),
  );

/** Structured data of a chapter */
export const chapterJsonLd = (
  book: PeshittaBook,
  chapter: number,
  english: boolean,
) => {
  const path = chapterPath(book.slug, chapter);
  const name = peshittaName(book, "en", chapter);
  return graph(
    {
      "@type": "Chapter",
      name,
      alternateName: [
        bareSyriac(peshittaName(book, "syr", chapter)),
        peshittaName(book, "ml", chapter),
      ],
      url: SITE + path,
      image: bookPreview(book).url,
      inLanguage: english ? ["syc", "ml", "en"] : ["syc", "ml"],
      isAccessibleForFree: true,
      isPartOf: {
        "@type": "Book",
        "@id": BIBLE,
        name: peshittaTitle.en,
        url: `${SITE}/peshitta`,
      },
    },
    breadcrumbs([
      ["Hudra", "/"],
      [peshittaTitle.en, "/peshitta"],
      [name, path],
    ]),
  );
};
