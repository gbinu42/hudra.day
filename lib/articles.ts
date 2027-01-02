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
    slug: "bar-maryam-a-sogitha-of-divine-economy",
    title: "Bar Maryam - A Sogitha of Divine Economy",
    titleSyriac: "ܒܲܪ ܡܲܪܝܲܡ: ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ",
    subtitle: "From the time of the Mongol khans to the churches of Malabar",
    date: "2027-01-02",
    author: "Binu George",
    description:
      "The history of the Syriac hymn Bar Maryam, from a poem in Syriac and Turkic of the Mongol period, through the prints of Urmia and Paris, to the text sung in Malabar, which is the most complete of all, with the full texts and a list of the known manuscripts.",
    keywords: [
      "Bar Maryam",
      "Bar Mariam",
      "Barumariyam",
      "Son of Mary",
      "Sogitha",
      "Soghitha",
      "Divine Economy",
      "Khamis bar Qardahe",
      "East Syriac",
      "Yalda",
      "Denha",
      "Paul Bedjan",
      "Puratanappattukal",
      "Knanaya",
      "Syriac manuscripts",
      "Malabar",
      "Kerala",
    ],
    image: "/images/bar-maryam/bedjan-1886-p459.jpg",
    imageAlt:
      "The sōgīṯā of Yaldā with the refrain Bar Maryam in Bedjan's Manuel de piété, 1886",
  },
  {
    slug: "syro-malabar-syriac-printed-books",
    title: "Syro-Malabar Syriac Printed Books",
    subtitle: "A list by press and year, with links to scans",
    date: "2026-12-25",
    author: "Binu George",
    description:
      "A list of the Syriac books printed for the Syro-Malabar Church in Rome, Mannanam, Koonammavu, Verapoly, Puthenpally and Alwaye from 1774 onwards, with links to free scans.",
    keywords: [
      "Syro-Malabar",
      "Syriac books",
      "East Syriac",
      "Mannanam",
      "St. Joseph's Press",
      "Puthenpally",
      "Mangalapuzha",
      "Alwaye",
      "Koonammavu",
      "Verapoly",
      "Mutholy",
      "Kalappura",
      "St. Kuriakose Elias Chavara",
      "Taksa",
      "Kerala",
    ],
    image: "/images/printed-books/syro-malabar.jpg",
    imageAlt:
      "Title pages of three Syro-Malabar books: Mannanam 1882, Puthenpally 1906 and Mannanam 1961",
  },
  {
    slug: "assyrian-syriac-printed-books",
    title: "Assyrian Syriac Printed Books",
    subtitle: "A list by press and year, with links to scans",
    date: "2026-12-25",
    author: "Binu George",
    description:
      "A list of the Syriac books printed by and for the Assyrian Church of the East in Urmia, Mosul, Trichur, Baghdad, Tehran, Duhok and the United States from 1829 onwards, with links to free scans.",
    keywords: [
      "Assyrian Church of the East",
      "Syriac books",
      "East Syriac",
      "Urmia",
      "Mar Narsai Press",
      "Trichur",
      "Joseph de Kelaita",
      "Mar Thoma Darmo",
      "Turgame",
      "Hudra",
      "Taksa",
    ],
    image: "/images/printed-books/assyrian.jpg",
    imageAlt:
      "Title pages of three Assyrian books: Urmia 1890, Mosul 1926 and Baghdad 1968",
  },
  {
    slug: "chaldean-syriac-printed-books",
    title: "Chaldean Syriac Printed Books",
    subtitle: "A list by press and year, with links to scans",
    date: "2026-12-25",
    author: "Binu George",
    description:
      "A list of the Syriac books printed for the Chaldean Church in Rome, Mosul, Urmia, Paris, Leipzig, Chicago, Baghdad and Tbilisi from the seventeenth century onwards, with links to free scans.",
    keywords: [
      "Chaldean Church",
      "Chaldean books",
      "Syriac books",
      "East Syriac",
      "Dominican Press Mosul",
      "Urmia",
      "Paul Bedjan",
      "Thomas Audo",
      "Breviarium Chaldaicum",
      "Chaldean missal",
      "Mosul",
      "Samuel David",
    ],
    image: "/images/printed-books/chaldean.jpg",
    imageAlt:
      "Title pages of three Chaldean books: Rome 1865, Mosul 1866 and Mosul 1907",
  },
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
    slug: "list-of-qale-mannanam-festal-breviary-1886",
    title:
      "The List of Qale in the Appendix to the Mannanam Festal Breviary of 1886",
    subtitle: "Hymns for feasts and commemorations",
    date: "2026-12-30",
    author: "Binu George",
    description:
      "The appendix of qale in the Mannanam festal breviary of 1886: a snapshot of the named tunes of the monastic Malabar tradition. The ferial breviary has no corresponding list.",
    keywords: [
      "breviary for the feasts",
      "festal breviary",
      "Mannanam",
      "1886",
      "resh qale",
      "head melodies",
      "East Syriac",
      "Syro-Malabar",
      "monastic tradition",
      "Malabar",
      "onyatha",
    ],
    image: "/images/mannanam-festal-breviary-appendix.jpg",
    imageAlt:
      "First page of the appendix to the Mannanam festal breviary, listing the qale",
  },
  {
    slug: "resh-qale-of-varying-structure",
    title: "Resh Qale of Varying Structure",
    subtitle: "Head melodies with more than one type of text",
    date: "2026-12-30",
    author: "Binu George",
    description:
      "Resh qale of the East Syriac liturgical tradition whose texts do not all have the same structure, as seen in performance and in printed texts.",
    keywords: [
      "resh qale",
      "head melodies",
      "East Syriac",
      "liturgical chant",
      "qale",
      "Church of the East",
    ],
    image: "/images/assyrian-gospel.jpg",
    imageAlt: "East Syriac gospel manuscript from Urmia, late 18th century",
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
    image: "/images/thoma-kathanar.png",
    imageAlt: "Very Rev. Malpan Koonammakkal Thoma Kathanar",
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
    image: "/images/syriac-lectionary-cross.jpg",
    imageAlt: "Illuminated cross in an East Syriac lectionary",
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
