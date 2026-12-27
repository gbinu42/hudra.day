/**
 * Shared shape for the three lists of printed East Syriac books:
 * Chaldean, Assyrian and Syro-Malabar. Each list goes press by press
 * (in the order of their first book), and by year within a press.
 */

export interface BookLink {
  label: string;
  href: string;
}

/** Where the details of a book are from, with a link if there is one */
export interface BookSource {
  label: string;
  href?: string;
}

export interface PrintedBook {
  /** Year on the title page, or a short form such as "1887–91" or "c. 1865" */
  year: string;
  title: string;
  /** Title in Syriac letters, unpointed */
  syriac?: string;
  /** The Syriac title in English letters, as it is pronounced. Left out when the title above already gives it */
  reading?: string;
  info?: string;
  /** Complete scans that open freely */
  scans?: BookLink[];
  /** A few pages only, or a library catalogue record */
  other?: BookLink[];
  /** For a book with neither a scan nor a catalogue record */
  source?: BookSource[];
}

export interface Press {
  id: string;
  name: string;
  place?: string;
  /** Range shown beside the name in the list of presses */
  years: string;
  about?: string[];
  books: PrintedBook[];
}

/** Bonn University Library, digital collections */
export const bonn = (id: number, label = "Bonn"): BookLink => ({
  label,
  href: `https://digitale-sammlungen.ulb.uni-bonn.de/content/titleinfo/${id}`,
});

export const archive = (id: string, label = "archive.org"): BookLink => ({
  label,
  href: `https://archive.org/details/${id}`,
});

/** Munich, Bavarian State Library, digital collections */
export const munich = (id: string, label = "Munich"): BookLink => ({
  label,
  href: `https://www.digitale-sammlungen.de/en/view/${id}`,
});

/** Christian Musicological Society of India: the page of the book, usually with sample pages */
export const cmsi = (path: string, label = "CMSI"): BookLink => ({
  label,
  href: `https://www.thecmsindia.org/resources/resources-for-researchers/${path}`,
});

export const google = (id: string, label = "Google Books"): BookLink => ({
  label,
  href: `https://books.google.com/books?id=${id}`,
});

/** Granthappura, the Kerala digital archive */
export const gpura = (item: string, label = "gpura.org"): BookLink => ({
  label,
  href: `https://gpura.org/items/${item}/`,
});

export const malankara = (slug: string): BookLink => ({
  label: "Malankara Library",
  href: `https://www.malankaralibrary.com/book/${slug}`,
});

export const harvard = (id: string): BookLink => ({
  label: "Harvard catalogue",
  href: `https://id.lib.harvard.edu/alma/${id}/catalog`,
});

export const princeton = (id: string): BookLink => ({
  label: "Princeton catalogue",
  href: `https://catalog.princeton.edu/catalog/${id}`,
});

/** HathiTrust: the catalogue page of the book, which leads to the scan */
export const hathi = (id: string, label = "HathiTrust"): BookLink => ({
  label,
  href: `https://catalog.hathitrust.org/Record/${id}`,
});

/** Catalogue records, for books without a scan */
export const openLibrary = (id: number, label = "Open Library"): BookLink => ({
  label,
  href: `https://openlibrary.org/works/OL${id}W`,
});

export const bnf = (id: string): BookLink => ({
  label: "French National Library",
  href: `https://catalogue.bnf.fr/ark:/12148/cb${id}`,
});

export const libris = (id: number): BookLink => ({
  label: "Libris, Sweden",
  href: `http://libris.kb.se/bib/${id}`,
});

/** Cardinal Tisserant Library, Dharmaram College, Bangalore */
export const dharmaram = (id: number, label = "Dharmaram"): BookLink => ({
  label,
  href: `https://dharmaramlibrary.in/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
});

/** Central Library, Dharmaram Vidya Kshetram, Bangalore */
export const dvk = (id: number, label = "DVK"): BookLink => ({
  label,
  href: `http://195.201.234.174:8001/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
});

/** Santhom Library, Vadavathoor. The catalogue has no address for each book, only shelf marks */
export const vadavathoor = (shelfMark: string): BookLink => ({
  label: `Vadavathoor, ${shelfMark}`,
  href: "https://lib.pvpkottayam.in/book.php",
});

/**
 * Libraries of the pontifical universities in Rome. Their catalogues can be
 * searched together at parsifal.urbe.it
 */
export const pio = (id: string, label = "Oriental Institute"): BookLink => ({
  label,
  href: `https://pontifical.primo.exlibrisgroup.com/permalink/39PIB_INST/1vo33m2/alma${id}`,
});

export const urbaniana = (id: number, label = "Urbaniana"): BookLink => ({
  label,
  href: `https://opac.urbaniana.va/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
});

export const teresianum = (id: number, label = "Teresianum"): BookLink => ({
  label,
  href: `https://biblioteca.teresianum.net/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
});

/** The Vatican Library has a catalogue of its own */
export const vatican = (id: number, label = "Vatican Library"): BookLink => ({
  label,
  href: `https://opac.vatlib.it/stp/detail/${id}`,
});

/** The common catalogue of the libraries of Italy */
export const sbn = (
  id: string,
  label = "Italian union catalogue",
): BookLink => ({
  label,
  href: `https://opac.sbn.it/bid/${id}`,
});

/** The gazette printed lists of the books that came out. The day is written as in "1906JAN16" */
export const travancoreGazette = (
  day: string,
  page: number,
  date: string,
): BookSource => ({
  label: `Travancore Gazette, ${date}`,
  href: `https://archive.org/details/gazette.kerala.archive.${day.slice(0, 4)}.${day}/page/n${page}`,
});

/** The monthly magazine of the press at Mannanam, with notices of its new books */
export const karmelaKusumam = (item: string, date: string): BookSource => ({
  label: `Karmela Kusumam, ${date}`,
  href: `https://gpura.org/items/${item}/`,
});

/** Books, lists and catalogues that are the only source for some of the entries */
export const sources = {
  coakley: {
    label: "J. F. Coakley",
    href: "https://www.academia.edu/26284620",
  },
  malick: {
    label: "David G. Malick",
    href: "https://www.academia.edu/1575824/The_American_Mission_Press_A_Preliminary_Bibliography",
  },
  coakleyTaylor: { label: "J. F. Coakley and D. G. K. Taylor" },
  chicago: {
    label: "Ashurbanipal Library, Chicago",
    href: "https://16209.rmwebopac.com/",
  },
  marAprem: { label: "Mar Aprem, Mar Thoma Darmo (1974)" },
  kanichikattil: {
    label: "Fr. Francis Kanichikattil",
    href: "https://chavaralibrary.in/UploadedFiles/Books/Book_PDF_KURIAKOSE%20ELIAS%20CHAVARA%20-%20The%20Wise%20Liturgical%20Reformer12_25_2019_10_54_14_PM.pdf",
  },
  pallath: {
    label: "Fr. Paul Pallath",
    href: "https://archive.org/details/TheLiturgicalHeritage",
  },
  thelly: {
    label: "Fr. Emmanuel Thelly, Introduction to Syriac Studies",
    href: "https://archive.org/details/introductiontosy0000emma",
  },
  museum: {
    label: "St. Thomas Christian Museum",
    href: "http://stthomasmuseum.com/home/page/25",
  },
  simtho: {
    label: "Simtho, Beth Mardutho",
    href: "https://bethmardutho.org/simtho/",
  },
  mando: {
    label: "Nuri Isho Mando",
    href: "https://www.ishtartv.com/viewarticle,42052.html",
  },
  maniyattu: {
    label: "Fr. Pauly Maniyattu, Funeral Rites",
    href: "https://zenodo.org/records/4284898",
  },
  palackal: {
    label: "Fr. Joseph J. Palackal, Syriac Chant Traditions",
    href: "https://www.academia.edu/74071060/The_Syriac_Chant_Traditions_in_South_India",
  },
  coakleyLazarist: {
    label: "J. F. Coakley",
    href: "https://archive.org/details/ocp-62-1996-fasc.-i/OCP-79.1%20%282013%29/",
  },
  marApremPress: {
    label: "Mar Aprem, Mar Narsai Press (1996)",
    href: "https://www.manchesterhive.com/view/journals/bjrl/78/3/article-p171.xml",
  },
  /** Mar Aprem's list of the books in the metropolitan's palace, Trichur: titles, years and pages only */
  marApremTrichur: {
    label: "Mar Aprem, Syriac books at Trichur (2008)",
    href: "https://www.degruyterbrill.com/document/doi/10.31826/9781463233129-015/html",
  },
  marApremThesis: {
    label: "Mar Aprem, The History of the Assyrian Church of the East (2000)",
  },
  kalappuraList: {
    label: "List of Fr. Kalappura’s books",
    href: "https://en.everybodywiki.com/Malpan_Andrew_Kapalura",
  },
  moolan: {
    label: "Fr. Jacob Moolan, The Period of Annunciation-Nativity (1985)",
    href: "https://archive.org/details/periodofannuncia0000paur",
  },
  oussani: {
    label: "Gabriel Oussani (1901)",
    href: "https://archive.org/details/journalamerican10socigoog",
  },
  tisserant: {
    label: "Cardinal Tisserant (1957)",
    href: "https://archive.org/details/in.ernet.dli.2015.35456",
  },
  carmelite: {
    label: "Carmelite bibliography (1957)",
    href: "https://archive.org/details/abct_1957_2_supplement",
  },
  mangalapuzha: {
    label: "Mangalapuzha seminary, Alwaye",
    href: "https://www.mangalapuzha.org/library.php",
  },
  jammo: {
    label: "Sarhad Jammo, La structure de la messe chaldéenne",
    href: "https://archive.org/details/lastructuredelam0000unse",
  },
  worterbuch: {
    label: "Kleines Wörterbuch des Christlichen Orients (1975)",
    href: "https://archive.org/details/kleinesworterbuc0000unse",
  },
  gazette: {
    label: "Kerala Gazette (1956)",
    href: "https://archive.org/details/gazette.kerala.archive.1956.1956JUN19EO",
  },
  podipara: {
    label: "Fr. Placid Podipara, Nammude Reeth (1943)",
    href: "https://gpura.org/items/1997-nammude-reeth-placid-podipara/",
  },
  korolevskij: {
    label: "Cyril Korolevskij, report of about 1933, in Fr. Pallath (2012)",
    href: "https://archive.org/details/RomanPontificalIntoSyriac",
  },
  vellian: {
    label: "Fr. Jacob Vellian (1967)",
    href: "https://gpura.org/items/1967-syro-malabar-aradhanakramam-dr-velliyan/",
  },
  carmelite1956: {
    label: "Carmelite bibliography (1956)",
    href: "https://archive.org/details/abct_1956_1",
  },
  nuc: {
    label: "National Union Catalog",
    href: "https://archive.org/details/nationalunioncat0012unse_i6h6",
  },
  madras: {
    label: "University of Madras, calendar for 1937–38",
    href: "https://archive.org/details/in.ernet.dli.2015.97496",
  },
  travancore: {
    label: "University of Travancore, calendar for 1942–43",
    href: "https://archive.org/details/in.ernet.dli.2015.97825",
  },
  harp13: {
    label: "Fr. Zacharias Thekkekandom, The Harp 13 (2000)",
    href: "https://www.degruyterbrill.com/document/doi/10.31826/9781463233013-003/html",
  },
  /** Has a list of 37 books of Fr. Kalappura, most of them in the provincial archives at Mannanam */
  harp14: {
    label: "Fr. Zacharias Thekkekandom, The Harp 14 (2001)",
    href: "https://www.degruyterbrill.com/document/doi/10.31826/9781463233020-004/html",
  },
  appassery: {
    label: "Fr. George Appassery, study of the Rāzā",
    href: "http://suriyanisabha.blogspot.com/2010/07/holy-raza-study.html",
  },
  jubilee1920: {
    label: "Jubilee book of Fr. Kalappura (1920)",
    href: "https://gpura.org/items/1920-kalappurakkal-anthrayos-malpan-silver-jubilee/",
  },
  outline1922: {
    label: "A Short Outline (1922)",
    href: "https://gpura.org/items/1922-a-short-outline/",
  },
  carmelite1932: {
    label: "The Carmelite Congregation of Malabar (1932)",
    href: "https://gpura.org/items/1932-the-carmelite-congregation-of-malabar/",
  },
  ernakulam1936: {
    label: "Book on the diocese of Ernakulam (1936)",
    href: "https://gpura.org/items/1936-ekm-methrapoleethaayum-athiroopathayum/",
  },
  printedCopy: { label: "a printed copy" },
} satisfies Record<string, BookSource>;
