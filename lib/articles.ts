export interface Article {
  slug: string;
  title: string;
  titleSyriac?: string;
  /** Rendered after {title} and {titleSyriac}, e.g. a geographic or tradition qualifier */
  titleSuffix?: string;
  subtitle?: string;
  date: string;
  author?: string;
  description: string;
  keywords: string[];
  image?: string;
  imageAlt?: string;
}

export const articles: Article[] = [
  {
    slug: "mosul-peshitta-digital-edition",
    title: "The Mosul Peshitta: How the Digital Edition Was Made",
    subtitle:
      "Transcribing the Old and New Testaments, their Malayalam translations, and bringing them online",
    date: "2026-12-10",
    author: "Binu George",
    description:
      "How the complete Mosul Peshitta (1887-1891), Old and New Testaments, and four Malayalam translations from the Syriac were transcribed from old scans and published online at hudra.day/peshitta.",
    keywords: [
      "Mosul Peshitta",
      "Mosul Bible",
      "Peshitta",
      "Syriac Old Testament",
      "Syriac New Testament",
      "East Syriac",
      "Dominican Press Mosul",
      "Mani Kathanar",
      "Emmanuel Andumalil",
      "Fr. Mathew Uppani",
      "Koonammakkal",
      "Syriac digital edition",
      "Syriac transcription",
      "Malayalam Peshitta",
    ],
    image: "/images/peshitta.png",
    imageAlt: "Peshitta in the East Syriac Mosul font",
  },
  {
    slug: "east-syriac-mosul",
    title: "East Syriac Mosul: A Font Based on the Mosul Peshitta",
    subtitle: "How the font was made, with a free download",
    date: "2026-12-04",
    author: "Binu George",
    description:
      "A free East Syriac font based on the type that the Dominican Fathers of Mosul used for their edition of the Syriac Bible (1887-1891). The article explains how it was made, and you can try it and download it there.",
    keywords: [
      "East Syriac Mosul",
      "East Syriac font",
      "Syriac font",
      "Madnhaya",
      "Mosul Peshitta",
      "Mosul Bible",
      "Dominican Press Mosul",
      "Abraham Shekwana",
      "Alqosh",
      "Syriac typography",
      "Syriac calligraphy",
      "Peshitta",
      "Chaldean",
    ],
    image: "/images/mosul/word.jpg",
    imageAlt:
      "The Syriac word meltha (Word) in the Mosul print of 1891 and in the font East Syriac Mosul",
  },
  {
    slug: "ephrem-bede-recordings",
    title: "List of Hymns in the Recordings by Archbishop Mar Ephrem Bede",
    subtitle:
      "المطران أفرام بدي - Chaldean liturgical melodies on five cassette recordings (Cairo, 1977)",
    date: "2026-07-22",
    author: "Binu George",
    description:
      "Catalogue of Chaldean liturgical hymns from Archbishop Mar Ephrem Bede (المطران أفرام بدي) cassette recordings (Cairo, 1977), with Syriac titles, qale, and links.",
    keywords: [
      "Ephrem Bede",
      "Archbishop Ephrem Bede",
      "Archbishop Mar Ephrem Bede",
      "Mar Ephrem Bede",
      "Afram Beddi",
      "Aphrem Bedi",
      "أفرام بدي",
      "المطران أفرام بدي",
      "Chaldean",
      "Chaldean liturgy",
      "Chaldean Catholic",
      "East Syriac",
      "Syriac hymns",
      "liturgical chant",
      "cassette recordings",
      "Alqosh",
      "Cairo",
      "German Institute of Tabor",
      "Institut Tabor",
      "Church of the East",
      "Hudra",
      "Qaltha",
      "Madrasha",
      "Yalda",
    ],
    image: "/images/Bede.png",
    imageAlt: "Archbishop Mar Ephrem Bede (المطران أفرام بدي)",
  },
  {
    slug: "qambel-maran-cd",
    title: "Qambel Maran CD",
    titleSyriac: "ܩܲܒܸܠ ܡܵܪܲܢ",
    subtitle: "Hymn texts from the Qambel Maran CD by Rev. Dr. Joseph Palackal",
    date: "2026-06-08",
    author: "Binu George",
    description:
      "Syriac hymn texts of 29 East Syriac liturgical chants from the Qambel Maran CD, with sources.",
    keywords: [
      "qambel maran",
      "East Syriac",
      "Syro-Malabar",
      "liturgical chant",
      "hymn texts",
      "Malabar",
      "CD",
      "Church of the East",
    ],
    image: "/images/qambel-maran-cd.jpg",
    imageAlt: "Qambel Maran CD cover",
  },
  {
    slug: "resh-qale",
    title: "Resh Qale",
    titleSyriac: "ܪܹܫ ܩܵܠܹ̈ܐ",
    titleSuffix: "in the Malabar East Syriac Tradition",
    subtitle: "Head melodies in the Malabar East Syriac tradition",
    date: "2026-05-17",
    author: "Binu George",
    description:
      "An introduction to the Resh Qale - the canonical head melodies of the East Syriac liturgical tradition - as preserved and practised in the Syro-Malabar Church.",
    keywords: [
      "resh qale",
      "head melodies",
      "East Syriac",
      "Syro-Malabar",
      "liturgical chant",
      "Malabar",
      "qale",
      "Church of the East",
    ],
  },
  {
    slug: "qale-donyatha-dsahde",
    title: "Qale d'onyatha d'sahde",
    titleSyriac: "ܩܵܠܹ̈ܐ ܕܥܘܿܢ̈ܝܵܬ݂ܵܐ ܕܣܵܗܕܹ̈ܐ",
    subtitle:
      "The tunes of the Martyrs' Antiphons in the Malabar, Assyrian, and Chaldean Traditions of the Church of the East",
    date: "2026-05-06",
    author: "Binu George",
    description:
      "A comparative study of the Qale d'Onyatha d'Sahde - the tunes of the responsorial chants for martyrs - as preserved and practised across the Syro-Malabar Church, Assyrian Church of the East, and Chaldean Catholic Church.",
    keywords: [
      "qale",
      "onyatha",
      "sahde",
      "martyrs",
      "Syro-Malabar",
      "Assyrian Church of the East",
      "Chaldean",
      "East Syriac",
      "liturgical chant",
      "hudra",
    ],
  },
];

export function getArticlesForIndex(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticleFullTitle(article: Article): string {
  const base = article.title;
  return article.titleSuffix ? `${base} (${article.titleSuffix})` : base;
}
