/** The texts of the reader, by the letter they have in data/peshitta. One letter each: the reports of mistakes are stored with it */
export const TEXTS = {
  s: { title: "Mosul Peshitta", detail: "1887-1891", lang: "syc" },
  r: {
    title: "Malabar reading",
    detail: "The Syriac as it is read in the Malabar tradition",
    lang: "ml",
  },
  a: {
    title: "Mani Kathanar (1940)",
    detail: "New Testament, as printed at Mannanam",
    lang: "ml",
  },
  m: {
    title: "Mani Kathanar, modern",
    detail: "The Gospels, in today's Malayalam",
    lang: "ml",
  },
  k: {
    title: "Koonammakkal (2017)",
    detail: "Gospel of Mark",
    lang: "ml",
  },
  f: {
    title: "Fr. Charles (1940)",
    detail: "Psalms, as printed at Mannanam",
    lang: "ml",
  },
  t: {
    title: "Mannanam translators (1942-1950)",
    detail: "Joshua, Obadiah, Jonah, Nahum, Habakkuk, Malachi",
    lang: "ml",
  },
  v: {
    title: "Mani Kathanar, in verse (1921)",
    detail: "About 200 proverbs, each as a short poem",
    lang: "ml",
  },
  u: { title: "Fr. Uppani (1997)", detail: "The whole Bible", lang: "ml" },
  l: {
    title: "Lamsa (1957)",
    detail: "George M. Lamsa, the whole Bible",
    lang: "en",
  },
  d: {
    title: "Murdock (1851)",
    detail: "James Murdock, New Testament",
    lang: "en",
  },
  e: {
    title: "Etheridge (1846-1849)",
    detail: "J. W. Etheridge, New Testament, with the names as in Syriac",
    lang: "en",
  },
  n: {
    title: "Norton (1889-1890)",
    detail: "William Norton, letters of Paul, James, 1 Peter, 1 John",
    lang: "en",
  },
  o: { title: "Oliver (1861)", detail: "Andrew Oliver, Psalms", lang: "en" },
  c: {
    title: "Charles (1918)",
    detail: "R. H. Charles, Letter of Baruch",
    lang: "en",
  },
  y: {
    title: "Younan (2000)",
    detail: "Paul Younan, word for word, Gospels and Acts 1-16",
    lang: "en",
  },
} as const;

export type Column = keyof typeof TEXTS;

/** In the order in which they stand below a verse */
export const MALAYALAM_TEXTS = ["a", "m", "k", "f", "t", "v", "u"] as const;
export const ENGLISH_TEXTS = ["l", "d", "e", "n", "o", "c", "y"] as const;

/** A translation the reader can show or hide */
export type Translation =
  (typeof MALAYALAM_TEXTS)[number] | (typeof ENGLISH_TEXTS)[number];

/** All the texts of the data, in the order of the page */
export const COLUMNS: readonly Column[] = [
  "s",
  "r",
  ...MALAYALAM_TEXTS,
  ...ENGLISH_TEXTS,
];
