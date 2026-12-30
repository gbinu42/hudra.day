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
  href: `https://hollis.harvard.edu/discovery/fulldisplay?vid=01HVD_INST:HVD2&docid=alma${id}`,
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

/** Virtual Hill Museum & Manuscript Library, Reading Room: books photographed in the libraries of Kerala */
export const vhmml = (id: number, label = "vHMML"): BookLink => ({
  label,
  href: `https://w3id.org/vhmml/readingRoom/view/${id}`,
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

/** Gallica, the scans of the French National Library */
export const gallica = (id: string, label = "Gallica"): BookLink => ({
  label,
  href: `https://gallica.bnf.fr/ark:/12148/${id}`,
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

/** WorldCat, the common catalogue of libraries all over the world */
export const worldcat = (id: number, label = "WorldCat"): BookLink => ({
  label,
  href: `https://search.worldcat.org/title/${id}`,
});

/** Library of Congress, by its control number */
export const loc = (lccn: number, label = "Library of Congress"): BookLink => ({
  label,
  href: `https://lccn.loc.gov/${lccn}`,
});

/** Beth Mardutho Research Library, New Jersey */
export const bethMardutho = (
  id: number,
  label = "Beth Mardutho",
): BookLink => ({
  label,
  href: `https://www.librarycat.org/lib/Beth_Mardutho/item/${id}`,
});

/** British Library: the page of the book in the catalogue */
export const britishLibrary = (
  id: string,
  label = "British Library catalogue",
): BookLink => ({
  label,
  href: `https://catalogue.bl.uk/nde/fulldisplay?vid=44BL_MAIN:BLL01_NDE&docid=alma${id}`,
});

/** Library of the École Biblique, Jerusalem */
export const ecoleBiblique = (
  id: number,
  label = "École Biblique, Jerusalem",
): BookLink => ({
  label,
  href: `https://biblio.ebaf.edu/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
});

/** Library of the Kerala Sahitya Akademi, Trichur */
export const akademi = (
  id: number,
  label = "Kerala Sahitya Akademi",
): BookLink => ({
  label,
  href: `http://117.241.77.219/cgi-bin/koha/opac-detail.pl?biblionumber=${id}`,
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
  pontifical: {
    label:
      "Fr. Paul Pallath and Joseph Kollara, Roman Pontifical into Syriac (2012)",
    href: "https://archive.org/details/RomanPontificalIntoSyriac",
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
  madras1953: {
    label: "University of Madras, calendar of 1953",
    href: "https://books.google.com/books?id=Dm4bAQAAIAAJ",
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
  /** The history of the congregation, with the story of the presses at Mannanam and Koonammavu */
  bernardThoma: {
    label: "Fr. Bernard Thoma, history of the Carmelites (1908)",
    href: "https://gpura.org/items/1908-kanimusa-charithra-samkshepam/",
  },
  chavaraLetters: {
    label: "Letters of St. Chavara",
    href: "https://chavaralibrary.in/Public/Writings.aspx",
  },
  /** Compares the fifteen printings of the burial books, with their pages */
  funeralThesis: {
    label: "Mathew Joseph, Funeral Rites of St Thomas Christians",
    href: "http://hdl.handle.net/10603/448963",
  },
  harp24: {
    label: "Fr. Thomas Mannooramparampil, The Harp 24 (2009)",
    href: "https://www.degruyterbrill.com/document/doi/10.31826/9781463233136-022/html",
  },
  moss: {
    label: "Cyril Moss, catalogue of the British Library",
    href: "https://www.degruyterbrill.com/document/doi/10.31826/9781463212780/html",
  },
  voste: {
    label: "J.-M. Vosté, catalogue of the library at Alqosh",
    href: "https://archive.org/details/CatalogueDeLaBibliothqueSyro-chaldenneDuCouventDeNotre-dameDes",
  },
  seminaryLibraries: {
    label: "Sr. Merciamma Mathew, study of the seminary libraries",
    href: "http://hdl.handle.net/10603/54170",
  },
  leoBaeck: {
    label: "Leo Baeck College, London",
    href: "https://discover.libraryhub.jisc.ac.uk/search?q=collection%20of%20syriac%20gems%20mannanam",
  },
  /** Names the text books for Syriac, with the years of their editions */
  cmsSyllabus: {
    label: "CMS College, Kottayam, Syriac syllabus (2024)",
    href: "https://cmscollege.ac.in/wp-content/uploads/2024/11/Syriac-FYUGP-Syllabus-2024.pdf-1.pdf",
  },
  mannanamList: {
    label: "List of the books of the Mannanam press to 1899 (1971)",
    href: "https://gpura.org/items/1971-chavara-charama-shathabdhi/",
  },
  /** The letters of Bishop Leo Meurin, the papal visitor of 1876–77, in Malayalam */
  payngot: {
    label: "Letters of 1876–78, in Fr. Charles Payngot’s book (1996)",
    href: "https://gpura.org/items/1996-kerala-sabha/",
  },
  pathikulangara: {
    label: "Fr. Varghese Pathikulangara, Chaldeo-Indian Liturgy (1982)",
    href: "https://books.google.com/books?id=23s6AAAAMAAJ",
  },
  pathikulangaraResurrection: {
    label:
      "Fr. Varghese Pathikulangara, Resurrection, Life, and Renewal (1982)",
    href: "https://books.google.com/books?id=f_U6AAAAMAAJ",
  },
  /** Ambrosius a S. Teresia, Bio-bibliographia missionaria Ordinis Carmelitarum Discalceatorum */
  ambrosius: {
    label: "Carmelite bibliography (1941)",
    href: "https://books.google.com/books?id=2UlpAAAAIAAJ",
  },
  /** With a list of Syriac dictionaries */
  murad: {
    label: "Mikhail Murad’s Arabic–Syriac dictionary (1994)",
    href: "https://books.google.com/books?id=7xhjAAAAMAAJ",
  },
  spirgatis: {
    label: "M. Spirgatis, bookseller’s catalogue (1897)",
    href: "https://books.google.com/books?id=oKgiMlSp8uIC",
  },
  haupt: {
    label: "Rudolf Haupt, bookseller’s catalogue (1905)",
    href: "https://books.google.com/books?id=N4QDAAAAYAAJ",
  },
  pareparambil: {
    label: "Memoirs of Mar Louis Pareparambil (1920)",
    href: "https://gpura.org/items/1920-catholic-syrian-christians-of-malabar-bishop-aloysius-pareparampil/",
  },
  mecherry: {
    label: "Fr. Antony Mecherry SJ, on the two treatises (AHSI, 2022)",
    href: "https://arsi.jesuits.global/wp-content/uploads/2022/11/5_AHSI-2022-I-Mecherry.pdf",
  },
  /** Lists of the new books on Syriac subjects in the journal Hugoye */
  brock2000: {
    label: "S. P. Brock, Recent Books on Syriac Topics (2000)",
    href: "https://hugoye.bethmardutho.org/pdf/vol3/HV3N1PRBrock.pdf",
  },
  brock2004: {
    label: "S. P. Brock, Recent Books on Syriac Topics (2004)",
    href: "https://hugoye.bethmardutho.org/article/hv7n1prbrock.html",
  },
  /** The list of his own books, with prices, that he sent on 30 December 2026 */
  muriyadan: { label: "Wilson Muriyadan’s list (2026)" },
  printedCopy: { label: "a printed copy" },
} satisfies Record<string, BookSource>;
