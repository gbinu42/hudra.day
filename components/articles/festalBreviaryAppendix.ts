export interface AppendixName {
  text: string;
  /** The words of the print, vocalised as in the hymn titles and the psalms. */
  syriac: string;
  malayalam: string;
  href?: string;
}

/** Where the hymn stands, and the page number the appendix gives for it. */
export interface AppendixPage {
  /** The page number as printed, in Syriac letters. Omitted where the appendix gives none. */
  letters?: string;
  /** Omitted where the number is a misprint, or where there is none. */
  number?: number;
  /** The book the number belongs to: the breviary for the feasts itself, or the ferial breviary. */
  book: "feasts" | "ferial";
  /** The page of the hymn in the Bonn copy of that book, by the number printed on it. The ferial breviary at Bonn is the
   *  printing of 1886, the appendix has the pages of another one, so the two numbers differ by up to 25. */
  bonnPage: number;
}

/** The images of the two Bonn scans (titles 315014 and 316083) for the pages linked in the list. */
export const bonnScanIds: Record<
  AppendixPage["book"],
  Record<number, number>
> = {
  feasts: {
    75: 316004,
    83: 315996,
    84: 315995,
    85: 315994,
    114: 315965,
    195: 315884,
    231: 315848,
    414: 315665,
    766: 315313,
    969: 315102,
  },
  ferial: {
    275: 316401,
    291: 316385,
    315: 316361,
    379: 316297,
    391: 316285,
    392: 316284,
    394: 316282,
    400: 316276,
    406: 316270,
    407: 316269,
    413: 316263,
    414: 316262,
    419: 316257,
    420: 316256,
    422: 316254,
    428: 316248,
    436: 316240,
    444: 316232,
    449: 316227,
    450: 316226,
    457: 316219,
    458: 316218,
    468: 316210,
    473: 316201,
    482: 316188,
    483: 316187,
    489: 316181,
    491: 316179,
    497: 316173,
    517: 316153,
    519: 316151,
    520: 316150,
    523: 316147,
    524: 316146,
    535: 316135,
    543: 316125,
    549: 316119,
    550: 316118,
    553: 316115,
    556: 316112,
  },
};

/** One line of the appendix: resh qala, then sample hymn / shuraya. */
export interface AppendixEntry {
  num: number;
  reshQala: AppendixName;
  /** The Beth printed before the resh qala, where it is not a plain one: with its vowel (no. 42), or "" where the name
   *  itself begins with it (no. 31). */
  beth?: string;
  /** Omitted when the appendix gives no sample hymn. More than one when the line names two hymns. */
  sample?: AppendixName | AppendixName[];
  shuraya?: AppendixName;
  /** Marked in the source list: the Malabar melody is not yet known. */
  unrecorded?: boolean;
  /** This line is probably a repeat of another numbered entry. */
  repeatOf?: number;
  /** The name as printed is probably a typo. */
  typo?: boolean;
  page: AppendixPage;
  /** Printed only as ". .", the name above being meant again (nos. 53 to 55). */
  ditto?: boolean;
}

const h = (
  text: string,
  syriac: string,
  malayalam: string,
  href?: string,
): AppendixName =>
  href ? { text, syriac, malayalam, href } : { text, syriac, malayalam };

export const festalBreviaryAppendix: AppendixEntry[] = [
  {
    num: 1,
    reshQala: h(
      "Āvūn dvashmayyā",
      "ܐܲܒ݂ܘܼܢ ܕܒܲܫܡܲܝܵܐ",
      "ആവൂൻ ദ്‌വശ്‌മയ്യാ",
      "/hymns/awun-dwashmayya-qyamta-onitha",
    ),
    sample: h(
      "Ṭūvā Yābān Lā",
      "ܛܘܼܒ݂ܵܐ ܝܵܗ݇ܒ̈ܵܢ ܠܵܗ̇",
      "തൂവാ യാബാൻ ലാ",
      "/hymns/thuw-yahwan-lakh",
    ),
    shuraya: h(
      "Malkē darʿā w'ḵolhēn",
      "ܡܲܠ̈ܟܹܐ ܕܐܲܪܥܵܐ ܘܟ݂ܠܗܹܝܢ",
      "മൽക്കേ ദറ്‌ആ ഉകൊ̱ല്‌ഹേൻ",
    ),
    page: { letters: "ܬܡܕ", number: 444, book: "ferial", bonnPage: 457 },
  },
  {
    num: 2,
    reshQala: h("Aḵ Āṯlēṭā", "ܐܲܝܟ݂ ܐܲܬ݂ܠܹܝܛܵܐ", "അക്̱ ആസ്‌ലേത്താ"),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 84 },
  },
  {
    num: 3,
    reshQala: h(
      "Iṯyā Davremzē",
      "ܐܝܼܬ݂ܝܵܐ ܕܲܒ݂ܪܸܡܙܹܗ",
      "ഇസ്‌യാ ദവ്‌റെംസേ",
      "/hymns/ithya-dawremze",
    ),
    sample: h(
      "Baʿruvtā Brāshīṯ",
      "ܒܲܥܪܘܼܒ݂ܬܵܐ ܒܪܵܫܝܼܬ݂",
      "ബാറുവ്‌ത്താ ബ്‌റാശീസ്",
      "/hymns/baaruwta-brashith",
    ),
    shuraya: h("Gvaltān w'sāmt ʿlay", "ܓܒܲܠܬܵܢܝ ܘܣܵܡܬ݁ ܥܠܲܝ", "ഗ്‌വൽത്താൻ ഉസാംത് അലയ്"),
    page: { letters: "ܨܛܐ", book: "ferial", bonnPage: 520 },
  },
  {
    num: 4,
    reshQala: h(
      "Ālāhā Melṯā",
      "ܐܲܠܵܗܵܐ ܡܸܠܬ݂ܵܐ",
      "ആലാഹാ മെൽസാ",
      "/hymns/alaha-meltha",
    ),
    sample: h(
      "Mannū sāpēq ʿāvōdan",
      "ܡܲܢܘܼ ܣܵܦܹܩ ܥܵܒ݂ܘܿܕܲܢ",
      "മന്നൂ സാപേക്ക് ആവോദൻ",
      "/hymns/mannu-sapeq",
    ),
    shuraya: h(
      "Mannū neshtāʿe tedmrāṯē dmaryā",
      "ܡܲܢܘܼ ܢܸܫܬܲܥܸܐ ܬܸܕ݂ܡܪ̈ܵܬܹܗ ܕܡܵܪܝܵܐ",
      "മന്നൂ നെശ്‌താഎ തെദ്‌മ്‌റാസേ ദ്‌മറ്‌യാ",
    ),
    page: { letters: "ܨ̇ܒ", book: "ferial", bonnPage: 400 },
  },
  {
    num: 5,
    reshQala: h("Attū Nuhrā", "ܐܲܢ݇ܬ݁ܘܼ ܢܘܼܗܪܵܐ", "അത്തൂ നുഹ്‌റാ", "/hymns/attu-nuhra"),
    sample: h(
      "Yattīr min kōl",
      "ܝܲܬ݁ܝܼܪ ܡ̣ܢ ܟܠ",
      "യത്തീർ മിൻ കോൽ",
      "/hymns/yathir-min-kol",
    ),
    shuraya: h("Maryā att yādāʿat", "ܡܵܪܝܵܐ ܐܲܢ݇ܬ݁ ܝܵܕܲܥܬ݁", "മറ്‌യാ അത്ത് യാദാഅത്ത്"),
    page: { letters: "ܬܣܗ", number: 465, book: "ferial", bonnPage: 482 },
  },
  {
    num: 6,
    reshQala: h(
      "Esṭappānōs Urḥā",
      "ܐܸܣܛܲܦܵܢܘܿܣ ܐܘܼܪܚܵܐ",
      "എസ്‌ത്തപ്പാനോസ് ഉറ്‌ഹാ",
      "/hymns/esthapanos-urha-drash",
    ),
    sample: h(
      "Esṭappānōs Urḥā drash",
      "ܐܸܣܛܲܦܵܢܘܿܣ ܐܘܼܪܚܵܐ ܕܪܲܫ",
      "എസ്‌ത്തപ്പാനോസ് ഉറ്‌ഹാ ദ്‌റശ്",
      "/hymns/esthapanos-urha-drash",
    ),
    shuraya: h(
      "Duḵrānā lʿālam nehwe",
      "ܕܘܼܟ݂ܪܵܢܵܐ ܠܥܵܠܲܡ ܢܸܗܘܸܐ",
      "ദുക്̱‌റാനാ ല്‌ആലം നെഹ്‌വെ",
    ),
    page: { letters: "ܬܝܓ", number: 413, book: "ferial", bonnPage: 422 },
  },
  {
    num: 7,
    reshQala: h("Rāzā Rambā", "ܐ݇ܪܵܙܵܐ ܪܲܒܵܐ", "റാസാ റമ്പാ", "/hymns/raza-ramba"),
    sample: h(
      "Maryam bṯultā qandīshtā",
      "ܡܲܪܝܲܡ ܒܬ݂ܘܼܠܬܵܐ ܩܲܕ݁ܝܼܫܬܵܐ",
      "മറ്‌യം ബ്‌സുൽത്താ കന്ദീശ്‌ത്താ",
      "/hymns/maryam-bthulta",
    ),
    shuraya: h(
      "Nēmar kollē ʿammā āmēn wāmēn",
      "ܢܹܐܡܲܪ ܟܠܹܗ ܥܲܡܵܐ ܐܵܡܹܝܢ ܘܐܵܡܹܝܢ",
      "നേമർ കൊല്ലേ അമ്മാ ആമ്മേൻ വാമ്മേൻ",
    ),
    page: { letters: "ܪܥܗ", number: 275, book: "ferial", bonnPage: 275 },
  },
  {
    num: 8,
    reshQala: h("Byad Shlāmā", "ܒܝܲܕ ܫܠܵܡܵܐ", "ബ്‌യദ് ശ്‌ലാമാ", "/hymns/byad-shlama"),
    sample: h(
      "Lwāṯāḵ ārīmēṯ ʿaynay ʿāmar bamrawmē",
      "ܠܘܵܬ݂ܵܟ݂ ܐܲܪܝܼܡܹܬ݂ ܥܲܝ̈ܢܲܝ ܥܵܡܲܪ ܒܲܡܪ̈ܵܘܡܹܐ",
      "ല്‌വാസാക്̱ ആറീമേസ് അയ്‌നയ് ആമർ ബമ്‌റൗമേ",
      "/hymns/lwathakh-arimeth-aynay",
    ),
    shuraya: h(
      "Lwāṯāḵ ārīmēṯ ʿaynay",
      "ܠܘܵܬ݂ܵܟ݂ ܐܲܪܝܼܡܹܬ݂ ܥܲܝ̈ܢܲܝ",
      "ല്‌വാസാക്̱ ആറീമേസ് അയ്‌നയ്",
    ),
    page: { letters: "ܫܦܗ", number: 385, book: "ferial", bonnPage: 391 },
  },
  {
    num: 9,
    reshQala: h("Brā Mshiḥā", "ܒܪܵܐ ܡܫܝܼܚܵܐ", "ബ്‌റാ മ്‌ശിഹാ", "/hymns/bra-mshiha"),
    sample: h(
      "Neṭṭayyav Bdēḥlṯā",
      "ܢܸܬ݁ܛܲܝܲܒ݂ ܒܕܸܚܠܬ݂ܵܐ",
      "നെത്തയ്യവ് ബ്‌ദേഹ്‌ൽസാ",
      "/hymns/nettaiyaw",
    ),
    shuraya: h(
      "Mṭayyav lēmb Ālāhā mṭayyav lēmb",
      "ܡܛܲܝܲܒ݂ ܠܸܒܝ ܐܲܠܵܗܵܐ ܡܛܲܝܲܒ݂ ܠܸܒܝ",
      "മ്‌ത്തയ്യവ് ലേമ്പ് ആലാഹാ മ്‌ത്തയ്യവ് ലേമ്പ്",
    ),
    page: { letters: "ܫܦܘ", number: 386, book: "ferial", bonnPage: 392 },
  },
  {
    num: 10,
    reshQala: h(
      "Brīḵ Ḥaylā",
      "ܒܪܝܼܟ݂ ܚܲܝܠܵܐ",
      "ബ്‌റീക്̱ ഹൈലാ",
      "/hymns/brikh-hayla-kasya",
    ),
    sample: h(
      "Brīḵ Ḥaylā Kasyā",
      "ܒܪܝܼܟ݂ ܚܲܝܠܵܐ ܟܲܣܝܵܐ",
      "ബ്‌റീക്̱ ഹൈലാ കസ്‌യാ",
      "/hymns/brikh-hayla-kasya",
    ),
    shuraya: h(
      "Ēvāreḵ lmaryā bḵōlzvan",
      "ܐܹܒܲܪܸܟ݂ ܠܡܵܪܝܵܐ ܒܟ݂ܠܙܒܲܢ",
      "ഏവാറെക്̱ ല്‌മറ്‌യാ ബ്‌കോ̱ൽസ്‌വൻ",
    ),
    page: { letters: "ܢܝܛ", number: 519, book: "ferial", bonnPage: 543 },
  },
  {
    num: 11,
    reshQala: h("Hā Shvān", "ܗܵܐ ܫܒ݂ܵܢܝ", "ഹാ ശ്‌വാൻ", "/hymns/ha-shwan"),
    sample: h(
      "Maryā Kolhōn Ḥawbay",
      "ܡܵܪܝܵܐ ܟܠܗܘܿܢ ܚܵܘܒܲܝ̈",
      "മറ്‌യാ കൊല്‌ഹോൻ ഹൗബയ്",
      "/hymns/marya-kolhon-hawbay",
    ),
    shuraya: h("Eṯkarkūn w'ḥadrūn", "ܐܸܬ݂ܟܲܪܟ݁ܘܼܢܝ ܘܚܲܕ݂ܪܘܼܢܝ", "എസ്‌കർക്കൂൻ ഉഹദ്‌റൂൻ"),
    page: { letters: "ܬܥܛ", number: 479, book: "ferial", bonnPage: 497 },
  },
  {
    num: 12,
    reshQala: h(
      "Havlan Mshiḥā",
      "ܗܲܒ݂ܠܲܢ ܡܫܝܼܚܵܐ",
      "ഹവ്‌ലൻ മ്‌ശിഹാ",
      "/hymns/hawlan-mshiha",
    ),
    sample: h(
      "Duḵrānāḵ āvūn ʿal madbaḥ qudshā",
      "ܕܘܼܟ݂ܪܵܢܵܟ݂ ܐܲܒ݂ܘܼܢ ܥܲܠ ܡܲܕܒܲܚ ܩܘܼܕ݂ܫܵܐ",
      "ദുക്̱‌റാനാക്̱ ആവൂൻ അൽ മദ്‌ബഹ് കുദ്‌ശാ",
      "/hymns/al-madbah-qudsha",
    ),
    shuraya: h("Duḵrānāḵ ldārdārīn", "ܕܘܼܟ݂ܪܵܢܵܟ݂ ܠܕ݂ܵܪܕܵܪ̈ܝܼܢ", "ദുക്̱‌റാനാക്̱ ല്‌ദാർദാറീൻ"),
    page: { letters: "ܬܡܕ", number: 444, book: "ferial", bonnPage: 458 },
  },
  {
    num: 13,
    reshQala: h(
      "Hāw dvīṯūṯē",
      "ܗܵܘ̇ ܕܒ݂ܐܝܼܬ݂ܘܼܬܹܗ",
      "ഹാവ് ദ്‌വീസൂസേ",
      "/hymns/haw-dwithuthe",
    ),
    sample: h(
      "Baṣlōṯā damvāraḵtā",
      "ܒܲܨܠܘܿܬ݂ܵܗ̇ ܕܲܡܒܲܪܲܟ݂ܬܵܐ",
      "ബസ്ലോസാ ദമ്‌വാറക്̱‌ത്താ",
      "/hymns/baslotha-damwaraktha",
    ),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    page: { letters: "ܬܡܛ", number: 449, book: "ferial", bonnPage: 473 },
  },
  {
    num: 14,
    reshQala: h(
      "Ḥannānā Dapṯīḥ",
      "ܚܲܢܵܢܵܐ ܕܲܦܬ݂ܝܼܚ",
      "ഹന്നാനാ ദപ്‌സീഹ്",
      "/hymns/hannana-dapthih",
    ),
    sample: h(
      "Ālāhā dshawzev",
      "ܐܲܠܵܗܵܐ ܕܫܵܘܙܸܒ݂",
      "ആലാഹാ ദ്‌ശൗസെവ്",
      "/hymns/alaha-dshawzew",
    ),
    shuraya: h(
      "Shawzevayn w'paṣṣān min …",
      "ܫܵܘܙܸܒ݂ܲܝܢܝ ܘܦܲܨܵܢܝ ܡ̣ܢ …",
      "ശൗസെവൈൻ ഉപസ്സാൻ മിൻ …",
    ),
    page: { letters: "ܬܝ", number: 410, book: "ferial", bonnPage: 419 },
  },
  {
    num: 15,
    reshQala: h(
      "Ḥallelayn Byad",
      "ܚܲܠܸܠܲܝܢܝ ܒܝܲܕ݂",
      "ഹല്ലെലൈൻ ബ്‌യദ്",
      "/hymns/hallelayn-byad",
    ),
    sample: h("Byad bāʿūṯēḵ naḵpṯā", "ܒܝܲܕ݂ ܒܵܥܘܼܬ݂ܹܟ݂ܝ ܢܲܟ݂ܦܬ݂ܵܐ", "ബ്‌യദ് ബാഊസേക്̱ നക്̱‌പ്‌സാ"),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    unrecorded: true,
    page: { letters: "ܥܗ", number: 75, book: "feasts", bonnPage: 75 },
  },
  {
    num: 16,
    reshQala: h(
      "Ṭūvā lyallūdē",
      "ܛܘܼܒ݂ܵܐ ܠܝܲܠܘܼܕܹ̈ܐ",
      "തൂവാ ല്‌യല്ലൂദേ",
      "/hymns/thuwa-lyalude",
    ),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 414 },
  },
  {
    num: 17,
    reshQala: h("Ṭūvē lrūḥāḵ", "ܛܘܼܒ݂ܹܗ ܠܪܘܼܚܵܟ݂", "തൂവേ ല്‌റൂഹാക്̱"),
    sample: h(
      "Malkā mshiḥā pārōqan",
      "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܦܵܪܘܿܩܲܢ",
      "മൽക്കാ മ്‌ശിഹാ പാറോക്കൻ",
      "/hymns/malka-mshiha-paroqan",
    ),
    shuraya: h("Ēramremāḵ Mār Malkā", "ܐܹܪܲܡܪܡܵܟ݂ ܡܵܪܝ ܡܲܠܟܵܐ", "ഏറമ്‌റെമാക്̱ മാർ മൽക്കാ"),
    page: { letters: "ܢܐ", number: 501, book: "ferial", bonnPage: 523 },
  },
  {
    num: 18,
    reshQala: h(
      "Yādaʿ Ḥūshāvē",
      "ܝܵܕܲܥ ܚܘܼܫܵܒܹ̈ܐ",
      "യാദാ ഹൂശാവേ",
      "/hymns/yadaa-hushawe",
    ),
    sample: h("Āvā ḥannānā", "ܐܲܒ݂ܵܐ ܚܲܢܵܢܵܐ", "ആവാ ഹന്നാനാ", "/hymns/awa-hannana"),
    shuraya: h(
      "Hāw dīṯāw min qdam ʿalmē",
      "ܗܵܘ̇ ܕܐܝܼܬ݂ܵܘܗܝ ܡ̣ܢ ܩܕ݂ܵܡ ܥܵܠܡܹ̈ܐ",
      "ഹാവ് ദീസാവ് മിൻ ക്‌ദം അൽമേ",
    ),
    page: { letters: "ܪܨܐ", number: 291, book: "ferial", bonnPage: 291 },
  },
  {
    num: 19,
    reshQala: h("Kōl Neshmā", "ܟܠ ܢܸܫܡܵܐ", "കോൽ നെശ്‌മാ", "/hymns/kol-neshma"),
    sample: h(
      "Maryam dyeldaṯ",
      "ܡܲܪܝܲܡ ܕܝܸܠܕܲܬ݀",
      "മറ്‌യം ദ്‌യെൽദസ്",
      "/hymns/maryam-dyeldath",
    ),
    shuraya: h("Wamlāṯ arʿā mennā", "ܘܲܡܠܵܬ݀ ܐܲܪܥܵܐ ܡܸܢܵܗ̇", "വമ്‌ലാസ് അറ്‌ആ മെന്നാ"),
    page: { letters: "ܬܠܒ", number: 432, book: "ferial", bonnPage: 444 },
  },
  {
    num: 20,
    reshQala: h(
      "Kyānā māyōṯā",
      "ܟܝܵܢܵܐ ܡܵܝܘܿܬ݂ܵܐ",
      "ക്‌യാനാ മായോസാ",
      "/hymns/kyana-mayotha",
    ),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 969 },
  },
  {
    num: 21,
    reshQala: h(
      "Lā Bāhtīnan",
      "ܠܵܐ ܒܵܗܬ݁ܝܼܢܲܢ",
      "ലാ ബാഹ്‌ത്തീനൻ",
      "/hymns/la-bahtinan",
    ),
    sample: h(
      "Lavrē dālāhā mraymā",
      "ܠܲܒ݂ܪܹܗ ܕܐܲܠܵܗܵܐ ܡܪܲܝܡܵܐ",
      "ലവ്‌റേ ദാലാഹാ മ്‌റൈമാ",
      "/hymns/lawre-dalaha-mrayma",
    ),
    shuraya: h(
      "Qandīshū bēṯ msharyē damraymā",
      "ܩܲܕ݁ܝܼܫܘܼ ܒܹܝܬ݂ ܡܫܪܝܹܗ ܕܲܡܪܲܝܡܵܐ",
      "കന്ദീശൂ ബേസ് മ്‌ശറ്‌യേ ദമ്‌റൈമാ",
    ),
    page: { letters: "ܬܠܒ", number: 432, book: "ferial", bonnPage: 444 },
  },
  {
    num: 22,
    reshQala: h(
      "Lā Meṭṭalmīn",
      "ܠܵܐ ܡܸܬ݁ܛܲܠܡܝܼܢ",
      "ലാ മെത്തൽമീൻ",
      "/hymns/la-metthalmin",
    ),
    sample: h(
      "Lāḵu qārēn dallīṣīn",
      "ܠܵܟ݂ܘܼ ܩܵܪܹܝܢ ܕܐܲܠܝܼܨܝܼܢ",
      "ലാകു̱ കാറേൻ ദല്ലീസീൻ",
      "/hymns/lakhu-qareyn-dallisin",
    ),
    shuraya: h("Zʿōrē ʿam rawrvē", "ܙܥܘܿܪܹ̈ܐ ܥܲܡ ܪ̈ܵܘܪ̈ܒܹܐ", "സ്‌ഓറേ അം റൗറ്‌വേ"),
    page: { letters: "ܬܝܛ", number: 419, book: "ferial", bonnPage: 428 },
  },
  {
    num: 23,
    reshQala: h("Lāḵ Dayyānā", "ܠܵܟ݂ ܕܲܝܵܢܵܐ", "ലാക്̱ ദയ്യാനാ", "/hymns/lakh-dayyana"),
    sample: h(
      "Tḥēṯ kenpē daṣlāwāṯēḵ",
      "ܬܚܹܝܬ݂ ܟܸܢܦܹ̈ܐ ܕܲܨ̈ܠܵܘܵܬ݂ܹܟ݂ܝ",
      "ത്‌ഹേസ് കെൻപേ ദസ്ലാവാസേക്̱",
      "/hymns/theth-kenpe",
    ),
    shuraya: h(
      "Sattarayn min ʿawlē dvīshā",
      "ܣܲܬܪܲܝܢܝ ܡ̣ܢ ܥܵܘܠܹܗ ܕܒ݂ܝܼܫܵܐ",
      "സത്തറൈൻ മിൻ ഔലേ ദ്‌വീശാ",
    ),
    page: { letters: "ܬܠܙ", number: 437, book: "ferial", bonnPage: 449 },
  },
  {
    num: 24,
    reshQala: h(
      "Lāḵu Qārēnan",
      "ܠܵܟ݂ܘܼ ܩܵܪܹܝܢܲܢ",
      "ലാകു̱ കാറേനൻ",
      "/hymns/lakhu-qareynan",
    ),
    sample: h(
      "Ṣlōṯan Mār tehwe",
      "ܨܠܘܿܬܲܢ ܡܵܪܝ ܬܸܗܘܸܐ",
      "സ്ലോസൻ മാർ തെഹ്‌വെ",
      "/hymns/slothan-mar-tehwe",
    ),
    shuraya: h("Min ʿĀlam", "ܡ̣ܢ ܥܵܠܲܡ", "മിൻ ആലം"),
    page: { letters: "ܢܟܘ", number: 526, book: "ferial", bonnPage: 550 },
  },
  {
    num: 25,
    reshQala: h(
      "Lelyā Mekkēl",
      "ܠܸܠܝܵܐ ܡܸܟܹܝܠ",
      "ലെല്‌യാ മെക്കേൽ",
      "/hymns/lelya-mekkel",
    ),
    sample: h(
      "Bāʿēnan mennāḵ Māran",
      "ܒܵܥܹܝܢܲܢ ܡܸܢܵܟ݂ ܡܵܪܲܢ",
      "ബാഏനൻ മെന്നാക്̱ മാറൻ",
      "/hymns/baeynan-mennakh-maran",
    ),
    shuraya: h("Maryā shmaʿ ṣlōṯ", "ܡܵܪܝܵܐ ܫܡܲܥ ܨܠܘܿܬ݂ܝ", "മറ്‌യാ ശ്‌മാ സ്ലോസ്"),
    page: { letters: "ܬܘ", number: 406, book: "ferial", bonnPage: 414 },
  },
  {
    num: 26,
    reshQala: h(
      "Lashmay Shmayyā",
      "ܠܲܫܡܲܝ̈ ܫܡܲܝܵܐ",
      "ലശ്‌മയ് ശ്‌മയ്യാ",
      "/hymns/lashmay-shmayya",
    ),
    sample: h("Ḥle w'ṭāv", "ܚܠܸܐ ܘܛܵܒ݂", "ഹ്‌ലെ ഉതാവ്"),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    unrecorded: true,
    page: { letters: "ܩܨܗ", number: 195, book: "feasts", bonnPage: 195 },
  },
  {
    num: 27,
    reshQala: h(
      "Mā Dashmaʿnan",
      "ܡܵܐ ܕܲܫܡܲܥܢܲܢ",
      "മാ ദശ്‌മാനൻ",
      "/hymns/ma-dashmanan",
    ),
    sample: h("Baṣlōṯ kēnē", "ܒܲܨܠܘܿܬ݂ ܟܹܐܢܹ̈ܐ", "ബസ്ലോസ് കേനേ", "/hymns/basloth-kene"),
    page: { book: "ferial", bonnPage: 483 },
  },
  {
    num: 28,
    reshQala: h(
      "Mā Dashmaʿnan",
      "ܡܵܐ ܕܲܫܡܲܥܢܲܢ",
      "മാ ദശ്‌മാനൻ",
      "/hymns/ma-dashmanan",
    ),
    typo: true,
    unrecorded: true,
    page: { book: "feasts", bonnPage: 766 },
  },
  {
    num: 29,
    reshQala: h("Mambūʿ Ḥayyē", "ܡܲܒ݁ܘܼܥ ܚܲܝܹ̈ܐ", "മമ്പൂ ഹയ്യേ", "/hymns/mambua-hayye"),
    sample: h("Ēyū lāḵ ḥaṯnā", "ܐܹܝܘܼ ܠܵܟ݂ ܚܲܬ݂ܢܵܐ", "ഏയൂ ലാക്̱ ഹസ്‌നാ"),
    shuraya: h(
      "Shappīr bḥezwē min bnaynāshā",
      "ܫܲܦܝܼܪ ܒܚܸܙܘܹܗ ܡ̣ܢ ܒܢܲܝ̈ܢܵܫܵܐ",
      "ശപ്പീർ ബ്‌ഹെസ്‌വേ മിൻ ബ്‌നൈനാശാ",
    ),
    page: { letters: "ܩܝܕ", number: 114, book: "feasts", bonnPage: 114 },
  },
  {
    num: 30,
    reshQala: h(
      "Madbḥāḵ Maryā",
      "ܡܲܕܒ݁ܚܵܟ݂ ܡܵܪܝܵܐ",
      "മദ്‌ബ്‌ഹാക്̱ മറ്‌യാ",
      "/hymns/madbhakh-marya",
    ),
    sample: h(
      "Yattīr min kōl att yādāʿat",
      "ܝܲܬ݁ܝܼܪ ܡ̣ܢ ܟܠ ܐܲܢ݇ܬ݁ ܝܵܕܲܥܬ݁",
      "യത്തീർ മിൻ കോൽ അത്ത് യാദാഅത്ത്",
      "/hymns/yathir-min-kol",
    ),
    shuraya: h("Maryā att yādāʿat", "ܡܵܪܝܵܐ ܐܲܢ݇ܬ݁ ܝܵܕܲܥܬ݁", "മറ്‌യാ അത്ത് യാദാഅത്ത്"),
    page: { book: "ferial", bonnPage: 482 },
  },
  {
    num: 31,
    reshQala: h(
      "Bmadnāḥay Ṣaprā",
      "ܒܡܲܕ݂ܢܵܚܲܝ̈ ܨܲܦܪܵܐ",
      "ബ്‌മദ്‌നാഹയ് സപ്‌റാ",
      "/hymns/bmadnahay-sapra",
    ),
    beth: "",
    sample: h(
      "Bmadnāḥay Ṣaprā",
      "ܒܡܲܕ݂ܢܵܚܲܝ̈ ܨܲܦܪܵܐ",
      "ബ്‌മദ്‌നാഹയ് സപ്‌റാ",
      "/hymns/bmadnahay-sapra",
    ),
    page: { letters: "ܫܥܓ", number: 373, book: "ferial", bonnPage: 379 },
  },
  {
    num: 32,
    reshQala: h(
      "Mālāḵē dvashmayyā",
      "ܡܲܠܲܐܟܹ̈ܐ ܕܒܲܫܡܲܝܵܐ",
      "മാലാകേ̱ ദ്‌വശ്‌മയ്യാ",
      "/hymns/malakhe-dwashmayya",
    ),
    sample: h(
      "Malkā mshiḥā pārōqan",
      "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܦܵܪܘܿܩܲܢ",
      "മൽക്കാ മ്‌ശിഹാ പാറോക്കൻ",
      "/hymns/malka-mshiha-paroqan",
    ),
    shuraya: h("Ēramremāḵ Mār Malkā", "ܐܹܪܲܡܪܡܵܟ݂ ܡܵܪܝ ܡܲܠܟܵܐ", "ഏറമ്‌റെമാക്̱ മാർ മൽക്കാ"),
    page: { letters: "ܥܐ", book: "ferial", bonnPage: 523 },
  },
  {
    num: 33,
    reshQala: h("Man Meshkaḥ", "ܡ̇ܢ ܡܸܫܟܲܚ", "മൻ മെശ്‌കഹ്", "/hymns/man-meshkah"),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 83 },
  },
  {
    num: 34,
    reshQala: h(
      "Mʿīnā dṭāvāṯā",
      "ܡܥܝܼܢܵܐ ܕܛܵܒ݂̈ܵܬ݂ܵܐ",
      "മ്‌ഈനാ ദ്‌താവാസാ",
      "/hymns/mina-dtawatha",
    ),
    sample: h(
      "Ṣlīvāḵ pārōqan",
      "ܨܠܝܼܒ݂ܵܟ݂ ܦܵܪܘܿܩܲܢ",
      "സ്ലീവാക്̱ പാറോക്കൻ",
      "/hymns/sliwakh-paroqan",
    ),
    shuraya: h("W'vē hū neḥde lemban", "ܘܒܹܗ ܗܘܼ ܢܸܚܕܸ݁ܐ ܠܸܒܲܢ", "ഉവേ ഹൂ നെഹ്‌ദെ ലെമ്പൻ"),
    page: { letters: "ܢܟܚ", number: 528, book: "ferial", bonnPage: 553 },
  },
  {
    num: 35,
    reshQala: h(
      "Mshiḥā Eṯīled",
      "ܡܫܝܼܚܵܐ ܐܸܬ݂ܝܼܠܸܕ",
      "മ്‌ശിഹാ എസീലെദ്",
      "/hymns/mshiha-ethiled",
    ),
    sample: [
      h(
        "Mshiḥā Eṯīled",
        "ܡܫܝܼܚܵܐ ܐܸܬ݂ܝܼܠܸܕ",
        "മ്‌ശിഹാ എസീലെദ്",
        "/hymns/mshiha-ethiled",
      ),
      h(
        "Ālāhā dshawzev",
        "ܐܲܠܵܗܵܐ ܕܫܵܘܙܸܒ݂",
        "ആലാഹാ ദ്‌ശൗസെവ്",
        "/hymns/alaha-dshawzew",
      ),
    ],
    shuraya: h(
      "Shawzevayn w'paṣṣān min dārā hānā",
      "ܫܵܘܙܸܒ݂ܲܝܢܝ ܘܦܲܨܵܢܝ ܡ̣ܢ ܕܵܪܵܐ ܗܵܢܵܐ",
      "ശൗസെവൈൻ ഉപസ്സാൻ മിൻ ദാറാ ഹാനാ",
    ),
    page: { book: "ferial", bonnPage: 419 },
  },
  {
    num: 36,
    reshQala: h(
      "Mārā dḵollā",
      "ܡܵܪܵܐ ܕܟ݂ܠܵܐ",
      "മാറാ ദ്‌കൊ̱ല്ലാ",
      "/hymns/mara-dkolla",
    ),
    sample: h(
      "Maryam bṯultā qandīshtā",
      "ܡܲܪܝܲܡ ܒܬ݂ܘܼܠܬܵܐ ܩܲܕ݁ܝܼܫܬܵܐ",
      "മറ്‌യം ബ്‌സുൽത്താ കന്ദീശ്‌ത്താ",
      "/hymns/maryam-bsultha-qandishtha",
    ),
    shuraya: h(
      "Meṭṭōl dhūyū mārēḵ sgōd lē",
      "ܡܸܛܠ ܕܗܘܼܝܘܼ ܡܵܪܹܟ݂ܝ ܣܓ݂ܘܿܕ݂ܝ ܠܹܗ",
      "മെത്തോൽ ദ്‌ഹൂയൂ മാറേക്̱ സ്‌ഗോദ് ലേ",
    ),
    page: { letters: "ܬܢܓ", number: 453, book: "ferial", bonnPage: 468 },
  },
  {
    num: 37,
    reshQala: h("Min Sāgdīnan Lāḵ", "ܡ̣ܢ ܣܵܓ݂ܕܝܼܢܲܢ ܠܵܟ݂", "മിൻ സാഗ്‌ദീനൻ ലാക്̱"),
    sample: h("Ḥle w'ṭāv", "ܚܠܸܐ ܘܛܵܒ݂", "ഹ്‌ലെ ഉതാവ്"),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 195 },
  },
  {
    num: 38,
    reshQala: h(
      "Nvyē dqushtā",
      "ܢܒ݂ܝܹ̈ܐ ܕܩܘܼܫܬܵܐ",
      "ന്‌വ്‌യേ ദ്‌കുശ്‌ത്താ",
      "/hymns/nwiye-dqushta",
    ),
    sample: h(
      "Badmūṯ elpā ṭnīnaṯ ʿuṯrā",
      "ܒܲܕ݂ܡܘܼܬ݂ ܐܸܠܦܵܐ ܛܢܝܼܢܲܬ݂ ܥܘܼܬ݂ܪܵܐ",
      "ബദ്‌മൂസ് എൽപ്പാ ത്‌നീനസ് ഉസ്‌റാ",
    ),
    shuraya: h(
      "Qrīṯēy dmalkā rambā",
      "ܩܪܝܼܬܹܗ ܗ݇ܝ ܕܡܲܠܟܵܐ ܪܲܒܵܐ",
      "ക്‌റീസേയ് ദ്‌മൽക്കാ റമ്പാ",
    ),
    unrecorded: true,
    page: { book: "feasts", bonnPage: 85 },
  },
  {
    num: 39,
    reshQala: h(
      "Nuhrā w'var nuhrā",
      "ܢܘܼܗܪܵܐ ܘܒܲܪ ܢܘܼܗܪܵܐ",
      "നുഹ്‌റാ ഉവർ നുഹ്‌റാ",
      "/hymns/nuhra-wwar-nuhra",
    ),
    sample: h(
      "Shāmaʿ w'lā mahme",
      "ܫܵܡܲܥ ܘܠܵܐ ܡܲܗܡܸܐ",
      "ശാമാ ഉലാ മഹ്‌മെ",
      "/hymns/shama-wla-mahme",
    ),
    shuraya: h(
      "Shmaʿ Ālāhā w'rāḥem ʿlayn",
      "ܫܡܲܥ ܐܲܠܵܗܵܐ ܘܪܲܚܸܡ ܥܠܲܝܢ",
      "ശ്‌മാ ആലാഹാ ഉറാഹെം അലൈൻ",
    ),
    page: { letters: "ܬܗ", number: 405, book: "ferial", bonnPage: 413 },
  },
  {
    num: 40,
    reshQala: h("Neṭṭayyav", "ܢܸܬ݁ܛܲܝܲܒ݂", "നെത്തയ്യവ്"),
    repeatOf: 41,
    page: { book: "ferial", bonnPage: 524 },
  },
  {
    num: 41,
    reshQala: h(
      "Neṭṭayyav Bdēḥlṯā",
      "ܢܸܬ݁ܛܲܝܲܒ݂ ܒܕܸܚܠܬ݂ܵܐ",
      "നെത്തയ്യവ് ബ്‌ദേഹ്‌ൽസാ",
      "/hymns/nettaiyaw",
    ),
    sample: h(
      "Neṭṭayyav Bdēḥlṯā wavrēḥmṯā",
      "ܢܸܬ݁ܛܲܝܲܒ݂ ܒܕܸܚܠܬ݂ܵܐ ܘܲܒ݂ܪܸܚܡܬ݂ܵܐ",
      "നെത്തയ്യവ് ബ്‌ദേഹ്‌ൽസാ വവ്‌റേഹ്‌മ്‌സാ",
      "/hymns/nettaiyaw",
    ),
    shuraya: h(
      "Mṭayyav lēmb Ālāhā mṭayyav lēmb",
      "ܡܛܲܝܲܒ݂ ܠܸܒܝ ܐܲܠܵܗܵܐ ܡܛܲܝܲܒ݂ ܠܸܒܝ",
      "മ്‌ത്തയ്യവ് ലേമ്പ് ആലാഹാ മ്‌ത്തയ്യവ് ലേമ്പ്",
    ),
    page: { letters: "ܫܦܘ", number: 386, book: "ferial", bonnPage: 392 },
  },
  {
    num: 42,
    reshQala: h(
      "Svarṯē dmāran",
      "ܣܒܲܪܬܹܗ ܕܡܵܪܲܢ",
      "സ്‌വർസേ ദ്‌മാറൻ",
      "/hymns/swarthe-dmaran",
    ),
    beth: "ܒܲ",
    sample: h(
      "Baṣlōṯā damvāraḵtā",
      "ܒܲܨܠܘܿܬ݂ܵܗ̇ ܕܲܡܒܲܪܲܟ݂ܬܵܐ",
      "ബസ്ലോസാ ദമ്‌വാറക്̱‌ത്താ",
      "/hymns/baslotha-damwaraktha",
    ),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    page: { letters: "ܬܡܛ", number: 449, book: "ferial", bonnPage: 473 },
  },
  {
    num: 43,
    reshQala: h(
      "Svarṯā dshaynā",
      "ܣܒܲܪܬ݂ܵܐ ܕܫܲܝܢܵܐ",
      "സ്‌വർസാ ദ്‌ശൈനാ",
      "/hymns/swartha-dshayna",
    ),
    sample: h(
      "Ṣlīvā dāḥīd larbaʿpenyān",
      "ܨܠܝܼܒ݂ܵܐ ܕܐܲܚܝܼܕ݂ ܠܐܲܪ̈ܒܲܥܦܸܢܝܵܢ",
      "സ്ലീവാ ദാഹീദ് ലർബാപെന്‌യാൻ",
      "/hymns/sliwa-dahid",
    ),
    shuraya: h(
      "Min sawpē lsawpē darʿā",
      "ܡ̣ܢ ܣܵܘ̈ܦܹܝܗ̇ ܠܣܵܘ̈ܦܹܝܗ̇ ܕܐܲܪܥܵܐ",
      "മിൻ സൗപേ ല്‌സൗപേ ദറ്‌ആ",
    ),
    page: { letters: "ܢܟܗ", number: 525, book: "ferial", bonnPage: 549 },
  },
  {
    num: 44,
    reshQala: h(
      "Sahdē Brīḵē",
      "ܣܵܗܕܹ̈ܐ ܒܪ̈ܝܼܟܹܐ",
      "സഹ്‌ദേ ബ്‌റീകേ̱",
      "/hymns/sahde-brikhe",
    ),
    sample: h(
      "Sahdē Brīḵē yuṯrānā sangiā",
      "ܣܵܗܕܹ̈ܐ ܒܪ̈ܝܼܟܹܐ ܝܘܼܬ݂ܪܵܢܵܐ ܣܲܓܝܼܐܵܐ",
      "സഹ്‌ദേ ബ്‌റീകേ̱ യുസ്‌റാനാ സങ്കിആ",
      "/hymns/sahde-brikhe",
    ),
    shuraya: h("Brīḵīttōn lmaryā", "ܒܪܝܼܟ݂ܝܼܬ݁ܘܿܢ ܠܡܵܪܝܵܐ", "ബ്‌റീകീ̱ത്തോൻ ല്‌മറ്‌യാ"),
    page: { letters: "ܬܥܕ", number: 474, book: "ferial", bonnPage: 491 },
  },
  {
    num: 45,
    reshQala: h(
      "Sahdāw Davrā",
      "ܣܵܗܕܵܘ̈ܗܝ ܕܲܒ݂ܪܵܐ",
      "സഹ്‌ദാവ് ദവ്‌റാ",
      "/hymns/sahdaw-dawra",
    ),
    sample: h(
      "Bʿendān ṣaprā dmeṯpaṯḥīn",
      "ܒܥܸܕܵܢ ܨܲܦܪܵܐ ܕܡܸܬ݂ܦܲܬ݂ܚܝܼܢ",
      "ബ്‌എന്ദാൻ സപ്‌റാ ദ്‌മെസ്‌പസ്‌ഹീൻ",
      "/hymns/benda-sapra-methpathhin",
    ),
    shuraya: h(
      "Maryā bṣaprā teshmaʿ qāl",
      "ܡܵܪܝܵܐ ܒܨܲܦܪܵܐ ܬܸܫܡܲܥ ܩܵܠܝ",
      "മറ്‌യാ ബ്‌സപ്‌റാ തെശ്‌മാ കാൽ",
    ),
    page: { letters: "ܫܨܛ", number: 399, book: "ferial", bonnPage: 407 },
  },
  {
    num: 46,
    reshQala: h(
      "Sahdē Qandīshē Eṯqaṭṭal",
      "ܣܵܗܕܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ ܐܸܬ݂ܩܲܛܲܠܘ",
      "സഹ്‌ദേ കന്ദീശേ എസ്‌കത്തൽ",
      "/hymns/sahde-qandishe-dethqathal",
    ),
    sample: h(
      "Sahdē Qandīshē deṯqaṭṭal",
      "ܣܵܗܕܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ ܕܐܸܬ݂ܩܲܛܲܠܘ",
      "സഹ്‌ദേ കന്ദീശേ ദെസ്‌കത്തൽ",
      "/hymns/sahde-qandishe-dethqathal",
    ),
    shuraya: h(
      "Meṭṭōlāṯāḵ eṯqaṭṭalan kōlyōm",
      "ܡܸܛܠܵܬ݂ܵܟ݂ ܐܸܬ݂ܩܲܛܲܠ݇ܢ ܟܠܝܘܿܡ",
      "മെത്തോലാസാക്̱ എസ്‌കത്തലൻ കോല്‌യോം",
    ),
    page: { letters: "ܠ", book: "ferial", bonnPage: 450 },
  },
  {
    num: 47,
    reshQala: h(
      "ʿĒdē dqandīshē",
      "ܥܹܐܕܹ̈ܐ ܕܩܲܕ݁ܝܼܫܹ̈ܐ",
      "ഏദേ ദ്‌കന്ദീശേ",
      "/hymns/ede-dqandishe",
    ),
    sample: h(
      "Mshiḥā mle raḥmē",
      "ܡܫܝܼܚܵܐ ܡܠܸܐ ܪ̈ܲܚܡܹܐ",
      "മ്‌ശിഹാ മ്‌ലെ റഹ്‌മേ",
      "/hymns/mshiha-mle-rahme",
    ),
    shuraya: h(
      "Maryā raḥmayk lʿālam",
      "ܡܵܪܝܵܐ ܪ̈ܲܚܡܲܝܟ ܠܥܵܠܲܡ",
      "മറ്‌യാ റഹ്‌മൈക്ക് ല്‌ആലം",
    ),
    unrecorded: true,
    page: { letters: "ܢܝܒ", number: 512, book: "ferial", bonnPage: 535 },
  },
  {
    num: 48,
    reshQala: h(
      "Pūsh Bashlāmā",
      "ܦܘܼܫ ܒܲܫܠܵܡܵܐ",
      "പൂശ് ബശ്‌ലാമാ",
      "/hymns/push-bashlama",
    ),
    sample: h(
      "Brīḵū yawmāḵ bar mārē kōl",
      "ܒܪܝܼܟ݂ܘܼ ܝܵܘܡܵܟ݂ ܒܲܪ ܡܵܪܹܐ ܟܠ",
      "ബ്‌റീകൂ̱ യൗമാക്̱ ബർ മാറേ കോൽ",
      "/hymns/brikhu-yawmakh",
    ),
    shuraya: h(
      "Ēvāreḵ lmaryā bḵōlzvan",
      "ܐܹܒܲܪܸܟ݂ ܠܡܵܪܝܵܐ ܒܟ݂ܠܙܒܲܢ",
      "ഏവാറെക്̱ ല്‌മറ്‌യാ ബ്‌കോ̱ൽസ്‌വൻ",
    ),
    page: { letters: "ܬܨܘ", number: 496, book: "ferial", bonnPage: 517 },
  },
  {
    num: 49,
    reshQala: h("Pṯaḥ lan", "ܦܬܲܚ ܠܲܢ", "പ്‌സഹ് ലൻ", "/hymns/ptahlan-maran"),
    sample: h(
      "Mannū sāpēq ʿāvōdan",
      "ܡܲܢܘܼ ܣܵܦܹܩ ܥܵܒ݂ܘܿܕܲܢ",
      "മന്നൂ സാപേക്ക് ആവോദൻ",
      "/hymns/mannu-sapeq",
    ),
    shuraya: h(
      "Mannū neshtāʿe tedmrāṯē dmaryā",
      "ܡܲܢܘܼ ܢܸܫܬܲܥܸܐ ܬܸܕ݂ܡܪ̈ܵܬܹܗ ܕܡܵܪܝܵܐ",
      "മന്നൂ നെശ്‌താഎ തെദ്‌മ്‌റാസേ ദ്‌മറ്‌യാ",
    ),
    page: { letters: "ܬܝܐ", number: 411, book: "ferial", bonnPage: 420 },
  },
  {
    num: 50,
    reshQala: h(
      "Ṣlīvāḵ amleḵ",
      "ܨܠܝܼܒ݂ܵܟ݂ ܐܲܡܠܸܟ݂",
      "സ്ലീവാക്̱ അമ്‌ലെക്̱",
      "/hymns/sliwakh-amlekh",
    ),
    sample: h(
      "Sahdē waytōn tangārē",
      "ܣܵܗܕܹ̈ܐ ܗ̤ܘܲܝܬ݁ܘܿܢ ܬܲܓܵܪܹ̈ܐ",
      "സഹ്‌ദേ വൈത്തോൻ തങ്കാറേ",
      "/hymns/sahde-waython-thangare",
    ),
    shuraya: h(
      "Shambaḥ zandīqē lmaryā",
      "ܫܲܒܲܚܘ ܙܲܕ݁ܝܼܩܹ̈ܐ ܠܡܵܪܝܵܐ",
      "ശമ്പഹ് സന്ദീക്കേ ല്‌മറ്‌യാ",
    ),
    page: { letters: "ܬܟܗ", number: 425, book: "ferial", bonnPage: 436 },
  },
  {
    num: 51,
    reshQala: h(
      "Rēsh Ḥaylāwāṯā",
      "ܪܹܫ ܚܲܝܠܵܘ̈ܵܬ݂ܵܐ",
      "റേശ് ഹൈലാവാസാ",
      "/hymns/resh-haylawathe",
    ),
    sample: h("Āvūn zahyā w'qandīshā", "ܐܲܒ݂ܘܼܢ ܙܲܗܝܵܐ ܘܩܲܕܝܼܫܵܐ", "ആവൂൻ സഹ്‌യാ ഉകന്ദീശാ"),
    shuraya: h(
      "Āḥōd zaynā w'sakrā w'qūm bʿudrān",
      "ܐܲܚܘܿܕ݂ ܙܲܝܢܵܐ ܘܣܲܟ݁ܪܵܐ ܘܩܘܼܡ ܒܥܘܼܕ݂ܪܵܢܝ",
      "ആഹോദ് സൈനാ ഉസക്‌റാ ഉകൂം ബ്‌ഉദ്‌റാൻ",
    ),
    page: { letters: "ܪܠܐ", number: 231, book: "feasts", bonnPage: 231 },
  },
  {
    num: 52,
    reshQala: h("Rēsh qālā", "ܪܹܫ ܩܵܠܵܐ", "റേശ് കാലാ"),
    sample: h(
      "Bāʿēnan mennāḵ Māran w'meṯkashpīnan",
      "ܒܵܥܹܝܢܲܢ ܡܸܢܵܟ݂ ܡܵܪܲܢ ܘܡܸܬ݂ܟܲܫܦܝܼܢܲܢ",
      "ബാഏനൻ മെന്നാക്̱ മാറൻ ഉമെസ്‌കശ്‌പീനൻ",
      "/hymns/baeynan-mennakh-maran",
    ),
    shuraya: h("Maryā shmaʿ ṣlōṯ", "ܡܵܪܝܵܐ ܫܡܲܥ ܨܠܘܿܬ݂ܝ", "മറ്‌യാ ശ്‌മാ സ്ലോസ്"),
    page: { letters: "ܬܘ", number: 406, book: "ferial", bonnPage: 414 },
  },
  {
    num: 53,
    ditto: true,
    reshQala: h("Rēsh qālā", "ܪܹܫ ܩܵܠܵܐ", "റേശ് കാലാ"),
    sample: h(
      "Tḥēṯ kenpē daṣlāwāṯēḵ",
      "ܬܚܹܝܬ݂ ܟܸܢܦܹ̈ܝܗ̇ ܕܲܨ̈ܠܵܘܵܬ݂ܹܟ݂ܝ",
      "ത്‌ഹേസ് കെൻപേ ദസ്ലാവാസേക്̱",
      "/hymns/theth-kenpe",
    ),
    shuraya: h(
      "Sattarayn min ʿawlē dvīshā",
      "ܣܲܬܪܲܝܢܝ ܡ̣ܢ ܥܵܘܠܹܗ ܕܒ݂ܝܼܫܵܐ",
      "സത്തറൈൻ മിൻ ഔലേ ദ്‌വീശാ",
    ),
    page: { letters: "ܠܙ", book: "ferial", bonnPage: 449 },
  },
  {
    num: 54,
    ditto: true,
    reshQala: h("Rēsh qālā", "ܪܹܫ ܩܵܠܵܐ", "റേശ് കാലാ"),
    sample: h(
      "Mshiḥā lā tahme",
      "ܡܫܝܼܚܵܐ ܠܵܐ ܬܲܗܡܸܐ",
      "മ്‌ശിഹാ ലാ തഹ്‌മെ",
      "/hymns/mshiha-la-tahme",
    ),
    shuraya: h("Min ʿĀlam", "ܡ̣ܢ ܥܵܠܲܡ", "മിൻ ആലം"),
    page: { letters: "ܫܝܓ", number: 313, book: "ferial", bonnPage: 315 },
  },
  {
    num: 55,
    ditto: true,
    reshQala: h("Rēsh qālā", "ܪܹܫ ܩܵܠܵܐ", "റേശ് കാലാ"),
    sample: h(
      "Lzandīqē lā qrayt laṯyāvūṯā",
      "ܠܙܲܕ݁ܝܼܩܹ̈ܐ ܠܵܐ ܩܪܲܝܬ݁ ܠܲܬ݂ܝܵܒ݂ܘܼܬ݂ܵܐ",
      "ല്‌സന്ദീക്കേ ലാ ക്‌റൈത്ത് ലസ്‌യാവൂസാ",
      "/hymns/lzandiqe-la-qrayt",
    ),
    shuraya: h(
      "Zandīqat Maryā w'ṭāv trīṣīn",
      "ܙܲܕ݁ܝܼܩܲܬ݁ ܡܵܪܝܵܐ ܘܛܵܒ݂ ܬܪܝܼܨܝܼܢ",
      "സന്ദീക്കത്ത് മറ്‌യാ ഉതാവ് ത്‌റീസീൻ",
    ),
    page: { letters: "ܬܥܒ", number: 472, book: "ferial", bonnPage: 489 },
  },
  {
    num: 56,
    reshQala: h("Shūrāyā", "ܫܘܼܪܵܝܵܗ̇", "ശൂറായാ"),
    sample: h(
      "Byad bāʿūṯēḵ naḵpṯā Maryam shaynā",
      "ܒܝܲܕ݂ ܒܵܥܘܼܬ݂ܹܟ݂ܝ ܢܲܟ݂ܦܬ݂ܵܐ ܡܲܪܝܲܡ ܫܲܝܢܵܐ",
      "ബ്‌യദ് ബാഊസേക്̱ നക്̱‌പ്‌സാ മറ്‌യം ശൈനാ",
    ),
    shuraya: h("Shuvḥā lāvā w'lavrā", "ܫܘܼܒ݂ܚܵܐ ܠܐܲܒ݂ܵܐ ܘܠܲܒ݂ܪܵܐ", "ശുവ്‌ഹാ ലാവാ ഉലവ്‌റാ"),
    page: { letters: "ܥܗ", number: 75, book: "feasts", bonnPage: 75 },
  },
  {
    num: 57,
    reshQala: h(
      "Shlīḥē Qandīshē",
      "ܫܠܝܼܚܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ",
      "ശ്ലീഹേ കന്ദീശേ",
      "/hymns/shlihe-qandishe",
    ),
    sample: h(
      "Tāw māyōṯē nawde wanshambaḥ",
      "ܬܵܘ ܡܵܝܘܿܬܹ̈ܐ ܢܵܘܕܸܐ ܘܲܢܫܲܒܲܚ",
      "താവ് മായോസേ നൗദെ വന്‌ശമ്പഹ്",
      "/hymns/nawde-wnesgod-le",
    ),
    shuraya: h("Tāw nshambaḥ lmaryā", "ܬܵܘ ܢܫܲܒܲܚ ܠܡܵܪܝܵܐ", "താവ് ന്‌ശമ്പഹ് ല്‌മറ്‌യാ"),
    page: { letters: "ܬܨܚ", number: 498, book: "ferial", bonnPage: 519 },
  },
  {
    num: 58,
    reshQala: h(
      "Shlīḥē Kēpā",
      "ܫܠܝܼܚܹ̈ܐ ܟܹܐܦܵܐ",
      "ശ്ലീഹേ കേപ്പാ",
      "/hymns/shlihe-keppa",
    ),
    sample: h(
      "Maryam bṯultā qandīshtā",
      "ܡܲܪܝܲܡ ܒܬ݂ܘܼܠܬܵܐ ܩܲܕ݁ܝܼܫܬܵܐ",
      "മറ്‌യം ബ്‌സുൽത്താ കന്ദീശ്‌ത്താ",
      "/hymns/maryam-bsultha-qandishtha",
    ),
    shuraya: h(
      "Meṭṭōl dhūyū mārēḵ sgōd lē",
      "ܡܸܛܠ ܕܗܘܼܝܘܼ ܡܵܪܹܟ݂ܝ ܣܓ݂ܘܿܕ݂ܝ ܠܹܗ",
      "മെത്തോൽ ദ്‌ഹൂയൂ മാറേക്̱ സ്‌ഗോദ് ലേ",
    ),
    page: { letters: "ܬܢܓ", number: 453, book: "ferial", bonnPage: 468 },
  },
  {
    num: 59,
    reshQala: h(
      "Shlāmā w'shaynā",
      "ܫܠܵܡܵܐ ܘܫܲܝܢܵܐ",
      "ശ്‌ലാമാ ഉശൈനാ",
      "/hymns/shlam-wshayna",
    ),
    sample: h(
      "Maryā Kolhōn Ḥawbay",
      "ܡܵܪܝܵܐ ܟܠܗܘܿܢ ܚܵܘܒܲܝ̈",
      "മറ്‌യാ കൊല്‌ഹോൻ ഹൗബയ്",
      "/hymns/marya-kolhon-hawbay",
    ),
    shuraya: h("Eṯkarkūn w'ḥadrūn", "ܐܸܬ݂ܟܲܪܟ݁ܘܼܢܝ ܘܚܲܕ݂ܪܘܼܢܝ", "എസ്‌കർക്കൂൻ ഉഹദ്‌റൂൻ"),
    page: { letters: "ܬܥܛ", number: 479, book: "ferial", bonnPage: 497 },
  },
  {
    num: 60,
    reshQala: h(
      "Shlāmā Nesge Lāḵ",
      "ܫܠܵܡܵܐ ܢܸܣܓܸ݁ܐ ܠܵܟ݂",
      "ശ്‌ലാമാ നെസ്‌ഗെ ലാക്̱",
      "/hymns/shlama-nesge-lakh",
    ),
    sample: h(
      "Sahdē Qandīshē ṣallāw ʿal shaynā",
      "ܣܵܗܕܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ ܨܲܠܵܘ ܥܲܠ ܫܲܝܢܵܐ",
      "സഹ്‌ദേ കന്ദീശേ സല്ലാവ് അൽ ശൈനാ",
      "/hymns/sahde-qandishe-sallaw-al-shayna",
    ),
    shuraya: h(
      "Shambaḥ zandīqē lmaryā",
      "ܫܲܒܲܚܘ ܙܲܕ݁ܝܼܩܹ̈ܐ ܠܡܵܪܝܵܐ",
      "ശമ്പഹ് സന്ദീക്കേ ല്‌മറ്‌യാ",
    ),
    page: { letters: "ܫܦܙ", number: 387, book: "ferial", bonnPage: 394 },
  },
  {
    num: 61,
    reshQala: h(
      "Shlāmā lsahdē",
      "ܫܠܵܡܵܐ ܠܣܵܗܕܹ̈ܐ",
      "ശ്‌ലാമാ ല്‌സഹ്‌ദേ",
      "/hymns/shlama-lsahde-walgarmayhon-iqara",
    ),
    sample: h(
      "Ṣlīvā dāḥīd larbaʿpenyān",
      "ܨܠܝܼܒ݂ܵܐ ܕܐܲܚܝܼܕ݂ ܠܐܲܪ̈ܒܲܥܦܸܢܝܵܢ",
      "സ്ലീവാ ദാഹീദ് ലർബാപെന്‌യാൻ",
      "/hymns/sliwa-dahid",
    ),
    shuraya: h(
      "Min sawpē lsawpē darʿā",
      "ܡ̣ܢ ܣܵܘ̈ܦܹܝܗ̇ ܠܣܵܘ̈ܦܹܝܗ̇ ܕܐܲܪܥܵܐ",
      "മിൻ സൗപേ ല്‌സൗപേ ദറ്‌ആ",
    ),
    page: { letters: "ܥܟܚ", book: "ferial", bonnPage: 549 },
  },
  {
    num: 62,
    reshQala: h(
      "Shlīḥē Qandīshē Lvīshay",
      "ܫܠܝܼܚܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ ܠܒ݂ܝܼܫܲܝ̈",
      "ശ്ലീഹേ കന്ദീശേ ല്‌വീശയ്",
      "/hymns/sahde-qandishe-lwishay-nuhra",
    ),
    sample: h(
      "Sahdē Qandīshē Lvīshay nuhrā",
      "ܣܵܗܕܹ̈ܐ ܩܲܕܝܼܫܹ̈ܐ ܠܒ݂ܝܼܫܲܝ̈ ܢܘܼܗܪܵܐ",
      "സഹ്‌ദേ കന്ദീശേ ല്‌വീശയ് നുഹ്‌റാ",
      "/hymns/sahde-qandishe-lwishay-nuhra",
    ),
    shuraya: h(
      "Bḵollā arʿā nepqaṯ svarṯhōn",
      "ܒܟ݂ܠܵܗ̇ ܐܲܪܥܵܐ ܢܸܦܩܲܬ݀ ܣܒܲܪܬ݂ܗܘܿܢ",
      "ബ്‌കൊ̱ല്ലാ അറ്‌ആ നെപ്‌കസ് സ്‌വർസ്‌ഹോൻ",
    ),
    page: { letters: "ܢܠܐ", number: 531, book: "ferial", bonnPage: 556 },
  },
  {
    num: 63,
    reshQala: h(
      "Talmīdāw damshiḥā",
      "ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܕܲܡܫܝܼܚܵܐ",
      "തൽമീദാവ് ദമ്‌ശിഹാ",
      "/hymns/thalmidaw-damshiha",
    ),
    sample: h(
      "Ālāhā mraḥmānā ḥūs ʿal ʿammāḵ",
      "ܐܲܠܵܗܵܐ ܡܪܲܚܡܵܢܵܐ ܚܘܼܣ ܥܲܠ ܥܲܡܵܟ݂",
      "ആലാഹാ മ്‌റഹ്‌മാനാ ഹൂസ് അൽ അമ്മാക്̱",
      "/hymns/alaha-mrahmana",
    ),
    shuraya: h("Nēmar kollē", "ܢܹܐܡܲܪ ܟܠܹܗ", "നേമർ കൊല്ലേ"),
    page: { letters: "ܫܨܙ", number: 397, book: "ferial", bonnPage: 406 },
  },
];
