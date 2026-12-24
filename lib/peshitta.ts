import { numberToSyriac } from "@/lib/utils/syriacNumerals";

/** The script in which names of books and numbers are shown */
export type NameLang = "syr" | "en" | "ml";

export interface PeshittaBook {
  slug: string;
  chapters: number;
  /** Syriac names as in the titles of the Mosul edition. These are printed without vowels; the vowels are those the words have in its text, or in the hymns */
  syr: string;
  /**
   * The Syriac name in Latin letters, in the Malabar pronunciation, the whole of it (Qadmāyā, not 1). Phonetic, as in the
   * Latin lines of Matthew: long vowels ā ē ī ō ū, soft Taw ṯ, soft Kap ḵ, soft Beth v, ḥ ṭ ṣ q ʿ
   */
  translit: string;
  en: string;
  /** Malayalam names as in the edition of Fr. Andumalil, in today's spelling; in the Old Testament as in that of Fr. Uppani */
  ml: string;
}

/** Without vowels and points, as people search */
export const bareSyriac = (text: string) =>
  text.replace(/[\u0300-\u036f\u0730-\u074a]/g, "");

/** Title of the whole. The Malayalam is the title of Fr. Uppani's Bible, പ്ശീത്താ ബൈബിൾ, with the name of Mosul */
export const peshittaTitle: Record<NameLang, string> = {
  syr: "ܦܫܝܼܛܬܵܐ ܕܡܵܘܨܸܠ",
  en: "Mosul Peshitta",
  ml: "മൊസൂൾ പ്ശീത്താ ബൈബിൾ",
};

/** The books of volumes 1 and 2 of the Mosul edition, in its order */
const oldTestament: PeshittaBook[] = [
  {
    slug: "genesis",
    chapters: 50,
    syr: "ܒܪܝܼܬ݂ܵܐ",
    translit: "Brīṯā",
    en: "Genesis",
    ml: "സൃഷ്ടി",
  },
  {
    slug: "exodus",
    chapters: 40,
    syr: "ܡܲܦܩܵܢܵܐ",
    translit: "Mapqānā",
    en: "Exodus",
    ml: "പുറപ്പാട്",
  },
  {
    slug: "leviticus",
    chapters: 27,
    syr: "ܟܵܗܢܹ̈ܐ",
    translit: "Kahnē",
    en: "Leviticus",
    ml: "ആചാര്യന്മാർ",
  },
  {
    slug: "numbers",
    chapters: 36,
    syr: "ܡܸܢܝܵܢܵܐ",
    translit: "Menyānā",
    en: "Numbers",
    ml: "സംഖ്യ",
  },
  {
    slug: "deuteronomy",
    chapters: 34,
    syr: "ܬܸܢܝܵܢ ܢܵܡܘܿܣܵܐ",
    translit: "Tenyān Nāmōsā",
    en: "Deuteronomy",
    ml: "നിയമാവർത്തനം",
  },
  {
    slug: "joshua",
    chapters: 24,
    syr: "ܝܼܫܘܿܥ ܒܲܪܢܘܿܢ",
    translit: "Īshōʿ Barnōn",
    en: "Joshua",
    ml: "ഈശോബർനോൻ",
  },
  {
    slug: "judges",
    chapters: 21,
    syr: "ܕܲܝܵܢܹ̈ܐ",
    translit: "Dayyānē",
    en: "Judges",
    ml: "ന്യായാധിപന്മാർ",
  },
  {
    slug: "ruth",
    chapters: 4,
    syr: "ܪܥܘܿܬ݂",
    translit: "Rʿōṯ",
    en: "Ruth",
    ml: "റഓസ്",
  },
  {
    slug: "1samuel",
    chapters: 31,
    syr: "ܫܡܘܼܐܹܝܠ ܩܲܕ݂ܡܵܝܵܐ",
    translit: "Shmūēl Qadmāyā",
    en: "1 Samuel",
    ml: "1 ശ്മൂയേൽ",
  },
  {
    slug: "2samuel",
    chapters: 24,
    syr: "ܫܡܘܼܐܹܝܠ ܕܲܬ݂ܪܹܝܢ",
    translit: "Shmūēl Daṯrēn",
    en: "2 Samuel",
    ml: "2 ശ്മൂയേൽ",
  },
  {
    slug: "1kings",
    chapters: 22,
    syr: "ܡܲܠ̈ܟܹ݁ܐ ܩܲܕ݂ܡܵܝܵܐ",
    translit: "Malkē Qadmāyā",
    en: "1 Kings",
    ml: "1 രാജാക്കന്മാർ",
  },
  {
    slug: "2kings",
    chapters: 25,
    syr: "ܡܲܠ̈ܟܹ݁ܐ ܕܲܬ݂ܪܹܝܢ",
    translit: "Malkē Daṯrēn",
    en: "2 Kings",
    ml: "2 രാജാക്കന്മാർ",
  },
  {
    slug: "1chronicles",
    chapters: 29,
    syr: "ܒܸܪܝܵܡܹܝܢ ܩܲܕ݂ܡܵܝܵܐ",
    translit: "Beryāmēn Qadmāyā",
    en: "1 Chronicles",
    ml: "1 ദിനവൃത്താന്തം",
  },
  {
    slug: "2chronicles",
    chapters: 36,
    syr: "ܒܸܪܝܵܡܹܝܢ ܕܲܬ݂ܪܹܝܢ",
    translit: "Beryāmēn Daṯrēn",
    en: "2 Chronicles",
    ml: "2 ദിനവൃത്താന്തം",
  },
  {
    slug: "ezra",
    chapters: 10,
    syr: "ܥܲܙܪܵܐ",
    translit: "ʿAzrā",
    en: "Ezra",
    ml: "അസ്രാ",
  },
  {
    slug: "nehemiah",
    chapters: 13,
    syr: "ܢܚܲܡܝܵܐ",
    translit: "Nḥamyā",
    en: "Nehemiah",
    ml: "നെഹമിയാ",
  },
  {
    slug: "tobit",
    chapters: 14,
    syr: "ܛܘܿܒ݁ܝܼܛ",
    translit: "Ṭōbīṭ",
    en: "Tobit",
    ml: "ഥോബീത്ത്",
  },
  {
    slug: "judith",
    chapters: 16,
    syr: "ܝܼܗܘܼܕ݂ܝܼܬ݂",
    translit: "Īhūdīṯ",
    en: "Judith",
    ml: "ഈഹൂദിസ്",
  },
  {
    slug: "esther",
    chapters: 16,
    syr: "ܐܸܣܬܹ݁ܝܪ",
    translit: "Estēr",
    en: "Esther",
    ml: "എസ്തേർ",
  },
  {
    slug: "job",
    chapters: 42,
    syr: "ܐܝܼܘܿܒ݂",
    translit: "Iyōv",
    en: "Job",
    ml: "ഇയോബ്",
  },
  {
    slug: "psalms",
    chapters: 150,
    syr: "ܡܲܙܡܘܿܪܹ̈ܐ",
    translit: "Mazmōrē",
    en: "Psalms",
    ml: "സങ്കീർത്തനങ്ങൾ",
  },
  {
    slug: "proverbs",
    chapters: 31,
    syr: "ܡܲܬ݂ܠܹ̈ܐ",
    translit: "Maṯlē",
    en: "Proverbs",
    ml: "സുഭാഷിതങ്ങൾ",
  },
  {
    slug: "ecclesiastes",
    chapters: 12,
    syr: "ܩܘܿܗܠܲܬ݂",
    translit: "Qohlaṯ",
    en: "Ecclesiastes",
    ml: "ഖോഹലത്",
  },
  {
    slug: "song",
    chapters: 8,
    syr: "ܬܸܫܒ݁ܚܲܬ݂ ܬܸܫ̈ܒ݁ܚܵܬ݂ܵܐ",
    translit: "Teshbḥaṯ Teshbḥāṯā",
    en: "Song of Songs",
    ml: "ഉത്തമഗീതം",
  },
  {
    slug: "wisdom",
    chapters: 19,
    syr: "ܚܸܟ݂ܡ݈ܬ݂ܵܐ ܪܲܒ݁ܬ݂ܵܐ",
    translit: "Ḥeḵmṯā Rabṯā",
    en: "Wisdom",
    ml: "സുജ്ഞാനം",
  },
  {
    slug: "sirach",
    chapters: 51,
    syr: "ܝܼܫܘܿܥ ܒܲܪ ܣܝܼܪܵܐ",
    translit: "Īshōʿ Bar Sīrā",
    en: "Sirach",
    ml: "ഈശോ ബർസീറാ",
  },
  {
    slug: "isaiah",
    chapters: 66,
    syr: "ܐܹܫܲܥܝܵܐ",
    translit: "Ēshaʿyā",
    en: "Isaiah",
    ml: "ഏശായാ",
  },
  {
    slug: "jeremiah",
    chapters: 52,
    syr: "ܐܹܪܲܡܝܵܐ",
    translit: "Ēramyā",
    en: "Jeremiah",
    ml: "ഏറമ്യാ",
  },
  {
    slug: "lamentations",
    chapters: 5,
    syr: "ܐܘܿܠ̈ܝܵܬ݂ܵܐ ܕܐܹܪܲܡܝܵܐ",
    translit: "Olyāṯā d'Ēramyā",
    en: "Lamentations",
    ml: "വിലാപങ്ങൾ",
  },
  {
    slug: "letter-of-jeremiah",
    chapters: 1,
    syr: "ܐܸܓܲܪܬܵܐ ܕܐܹܪܲܡܝܵܐ",
    translit: "Engartā d'Ēramyā",
    en: "Letter of Jeremiah",
    ml: "ഏറമ്യായുടെ ലേഖനം",
  },
  {
    slug: "letter-of-baruch",
    chapters: 1,
    syr: "ܐܸܓܲܪܬܵܐ ܕܒ݂ܵܪܘܿܟ",
    translit: "Engartā d'Vārōḵ",
    en: "1 Baruch",
    ml: "ബാറോക്കിന്റെ ലേഖനം",
  },
  {
    slug: "2letter-of-baruch",
    chapters: 5,
    syr: "ܐܸܓܲܪܬܵܐ ܕܬܲܪܬܹ݁ܝܢ ܕܒ݂ܵܪܘܿܟ",
    translit: "Engartā d'Ṯartēn d'Vārōḵ",
    en: "2 Baruch",
    ml: "ബാറോക്കിന്റെ രണ്ടാം ലേഖനം",
  },
  {
    slug: "ezekiel",
    chapters: 48,
    syr: "ܚܲܙܩܝܼܐܹܝܠ",
    translit: "Ḥazqiēl",
    en: "Ezekiel",
    ml: "ഹസ്ഖിയേൽ",
  },
  {
    slug: "daniel",
    chapters: 14,
    syr: "ܕܵܢܝܼܐܹܝܠ",
    translit: "Dāniēl",
    en: "Daniel",
    ml: "ദാനിയേൽ",
  },
  {
    slug: "hosea",
    chapters: 14,
    syr: "ܗܘܿܫܵܥ",
    translit: "Hōshāʿ",
    en: "Hosea",
    ml: "ഹോശാ",
  },
  {
    slug: "joel",
    chapters: 3,
    syr: "ܝܘܼܐܹܝܠ",
    translit: "Yūēl",
    en: "Joel",
    ml: "യൂയേൽ",
  },
  {
    slug: "amos",
    chapters: 9,
    syr: "ܥܵܡܘܿܣ",
    translit: "ʿĀmōs",
    en: "Amos",
    ml: "ആമോസ്",
  },
  {
    slug: "obadiah",
    chapters: 1,
    syr: "ܥܘܿܒܲܕ݂ܝܵܐ",
    translit: "ʿŌbadyā",
    en: "Obadiah",
    ml: "ഒബദിയാ",
  },
  {
    slug: "jonah",
    chapters: 4,
    syr: "ܝܵܘܢܵܢ",
    translit: "Yawnān",
    en: "Jonah",
    ml: "യൗനാൻ",
  },
  {
    slug: "micah",
    chapters: 7,
    syr: "ܡܝܼܟ݂ܵܐ",
    translit: "Mīḵā",
    en: "Micah",
    ml: "മീകാ",
  },
  {
    slug: "nahum",
    chapters: 3,
    syr: "ܢܵܚܘܿܡ",
    translit: "Nāḥōm",
    en: "Nahum",
    ml: "നാഹോം",
  },
  {
    slug: "habakkuk",
    chapters: 3,
    syr: "ܚܲܒ݂ܩܘܿܩ",
    translit: "Ḥavqōq",
    en: "Habakkuk",
    ml: "ഹവ്ഖോക്ക്",
  },
  {
    slug: "zephaniah",
    chapters: 3,
    syr: "ܨܦܲܢܝܵܐ",
    translit: "Ṣpanyā",
    en: "Zephaniah",
    ml: "സ്പനിയാ",
  },
  {
    slug: "haggai",
    chapters: 2,
    syr: "ܚܲܓ݁ܝܼ",
    translit: "Ḥaggī",
    en: "Haggai",
    ml: "ഹഗ്ഗി",
  },
  {
    slug: "zechariah",
    chapters: 14,
    syr: "ܙܟܲܪܝܵܐ",
    translit: "Zkaryā",
    en: "Zechariah",
    ml: "സ്കറിയാ",
  },
  {
    slug: "malachi",
    chapters: 4,
    syr: "ܡܲܠܲܐܟ݂ܝܼ",
    translit: "Mālāḵī",
    en: "Malachi",
    ml: "മാലാകി",
  },
  {
    slug: "1maccabees",
    chapters: 16,
    syr: "ܡܲܩ̈ܒ݂ܵܝܹܐ ܩܲܕ݂ܡܵܝܵܐ",
    translit: "Maqvāyē Qadmāyā",
    en: "1 Maccabees",
    ml: "1 മഖ്ബായർ",
  },
  {
    slug: "2maccabees",
    chapters: 15,
    syr: "ܡܲܩ̈ܒ݂ܵܝܹܐ ܕܲܬ݂ܪܹܝܢ",
    translit: "Maqvāyē Daṯrēn",
    en: "2 Maccabees",
    ml: "2 മഖ്ബായർ",
  },
];

/** Volume 3 */
const newTestament: PeshittaBook[] = [
  {
    slug: "matthew",
    chapters: 28,
    syr: "ܡܲܬܲܝ",
    translit: "Mattāy",
    en: "Matthew",
    ml: "മത്തായി",
  },
  {
    slug: "mark",
    chapters: 16,
    syr: "ܡܲܪܩܘܿܣ",
    translit: "Marqōs",
    en: "Mark",
    ml: "മർക്കോസ്",
  },
  {
    slug: "luke",
    chapters: 24,
    syr: "ܠܘܼܩܵܐ",
    translit: "Lūqā",
    en: "Luke",
    ml: "ലൂക്കാ",
  },
  {
    slug: "john",
    chapters: 21,
    syr: "ܝܘܿܚܲܢܵܢ",
    translit: "Yōḥannān",
    en: "John",
    ml: "യോഹന്നാൻ",
  },
  {
    slug: "acts",
    chapters: 28,
    syr: "ܦܪܲܟ݁ܣܝܼܣ ܕܲܫܠܝܼܚܹ̈ܐ",
    translit: "Praksīs Dashlīḥē",
    en: "Acts of the Apostles",
    ml: "ശ്ലീഹന്മാരുടെ നടപടി",
  },
  {
    slug: "romans",
    chapters: 16,
    syr: "ܪ̈ܗ݇ܘܿܡܵܝܹܐ",
    translit: "Rōmāyē",
    en: "Romans",
    ml: "റോമാക്കാർക്ക്",
  },
  {
    slug: "1corinthians",
    chapters: 16,
    syr: "ܩܘܿܪ̈ܲܢܬܵܝܹܐ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "Qōrantāyē Qadmāytā",
    en: "1 Corinthians",
    ml: "1 കോറന്തോസ്",
  },
  {
    slug: "2corinthians",
    chapters: 13,
    syr: "ܩܘܿܪ̈ܲܢܬܵܝܹܐ ܬܪܲܝܵܢܝܼܬ݂ܵܐ",
    translit: "Qōrantāyē Trayyānīṯā",
    en: "2 Corinthians",
    ml: "2 കോറന്തോസ്",
  },
  {
    slug: "galatians",
    chapters: 6,
    syr: "ܓܵܠܵܛܵܝܹ̈ܐ",
    translit: "Gālāṭāyē",
    en: "Galatians",
    ml: "ഗാലാത്തിയാ",
  },
  {
    slug: "ephesians",
    chapters: 6,
    syr: "ܐܲܦܸܣܵܝܹ̈ܐ",
    translit: "Appesāyē",
    en: "Ephesians",
    ml: "അപ്പെസോസ്",
  },
  {
    slug: "philippians",
    chapters: 4,
    syr: "ܦܝܼܠܝܼܦܸܣܵܝܹ̈ܐ",
    translit: "Pīlippesāyē",
    en: "Philippians",
    ml: "പീലിപ്പോസ്",
  },
  {
    slug: "colossians",
    chapters: 4,
    syr: "ܩܘܿܠܸܣܵܝܹ̈ܐ",
    translit: "Qōlesāyē",
    en: "Colossians",
    ml: "കൊലെസോസ്",
  },
  {
    slug: "1thessalonians",
    chapters: 5,
    syr: "ܬܸܣܵܠܘܿܢܝܼܩܵܝܹ̈ܐ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "Tesālōnīqāyē Qadmāytā",
    en: "1 Thessalonians",
    ml: "1 തെസാലോനിക്കേ",
  },
  {
    slug: "2thessalonians",
    chapters: 3,
    syr: "ܬܸܣܵܠܘܿܢܝܼܩܵܝܹ̈ܐ ܕܬܲܪܬܹ݁ܝܢ",
    translit: "Tesālōnīqāyē d'Ṯartēn",
    en: "2 Thessalonians",
    ml: "2 തെസാലോനിക്കേ",
  },
  {
    slug: "1timothy",
    chapters: 6,
    syr: "ܛܝܼܡܵܬܹܐܘܿܣ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "Ṭīmāttēōs Qadmāytā",
    en: "1 Timothy",
    ml: "1 തിമാത്തേയോസ്",
  },
  {
    slug: "2timothy",
    chapters: 4,
    syr: "ܛܝܼܡܵܬܹܐܘܿܣ ܕܬܲܪܬܹ݁ܝܢ",
    translit: "Ṭīmāttēōs d'Ṯartēn",
    en: "2 Timothy",
    ml: "2 തിമാത്തേയോസ്",
  },
  {
    slug: "titus",
    chapters: 3,
    syr: "ܛܸܛܘܿܣ",
    translit: "Ṭeṭṭōs",
    en: "Titus",
    ml: "തെത്തോസ്",
  },
  {
    slug: "philemon",
    chapters: 1,
    syr: "ܦܝܼܠܝܼܡܘܿܢ",
    translit: "Pīlīmōn",
    en: "Philemon",
    ml: "പീലിമോൻ",
  },
  {
    slug: "hebrews",
    chapters: 13,
    syr: "ܥܸܒ݂ܪ̈ܵܝܹܐ",
    translit: "ʿEvrāyē",
    en: "Hebrews",
    ml: "എബ്രായക്കാർക്ക്",
  },
  {
    slug: "james",
    chapters: 5,
    syr: "ܝܲܥܩܘܿܒ݂",
    translit: "Yaʿqōv",
    en: "James",
    ml: "യാക്കോബ്",
  },
  {
    slug: "1peter",
    chapters: 5,
    syr: "ܦܲܛܪܘܿܣ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "Paṭrōs Qadmāytā",
    en: "1 Peter",
    ml: "1 പത്രോസ്",
  },
  {
    slug: "2peter",
    chapters: 3,
    syr: "ܦܲܛܪܘܿܣ ܬܪܲܝܵܢܝܼܬ݂ܵܐ",
    translit: "Paṭrōs Trayyānīṯā",
    en: "2 Peter",
    ml: "2 പത്രോസ്",
  },
  {
    slug: "1john",
    chapters: 5,
    syr: "ܝܘܿܚܲܢܵܢ ܩܲܕ݂ܡܵܝܬܵܐ",
    translit: "Yōḥannān Qadmāytā",
    en: "1 John",
    ml: "1 യോഹന്നാൻ",
  },
  {
    slug: "2john",
    chapters: 1,
    syr: "ܝܘܿܚܲܢܵܢ ܕܬܲܪܬܹ݁ܝܢ",
    translit: "Yōḥannān d'Ṯartēn",
    en: "2 John",
    ml: "2 യോഹന്നാൻ",
  },
  {
    slug: "3john",
    chapters: 1,
    syr: "ܝܘܿܚܲܢܵܢ ܕܲܬ݂ܠܵܬ݂",
    translit: "Yōḥannān Daṯlāṯ",
    en: "3 John",
    ml: "3 യോഹന്നാൻ",
  },
  {
    slug: "jude",
    chapters: 1,
    syr: "ܝܼܗܘܼܕ݂ܵܐ",
    translit: "Īhūdā",
    en: "Jude",
    ml: "യൂദാ",
  },
  {
    slug: "revelation",
    chapters: 22,
    syr: "ܓܸܠܝܵܢܵܐ",
    translit: "Gelyānā",
    en: "Revelation",
    ml: "വെളിപാട്",
  },
];

/** The two parts of the Bible, with their names */
export const testaments: {
  id: string;
  name: Record<NameLang, string>;
  books: PeshittaBook[];
}[] = [
  {
    id: "old-testament",
    name: {
      syr: "ܕܝܵܬܹܩܹܐ ܥܲܬ݁ܝܼܩܬܵܐ",
      en: "Old Testament",
      ml: "പഴയനിയമം",
    },
    books: oldTestament,
  },
  {
    id: "new-testament",
    name: { syr: "ܕܝܵܬܹܩܹܐ ܚܕܲܬܵܐ", en: "New Testament", ml: "പുതിയനിയമം" },
    books: newTestament,
  },
];

export const peshittaBooks = [...oldTestament, ...newTestament];

export const isOldTestament = (slug: string) =>
  oldTestament.some((b) => b.slug === slug);

/** Name of a book, or of a chapter of it: ܡܪܩܘܣ ܐ, Marqōs 1 (Mark 1), മർക്കോസ് 1 */
export function peshittaName(
  book: PeshittaBook,
  lang: NameLang,
  chapter?: number,
): string {
  const n = chapter ? ` ${formatNumber(chapter, lang)}` : "";
  return lang === "en"
    ? `${book.translit}${n} (${book.en}${n})`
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

/** One row of the page: s Mosul Peshitta, a Mani Kathanar (Andumalil), m the same modernised (Gospels only), k Koonammakkal (Mark only), u Uppani, r the Malabar reading of the Syriac ("Malayalam\nLatin"; Matthew 1-10 so far). The Old Testament has only s and u */
export interface VerseRow {
  /** Printed above the verse in the Mosul edition: the title of a psalm, the letter of a stanza; one below the other when there are two */
  h?: string;
  s?: VerseText[];
  a?: VerseText[];
  m?: VerseText[];
  k?: VerseText[];
  u?: VerseText[];
  r?: VerseText[];
}

/** Number of the first verse of a row */
export const firstVerse = (row: VerseRow) =>
  Math.min(
    ...(["s", "a", "m", "k", "u", "r"] as const).flatMap(
      (c) => row[c]?.[0][0] ?? [],
    ),
  );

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
