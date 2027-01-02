/**
 * The full texts of the hymn Bar Maryam for the article BarMaryam.tsx.
 *
 * POEM: the Syriac and Turkic sōgīṯā, after the edition of Pritula and Zieme
 * (2019), pages 306-313; the vowel signs of the Syriac are filled in from
 * Youkhana and Bedjan. `latin` is the
 * transcription of the editors, pages 316-321.
 * YOUKHANA: the Turkic stanzas in the prayer books of Emmanuel Youkhana (2012),
 * volume 1, pages 321-324, and volume 6, pages 172-175.
 * YALDA, DENHA: Bedjan, Manuel de piété (1886), pages 459-463.
 * MALABAR: Lukas, Purātanappāṭṭukaḷ, tenth edition (2002), pages 235-236.
 * `added` marks the stanzas that are not in Bedjan, whose Syriac is put back
 * from the Malayalam letters of the print.
 * SHORT_FORM: the short form of the CD Qambel Maran.
 * `letters` is the reading according to the Malabar tradition, by the same rules
 * as in the list of qale (festalBreviaryAppendix.ts). `english` is translated
 * from the Syriac, with the version of Placid Podipara (1980) as its model.
 * The names keep their Syriac forms (Maryam, Mshiḥā, Ālāhā).
 * The `english` of the Turkic stanzas is the translation of Pritula and Zieme,
 * quoted from pages 316-321, with the names as printed.
 */

export interface TurkicStanza {
  syriac: string[];
  latin: string[];
  english: string[];
}

export interface HymnStanza {
  title?: string;
  syriac: string[];
  /** The Syriac in Malayalam letters, as it is read in Malabar. */
  letters: string[];
  /** One line for each part of the stanza. */
  english: string[];
  added?: boolean;
  turkic?: TurkicStanza;
}

export interface YoukhanaStanza {
  syriac: string[];
  /** The first three lines, letter by letter, without the words bar maryam. */
  latin: string[];
  /** Words between asterisks are set in italics. */
  note: string;
}

export const REFRAIN_LETTERS = "ബർ മറ്‌യം, ബർ മറ്‌യം, ബർ ആലാഹാ ദ്‌യെൽദസ് മറ്‌യം";

export const POEM: HymnStanza[] = [
  {
    title: "Yaldā",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ. ܒܓ݂ܵܘ ܒܹܝܬ݂ ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["എസീലെദ് ലൻ ബർ മറ്‌യം, ബ്‌ഗാവ് ബേസ് ല്‌ഹെം ബർ മറ്‌യം", "വെസ്സാവ് മ്‌ഗൂശേ ലീക്കാർ സെഗ്‌ദ്‌സേ, ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["For us was born the Son of Maryam,", "in Bethlehem, the Son of Maryam;", "and the Magi came to pay the honour of worship", "to King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܕܘܼܓ݂ܵܢܐ ܕܘܼܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܹܝܠ ܓܘܼܢ ܝܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܢܠܵܪ ܒܲܓ݁ܠܪ ܐܵܓ݂ܠܵܪ ܝܘܼܟ݂ܘܢܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓܡܝܼܫ."],
      latin: ["dugana dogmıš bar maryam", "il gün yıgmıš bar maryam", "xanlar bäglär agalar yükünmiš", "xanımız isa d-maryam dogmıš"],
      english: ["O you, who give birth! Born is the Son of Mary.", "People gathered (around) the Son of Mary.", "Khans, chiefs, and seigniors bowed down.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "Denḥā",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܢܸܚܬܲܬ݀ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["അമദ് വാ ബ്‌യൊർദ്‌നാൻ ബർ മറ്‌യം, മിൻ യോഹന്നാൻ ബർ മറ്‌യം", "ഉനെഹ്‌തസ് അലാവ് റൂഹാ ദ്‌കുദ്‌ശാ, ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was baptised in the Jordan,", "the Son of Maryam was baptised by Yōḥannān;", "and the Holy Spirit came down upon him,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܝܘܿܚܲܢܵܢ ܐܵܓ݂ܵܐ ܓܲܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܥܡܵܕ ܐܲܝܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܪܟܵܘܼܘܼܢܵܠܪܐ ܝܘܿܠ ܓܘܿܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["yohanan aga gälmiš bar maryam", "amad äylämiš bar maryam", "ärkäünlärä yol görsätmiš", "xanımız isa d-maryam dogmıš"],
      english: ["John Aga came (to) the Son of Mary", "and baptised the Son of Mary.", "He showed the Christians the way.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܐܲܪܒܥܝܼܢ ܝܵܘܡ̈ܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܝܗܝ ܠܐܵܟܹܠܩܲܪܨܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["സാം വാ ബ്‌മദ്‌ബ്‌റാ ബർ മറ്‌യം, അർബ്‌ഈൻ യൗമീൻ ബർ മറ്‌യം", "ഉശപ്പെൽ വസ്‌കായ് ലാകേ̱ൽക്കർസാ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam fasted in the desert", "for forty days, the Son of Maryam;", "and he cast down and conquered the devil,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܜܠܵܝܵܐ ܓܲܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܝܼܪܟ݂ ܓܘܼܢ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܗܹܜ ܝܹܡܵܡܝܼܫ ܫܵܝܛܵܢܝܼ ܐܘܼܛܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["čölä girmiš bar maryam", "qırx gün dutmıš bar maryam", "hič yimämiš šäytanı utmıš", "xanımız isa d-maryam dogmıš"],
      english: ["The Son of Mary entered the desert.", "The Son of Mary kept (the fast) for forty days,", "Eating nothing, he conquered Satan.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܘܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܝ. ܠܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["റ്‌കെവ് അൽ ഈലാ ബർ മറ്‌യം, ഉഅൽ ലോറെശ്‌ലെം ബർ മറ്‌യം", "ഉകൽസൂയ് ശവ്‌റേ ബോശാനയ്, ല്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam rode on a colt", "and entered Jerusalem, the Son of Maryam;", "and the children praised with hosannas", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܩܘܼܠܵܢܵܐ ܡܝܼܢܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܘܼܕܣܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܫ ܐܘܿܓ݂ܠܵܢܠܵܪ ܐܘܿܫܲܥܢܬ݁ ܜܓ݂ܪܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["qulana minmiš bar maryam", "qudsa girmiš bar maryam", "yaš oglanlar ošʿana čagırmıš", "xanımız isa d-maryam dogmıš"],
      english: ["The Son of Mary rode on a donkey.", "The Son of Mary entered the Holy (City).", "Young boys shouted “Hosanna”.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["എക്കൽ പെസ്‌ഹാ ബർ മറ്‌യം, അം തൽമീദാവ് ബർ മറ്‌യം", "വശ്‌ലെം പഗ്‌റേ ബ്‌ലഹ്‌മാ ഉഹമ്‌റാ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ate the Pasch", "with his disciples, the Son of Maryam;", "and he gave his body in bread and wine,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܬܲܠܡܝܼܕܠܵܪܝܼ ܝܹܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܦܲܨܚ ܛܘܿܝ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܘܿܙܢܝ ܐܵܕܵܒܝܼܠܵܐ ܩܘܼܪܒܵܢ ܛܲܦܫܘܪܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["talmidları yıgmıš bar maryam", "päsax toy äylämiš bar maryam", "özni adabilä qurban tapšurmıš", "xanımız ʿisā d-maryam dogmıš"],
      english: ["His disciples surrounded the Son of Mary.", "The Son of Mary arranged the Passover feast.", "He offered himself as a sacrifice, following the custom.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Passion",
    syriac: ["ܣܠܸܩ ܠܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["സ്‌ലെക്ക് ലസ്‌കീപാ ബർ മറ്‌യം, മിൻ യൂദായേ ബർ മറ്‌യം", "വർക്കെൻ റേശേ വശ്‌ലെം റൂഹേ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam went up on the Cross", "at the hands of the Jews, the Son of Maryam;", "he bowed his head and gave up his spirit,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܜܗܘܕܠܵܪ ܝܹܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܵܓ݂ܵܜܵܐ ܐܵܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܝ ܓܘܼܢ ܓܘܼܢܵܫ ܓܘܿܓ݁ܬ݁ܐ ܛܘܼܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["ǧahudlar yıgılmıš bar maryam", "agača asmıš bar maryam", "ay gün günäš gögdä tutulmıš", "xanımız isa d-maryam dogmıš"],
      english: ["The Jews surrounded the Son of Mary.", "They hung the Son of Mary on the Cross.", "The moon and sun were covered in the sky.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܬܠܵܬ݂ܵܐ ܝܵܘܡ̈ܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܝܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["എത്ത്‌സീം ബ്‌കവ്‌റാ ബർ മറ്‌യം, ത്‌ലാസാ യൗമീൻ ബർ മറ്‌യം", "ഉകാം വക്കീമേ ലാദം ദവ്‌ലീ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was laid in the tomb", "for three days, the Son of Maryam;", "and he rose, and raised up Adam, who had decayed,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܐܘܿܠܘܼܡܵܐ ܓܲܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܘܼܜ ܓܘܼܢ ܝܲܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܗܵܦ ܐܵܕܵܡܝܼ ܙܘܢܕܵܢܕܵܢ ܩܘܼܪܛܘܼܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["ölümä girmiš bar maryam", "üč gün yatmıš bar maryam", "haf adamı zundandan qurtulmıš", "xanımız isa d-maryam dogmıš"],
      english: ["The Son of Mary entered death.", "The Son of Mary lay down for three days.", "The stupefying Adam was released from prison.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["സ്‌ലെക്ക് ലശ്‌മയ്യാ ബർ മറ്‌യം, ല്‌വാസ് ശാലോഹേ ബർ മറ്‌യം", "വീസെവ് തമ്മാൻ മിൻ യമ്മീനാ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ascended into heaven,", "to the One who sent him, the Son of Maryam;", "and he sat there at the right hand,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܒܘܼܠܘܼܛܬܐ ܐܘܼܛܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܓܘܿܓ݁ܐ ܜܟ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܡܝܼ ܡܵܠܐܟ݁ܠܵܪ ܐܘܿܓ݁ܝܼܢܐ ܓܲܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["bulutta oturmıš bar maryam", "gögä čıkmıš bar maryam", "hämi malayiklär oŋına gälmiš", "xanımız isa d-maryam dugmıš"],
      english: ["The Son of Mary sat down on the clouds.", "The Son of Mary ascended to heaven.", "All of the angels came to his right side.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["ശന്ദർ റൂഹാ ബർ മറ്‌യം, പാറക്‌ലേത്താ ബർ മറ്‌യം", "അൽ തൽമീദേ ഉഹക്കെം എന്നോൻ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam sent the Spirit,", "the Son of Maryam sent the Paraclete", "upon the disciples, and he made them wise,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܐܘܿܢ ܓܘܼܢ ܐܘܼܬ݁ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܲܪܩܝܼܠ ܐܝܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܒܘܼܢܵܠܵܪ ܐܝܼܣܢ݁ܐ ܪܘܼܚܩܘܼܕܣ ܩܘܿܢܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["on gün ötmiš bar maryam", "arqil äylämiš bar maryam", "abuna-lar usına ruhquds qonmıš", "xanımız isa d-maryam dogmıš"],
      english: ["Ten days passed, Son of Mary.", "The Son of Mary ascended.", "The Holy Spirit alighted in the Fathers’ minds.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Cross",
    syriac: ["ܐܸܫܬ݁ܟܲܚ ܩܲܝܣܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܕܲܨܠܝܼܒ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܲܬ݂ܠܵܬܲܥܣܲܪ ܒܐܝܼܠܘܿܠ ܝܲܪܚܵܐ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["എശ്‌ത്‌കഹ് കൈസാ ബർ മറ്‌യം, ദസ്‌ലീവൂസാ ബർ മറ്‌യം", "ബസ്‌ലാത്താസർ ബീലോൽ യറ്‌ഹാ, ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The wood was found, O Son of Maryam,", "the wood of the crucifixion, O Son of Maryam,", "on the thirteenth of the month of Īlōl,", "the wood of King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܗܹܠܵܢܵܐ ܟ݂ܵܬ݁ܘܼܢ ܓܲܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܵܜܝܼ ܛܲܦܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܬܘܼܡܢܠܵܪ ܡܵܠ ܐܘܿܓ݁ܝܼܢܕܵܐ ܕܵܓ݂ܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["häläna xatun gälmiš bar maryam", "xačı tapmıš bar maryam", "tümänlär mal ögindä dagıtmıš", "xanımız īsā d-maryam dogmıš"],
      english: ["Lady Helena came, Son of Mary.", "She found the Cross, Son of Mary.", "She distributed tens of thousands of relics before them.", "Our Lord Jesus was born of Mary."],
    },
  },
  {
    title: "The Church",
    syriac: ["ܓܒ݂ܵܐ ܠܹܗ ܥܹܕܬܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܟܠ ܥܲܡ̈ܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܲܗ݇ܒ݂ ܠܵܗ̇ ܦܲܓ݂ܪܹܗ ܘܲܕ݂ܡܹܗ ܚܲܝܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    letters: ["ഗ്‌വാ ലേ ഏത്താ ബർ മറ്‌യം, മിൻ കോൽ അമ്മീൻ ബർ മറ്‌യം", "ഉയവ് ലാ പഗ്‌റേ വദ്‌മേ ഹയ്യാ, മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam chose the Church for himself", "from among all the peoples, the Son of Maryam;", "and he gave her his body and his living blood,", "King Mshiḥā, whom Maryam brought forth."],
    turkic: {
      syriac: ["ܬܠܡܝܼܕܠܵܪ ܝܹܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܠ ܟܠܝܼܣܵܐ ܩܘܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܢܵܡܵܙ ܩܝܼܠܡܝܼܫ ܟܲܪܡܬ݁ܠܵܪ ܓܘܼܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["tilmidlar yıgılmıš bar maryam", "kälisä kurmıš bar maryam", "namaz qılmıš karamätlär görsätmiš", "xanımız isa d-maryam dogmıš"],
      english: ["The disciples surrounded the Son of Mary.", "The Son of Mary built the church.", "He prayed and showed miracles.", "Our Lord Jesus was born of Mary."],
    },
  },
];

export const YALDA: HymnStanza[] = [
  {
    title: "The birth at Bethlehem",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܒܓ݂ܵܘ ܒܹܝܬ݂ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എസീലെദ് ലൻ ബർ മറ്‌യം, ബ്‌ഗാവ് ബേസ്‌ല്‌ഹെം ബർ മറ്‌യം", "വെസ്സാവ് മ്‌ഗൂശേ ലീക്കാർ സെഗ്‌ദ്‌സേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["For us was born the Son of Maryam,", "in Bethlehem, the Son of Maryam;", "and the Magi came to pay the honour of worship", "to King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The angels and the shepherds",
    syriac: ["ܐܲܚܸܬ݂ ܥܝܼܪܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܩܘܼܠܵܣ ܝܲܠܕܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܙܲܡܸܢܘ ܠܪ̈ܵܥܵܘܵܬ݂ܵܐ ܠܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ആഹെസ് ഈറേ ബർ മറ്‌യം, ല്‌കൂലാസ് യൽദേ ബർ മറ്‌യം", "ഉസമ്മെൻ ല്‌റാആവാസാ ല്‌സെഗ്‌ദ്‌സേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam made the angels come down", "to praise his birth, the Son of Maryam;", "and they invited the shepherds to the worship", "of King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The manger",
    syriac: ["ܒܲܟܲܪ ܘܲܩܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܢܵܛܪ̈ܲܝ ܥܵܢ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܣܓ݂ܸܕܘ ܒܐܘܼܪܝܵܐ ܠܪܵܥܝܵܐ ܪܲܒܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ബക്കർ വക്‌റാ ബർ മറ്‌യം, ല്‌നാത്‌റയ് ആനാ ബർ മറ്‌യം", "വസ്‌ഗെദ് ബുറ്‌യാ ല്‌റായാ റമ്പാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam called first", "the keepers of the flocks, the Son of Maryam;", "and in the manger they worshipped the great Shepherd,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The star",
    syriac: ["ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܫܬܵܘܕܲܥܘ ܗ݇ܘܵܘ ܡܓ݂ܘܼܫܲܝ̈ ܦܵܪܹܣ ܕܲܢܚܸܬ݂ ܠܐܲܪܥܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹാവീ കൗക്‌വേ ബർ മറ്‌യം, അക്̱ ന്‌വിഊസാ ബർ മറ്‌യം", "വെശ്‌തൗദാ വാവ് മ്‌ഗൂശയ് പാറേസ് ദന്‌ഹെസ് ലറ്‌ആ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam showed his star,", "according to the prophecy, the Son of Maryam;", "and the Magi of Persia understood that he had come down to the earth,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Herod and the flight to Egypt",
    syriac: ["ܐܲܙܝܼܥ ܠܡܲܠܟܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܘܲܒ݂ܥܵܝܗܝ ܠܩܸܛܠܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܦܩܲܕ ܠܡܲܠܲܐܟ݂ܹܗ ܘܙܲܗܲܪ ܠܝܵܘܣܸܦ ܕܢܲܥ݇ܪܩܝܼܘܗܝ ܠܡܸܨܪܹܝܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അസ്സീ ല്‌മൽക്കാ ബർ മറ്‌യം, വവ്‌ആയ് ല്‌കെത്ത്‌ലേ ബർ മറ്‌യം", "പ്‌കദ് ല്‌മാലകേ̱ ഉസഹർ ല്‌യൗസെപ്പ് ദ്‌നാർക്കീവ് ല്‌മെസ്‌റേൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam shook the king,", "who sought to kill him, the Son of Maryam;", "he commanded his angel, who warned Yawsep to flee to Egypt", "with King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Holy Innocents",
    syriac: ["ܩܲܪܸܒ݂ ܕܸܒ݂ܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܐܲܒ݂ܘܼܗܝ ܟܲܣܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܢܩܲܝ̈ ܚܲܠܒ݂ܵܐ ܕܐܸܬܕܒܸܚܘ ܒܡܹܐܬ݂ܝܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കാറെവ് ദെവ്‌ഹാ ബർ മറ്‌യം, ലാവൂയ് കസ്‌യാ ബർ മറ്‌യം", "യാൻകയ് ഹൽവാ ദെദ്ദ്‌ബെഹ് ബ്‌മേസ്‌യേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam offered a sacrifice", "to his hidden Father, the Son of Maryam:", "the suckling children, who were sacrificed at the coming", "of King Mshiḥā, whom Maryam brought forth."],
  },
];

export const DENHA: HymnStanza[] = [
  {
    title: "The Baptism",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܢܸܚܬܲܬ݀ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമദ് വാ ബ്‌യൊർദ്‌നാൻ ബർ മറ്‌യം, മിൻ യോഹന്നാൻ ബർ മറ്‌യം", "ഉനെഹ്‌തസ് അലാവ് റൂഹാ ദ്‌കുദ്‌ശാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was baptised in the Jordan,", "the Son of Maryam was baptised by Yōḥannān;", "and the Holy Spirit came down upon him,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The voice of the Father",
    syriac: ["ܣܗܸܕ ܥܠܵܘܗܝ ܐܲܒ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܫܡܲܝ̈ ܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܗܵܢܵܘ ܒܸܪܝ ܕܒܹܗ ܐܸܨܛܒ݂ܝܼܬ݂ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ഹെദ് അലാവ് ആവാ ബർ മറ്‌യം, മിൻ ശ്‌മയ് ശ്‌മയ്യാ ബർ മറ്‌യം", "ദ്‌ഹാനാവ് ബെർ ദ്‌വേ എസ്‌ത്‌വീസ് മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Father bore witness to the Son of Maryam", "from the heaven of heavens, the Son of Maryam:", "“This is my Son, in whom I am well pleased”,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The blessing of the waters",
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܥܒ݂ܲܕ ܐܸܢܘܿܢ ܡܲܪܒܥܵܐ ܚܲܣܝܵܐ ܕܡܵܘܠܸܕ ܚܲܝܹ̈ܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കന്ദെശ് മയ്യാ ബർ മറ്‌യം, ബ്‌മാമോദീസേ ബർ മറ്‌യം", "വാവദ് എന്നോൻ മർബ്‌ആ ഹസ്‌യാ ദ്‌മൗലെദ് ഹയ്യേ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam sanctified the waters", "by his baptism, the Son of Maryam;", "and he made them a pure womb that brings forth life,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The humility of Mshiḥā",
    syriac: ["ܐܲܡܸܟ݂ ܢܲܦܫܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܢܪܝܼܡ ܠܫܸܦܠܲܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܥܵܐ ܡ̣ܢ ܥܲܒ݂ܕܹܗ ܡܲܥܡܘܿܕܝܼܬ݂ܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമ്മെക്̱ നവ്‌ശേ ബർ മറ്‌യം, ദന്‌റീം ല്‌ശെപ്‌ലൻ ബർ മറ്‌യം", "ബ്‌ആ മിൻ അവ്‌ദേ മാമോദീസാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam humbled himself", "to raise up our lowliness, the Son of Maryam;", "he asked for baptism from his servant,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The pattern of humility",
    syriac: ["ܛܘܼܦ̮ܣܵܐ ܝܲܗܒ݂ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܕܡܲܟܝܼܟ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܒܵܗ̇ ܡܢܝܼܚ ܠܐܲܒ݂ܵܐ ܕܢܸܗܘܹܐ ܐܲܚܹ̈ܐ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["തൂവ്‌സാ യവ് ലൻ ബർ മറ്‌യം, ദ്‌മക്കീകൂ̱സാ ബർ മറ്‌യം", "ദ്‌വാ മ്‌നീഹ് ലാവാ ദ്‌നെഹ്‌വേ ആഹേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam gave us an example", "of humility, the Son of Maryam;", "by it he pleases the Father, that we may become brothers", "of King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܪܒܥܝܼܢ ܝܵܘܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܐ ܠܐܵܟܹܠܩܲܪܨܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സാം വാ ബ്‌മദ്‌ബ്‌റാ ബർ മറ്‌യം, അർബ്‌ഈൻ യൗമീൻ ബർ മറ്‌യം", "ഉശപ്പെൽ വസ്‌കാ ലാകേ̱ൽക്കർസാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam fasted in the desert", "for forty days, the Son of Maryam;", "and he cast down and conquered the devil,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["റ്‌കെവ് അൽ ഈലാ ബർ മറ്‌യം, അൽ ലോറെശ്‌ലെം ബർ മറ്‌യം", "ഉകൽസൂയ് ശവ്‌റേ ബോശാനൈഹോൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam rode on a colt", "and entered Jerusalem, the Son of Maryam;", "and the children praised with their hosannas", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എക്കൽ പെസ്‌ഹാ ബർ മറ്‌യം, അം തൽമീദാവ് ബർ മറ്‌യം", "വശ്‌ലെം പഗ്‌റേ ബ്‌ലഹ്‌മാ ഉഹമ്‌റാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ate the Pasch", "with his disciples, the Son of Maryam;", "and he gave his body in bread and wine,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Passion",
    syriac: ["ܣܠܸܩ ܠܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ലെക്ക് ലസ്‌കീപാ ബർ മറ്‌യം, മിൻ യൂദായേ ബർ മറ്‌യം", "അർക്കെൻ റേശേ വശ്‌ലെം റൂഹേ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam went up on the Cross", "at the hands of the Jews, the Son of Maryam;", "he bowed his head and gave up his spirit,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܬܠܵܬ݂ܵܐ ܝܵܘܡܝܼ̈ܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എത്ത്‌സീം ബ്‌കവ്‌റാ ബർ മറ്‌യം, ത്‌ലാസാ യൗമീൻ ബർ മറ്‌യം", "ഉകാം വക്കീമേ ലാദം ദവ്‌ലീ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was laid in the tomb", "for three days, the Son of Maryam;", "and he rose, and raised up Adam, who had decayed,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ലെക്ക് ലശ്‌മയ്യാ ബർ മറ്‌യം, ല്‌വാസ് ശാലോഹേ ബർ മറ്‌യം", "വീസെവ് തമ്മാൻ മിൻ യമ്മീനാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ascended into heaven,", "to the One who sent him, the Son of Maryam;", "and he sat there at the right hand,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ശന്ദർ റൂഹാ ബർ മറ്‌യം, പാറക്‌ലേത്താ ബർ മറ്‌യം", "അൽ തൽമീദേ ഉഹക്കെം എന്നോൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam sent the Spirit,", "the Son of Maryam sent the Paraclete", "upon the disciples, and he made them wise,", "King Mshiḥā, whom Maryam brought forth."],
  },
];

export const MALABAR: HymnStanza[] = [
  {
    title: "The birth at Bethlehem",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܒܓ݂ܵܘ ܒܹܝܬ݂ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എസീലെദ് ലൻ ബർ മറ്‌യം, ബ്‌ഗാവ് ബേസ്‌ല്‌ഹെം ബർ മറ്‌യം", "വെസ്സാവ് മ്‌ഗൂശേ ലീക്കാർ സെഗ്‌ദ്‌സേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["For us was born the Son of Maryam,", "in Bethlehem, the Son of Maryam;", "and the Magi came to pay the honour of worship", "to King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The angels and the shepherds",
    syriac: ["ܐܲܚܸܬ݂ ܥܝܼܪܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܩܘܼܠܵܣ ܝܲܠܕܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܙܲܡܸܢܘ ܠܪ̈ܵܥܵܘܵܬ݂ܵܐ ܠܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ആഹെസ് ഈറേ ബർ മറ്‌യം, ല്‌കൂലാസ് യൽദേ ബർ മറ്‌യം", "ഉസമ്മെൻ ല്‌റാആവാസാ ല്‌സെഗ്‌ദ്‌സേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam made the angels come down", "to praise his birth, the Son of Maryam;", "and they invited the shepherds to the worship", "of King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The manger",
    syriac: ["ܒܲܟܲܪ ܘܲܩܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܢܵܛܪ̈ܲܝ ܥܵܢ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܣܓ݂ܸܕܘ ܒܐܘܼܪܝܵܐ ܠܪܵܥܝܵܐ ܪܲܒܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ബക്കർ വക്‌റാ ബർ മറ്‌യം, ല്‌നാത്‌റയ് ആനാ ബർ മറ്‌യം", "വസ്‌ഗെദ് ബുറ്‌യാ ല്‌റായാ റമ്പാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam called first", "the keepers of the flocks, the Son of Maryam;", "and in the manger they worshipped the great Shepherd,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The star",
    syriac: ["ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܫܬܵܘܕܲܥܘ ܗ݇ܘܵܘ ܡܓ݂ܘܼܫܲܝ̈ ܦܵܪܹܣ ܕܲܢܚܸܬ݂ ܠܐܲܪܥܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹാവീ കൗക്‌വേ ബർ മറ്‌യം, അക്̱ ന്‌വിഊസാ ബർ മറ്‌യം", "വെശ്‌തൗദാ വാവ് മ്‌ഗൂശയ് പാറേസ് ദന്‌ഹെസ് ലറ്‌ആ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam showed his star,", "according to the prophecy, the Son of Maryam;", "and the Magi of Persia understood that he had come down to the earth,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Herod and the flight to Egypt",
    syriac: ["ܐܲܙܝܼܥ ܠܡܲܠܟܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܘܲܒ݂ܥܵܝܗܝ ܠܩܸܛܠܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܦܩܲܕ ܠܡܲܠܲܐܟ݂ܹܗ ܘܙܲܗܲܪ ܠܝܵܘܣܸܦ ܕܢܲܥ݇ܪܩܝܼܘܗܝ ܠܡܸܨܪܹܝܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അസ്സീ ല്‌മൽക്കാ ബർ മറ്‌യം, വവ്‌ആയ് ല്‌കെത്ത്‌ലേ ബർ മറ്‌യം", "പ്‌കദ് ല്‌മാലകേ̱ ഉസഹർ ല്‌യൗസെപ്പ് ദ്‌നാർക്കീവ് ല്‌മെസ്‌റേൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam shook the king,", "who sought to kill him, the Son of Maryam;", "he commanded his angel, who warned Yawsep to flee to Egypt", "with King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Holy Innocents",
    syriac: ["ܩܲܪܸܒ݂ ܕܸܒ݂ܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܐܲܒ݂ܘܼܗܝ ܟܲܣܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܢܩܲܝ̈ ܚܲܠܒ݂ܵܐ ܕܐܸܬܕܒܸܚܘ ܒܡܹܐܬ݂ܝܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കാറെവ് ദെവ്‌ഹാ ബർ മറ്‌യം, ലാവൂയ് കസ്‌യാ ബർ മറ്‌യം", "യാൻകയ് ഹൽവാ ദെദ്ദ്‌ബെഹ് ബ്‌മേസ്‌യേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam offered a sacrifice", "to his hidden Father, the Son of Maryam:", "the suckling children, who were sacrificed at the coming", "of King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Baptism",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܢܚܸܬ݂ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമദ് വാ ബ്‌യൊർദ്‌നാൻ ബർ മറ്‌യം, മിൻ യോഹന്നാൻ ബർ മറ്‌യം", "വന്‌ഹെസ് അലാവ് റൂഹാ ദ്‌കുദ്‌ശാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was baptised in the Jordan,", "the Son of Maryam was baptised by Yōḥannān;", "and the Holy Spirit came down upon him,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The voice of the Father",
    syriac: ["ܣܗܸܕ ܥܠܵܘܗܝ ܐܲܒ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܫܡܲܝ̈ ܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܗܵܢܵܘ ܒܸܪܝ ܕܒܹܗ ܐܸܨܛܒ݂ܝܼܬ݂ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ഹെദ് അലാവ് ആവാ ബർ മറ്‌യം, മിൻ ശ്‌മയ് ശ്‌മയ്യാ ബർ മറ്‌യം", "ദ്‌ഹാനാവ് ബെർ ദ്‌വേ എസ്‌ത്‌വീസ് മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Father bore witness to the Son of Maryam", "from the heaven of heavens, the Son of Maryam:", "“This is my Son, in whom I am well pleased”,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The blessing of the waters",
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܥܒ݂ܲܕ ܐܸܢܘܿܢ ܡܲܪܒܥܵܐ ܚܲܣܝܵܐ ܕܡܵܘܠܸܕ ܚܲܝܹ̈ܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കന്ദെശ് മയ്യാ ബർ മറ്‌യം, ബ്‌മാമോദീസേ ബർ മറ്‌യം", "വാവദ് എന്നോൻ മർബ്‌ആ ഹസ്‌യാ ദ്‌മൗലെദ് ഹയ്യേ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam sanctified the waters", "by his baptism, the Son of Maryam;", "and he made them a pure womb that brings forth life,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The humility of Mshiḥā",
    syriac: ["ܐܲܡܸܟ݂ ܢܲܦܫܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܢܪܝܼܡ ܠܫܸܦܠܲܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܥܵܐ ܡ̣ܢ ܥܲܒ݂ܕܹܗ ܡܲܥܡܘܿܕܝܼܬ݂ܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമ്മെക്̱ നവ്‌ശേ ബർ മറ്‌യം, ദന്‌റീം ല്‌ശെപ്‌ലൻ ബർ മറ്‌യം", "ബ്‌ആ മിൻ അവ്‌ദേ മാമോദീസാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam humbled himself", "to raise up our lowliness, the Son of Maryam;", "he asked for baptism from his servant,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The pattern of humility",
    syriac: ["ܛܘܼܦ̮ܣܵܐ ܝܲܗܒ݂ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܕܡܲܟܝܼܟ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܒܵܗ̇ ܡܢܝܼܚ ܠܐܲܒ݂ܵܐ ܕܢܸܗܘܹܐ ܐܲܚܹ̈ܐ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["തൂവ്‌സാ യവ് ലൻ ബർ മറ്‌യം, ദ്‌മക്കീകൂ̱സാ ബർ മറ്‌യം", "ദ്‌വാ മ്‌നീഹ് ലാവാ ദ്‌നെഹ്‌വേ ആഹേ ദ്‌മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam gave us an example", "of humility, the Son of Maryam;", "by it he pleases the Father, that we may become brothers", "of King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܪܒܥܝܼܢ ܝܵܘܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܐ ܠܐܵܟܹܠܩܲܪܨܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സാം വാ ബ്‌മദ്‌ബ്‌റാ ബർ മറ്‌യം, അർബ്‌ഈൻ യൗമീൻ ബർ മറ്‌യം", "ഉശപ്പെൽ വസ്‌കാ ലാകേ̱ൽക്കർസാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam fasted in the desert", "for forty days, the Son of Maryam;", "and he cast down and conquered the devil,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Mount Tabor",
    syriac: ["ܚܵܘܝܼ ܫܘܼܒ݂ܚܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܛܘܼܪ ܬܵܒܘܿܪ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬ݂ܚܙܝܼ ܠܡܘܼܫܹܐ ܐܵܦ ܐܹܠܝܼܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹാവീ ശുവ്‌ഹേ ബർ മറ്‌യം, അൽ തൂർ താവോർ ബർ മറ്‌യം", "വെസ്‌ഹ്‌സീ ല്‌മൂശേ ആപ് ഏലിയാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam showed his glory", "on Mount Tabor, the Son of Maryam;", "and he appeared to Mūshē and also to Ēliyā,", "King Mshiḥā, whom Maryam brought forth."],
    added: true,
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["റ്‌കെവ് അൽ ഈലാ ബർ മറ്‌യം, അൽ ലോറെശ്‌ലെം ബർ മറ്‌യം", "ഉകൽസൂയ് ശവ്‌റേ ബോശാനൈഹോൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam rode on a colt", "and entered Jerusalem, the Son of Maryam;", "and the children praised with their hosannas", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എക്കൽ പെസ്‌ഹാ ബർ മറ്‌യം, അം തൽമീദാവ് ബർ മറ്‌യം", "വശ്‌ലെം പഗ്‌റേ ബ്‌ലഹ്‌മാ ഉഹമ്‌റാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ate the Pasch", "with his disciples, the Son of Maryam;", "and he gave his body in bread and wine,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Passion",
    syriac: ["ܚܲܫ ܒܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹശ് ബസ്‌കീപാ ബർ മറ്‌യം, മിൻ യൂദായേ ബർ മറ്‌യം", "അർക്കെൻ റേശേ വശ്‌ലെം റൂഹേ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam suffered on the Cross", "at the hands of the Jews, the Son of Maryam;", "he bowed his head and gave up his spirit,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܬܠܵܬ݂ܵܐ ܝܵܘܡܝܼ̈ܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എത്ത്‌സീം ബ്‌കവ്‌റാ ബർ മറ്‌യം, ത്‌ലാസാ യൗമീൻ ബർ മറ്‌യം", "ഉകാം വക്കീമേ ലാദം ദവ്‌ലീ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam was laid in the tomb", "for three days, the Son of Maryam;", "and he rose, and raised up Adam, who had decayed,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The victory over death",
    syriac: ["ܩܵܡ ܡ̣ܢ ܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܙܲܗܪܵܐ ܪܲܒܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܙܟܵܝܗܝ ܠܡܵܘܬܵܐ ܒܝܲܕ ܩܝܵܡܬܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കാം മിൻ കവ്‌റാ ബർ മറ്‌യം, ബ്‌സഹ്‌റാ റമ്പാ ബർ മറ്‌യം", "വസ്‌കായ് ല്‌മൗത്താ ബ്‌യദ് ക്‌യംതേ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam rose from the tomb", "in great splendour, the Son of Maryam;", "and he conquered death by his resurrection,", "King Mshiḥā, whom Maryam brought forth."],
    added: true,
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ലെക്ക് ലശ്‌മയ്യാ ബർ മറ്‌യം, ല്‌വാസ് ശാലോഹേ ബർ മറ്‌യം", "വീസെവ് തമ്മാൻ മിൻ യമ്മീനാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam ascended into heaven,", "to the One who sent him, the Son of Maryam;", "and he sat there at the right hand,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ശന്ദർ റൂഹാ ബർ മറ്‌യം, പാറക്‌ലേത്താ ബർ മറ്‌യം", "അൽ തൽമീദേ ഉഹക്കെം എന്നോൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam sent the Spirit,", "the Son of Maryam sent the Paraclete", "upon the disciples, and he made them wise,", "King Mshiḥā, whom Maryam brought forth."],
  },
  {
    title: "The finding of the Cross",
    syriac: ["ܐܸܫܬܟܲܚ ܩܲܝܣܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܨܠܝܼܒܘܼܬ݂ܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܲܬ݂ܠܵܬܲܥܣܲܪ ܒܐܝܼܠܘܿܠ ܝܲܪܚܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എശ്‌ത്‌കഹ് കൈസാ ബർ മറ്‌യം, ദസ്‌ലീവൂസാക്̱ ബർ മറ്‌യം", "ബസ്‌ലാത്താസർ ബീലോൽ യറ്‌ഹാ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The wood was found, O Son of Maryam,", "the wood of your crucifixion, O Son of Maryam,", "on the thirteenth of the month of Īlōl,", "O King Mshiḥā, whom Maryam brought forth."],
    added: true,
  },
  {
    title: "The Church",
    syriac: ["ܡܟܲܪ ܠܹܗ ܟܲܠܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܹܕܲܬ݂ ܩܘܼܕܫܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܝܲܕ ܫܸܡܥܘܿܢ ܟܹܐܦܵܐ ܒܲܪ ܝܵܘܢܵܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["മ്‌കർ ലേ കൽസാ ബർ മറ്‌യം, ഏദസ് കുദ്‌ശാ ബർ മറ്‌യം", "ബ്‌യദ് ശെമ്‌ഓൻ കേപ്പാ ബർ യൗനാൻ മൽക്കാ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam betrothed to himself a bride,", "the Son of Maryam betrothed the holy Church", "through Shemʿōn Kēpā, the son of Yawnān,", "King Mshiḥā, whom Maryam brought forth."],
    added: true,
  },
  {
    title: "The closing praise",
    syriac: ["ܫܘܼܒ݂ܚܵܐ ܠܲܫܡܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܟܠ ܦܘܼܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܢܸܩܥܹܐ ܘܢܹܐܡܲܪ ܒܲܚܕ݂ܵܐ ܫܵܘܝܘܼ: ܒܪܝܼܟ݂ ܗ݇ܘܼ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ശുവ്‌ഹാ ലശ്‌മാക്̱ ബർ മറ്‌യം, മിൻ കോൽ പൂമീൻ ബർ മറ്‌യം", "നെക്‌ഏ ഉനേമർ ബഹ്‌ദാ ശൗയൂ, ബ്‌റീക്̱ ഊ മ്‌ശിഹാ ദ്‌യെൽദസ് മറ്‌യം"],
    english: ["Glory to your name, O Son of Maryam,", "from every mouth, O Son of Maryam.", "Let us cry out and say with one accord:", "Blessed is Mshiḥā, whom Maryam brought forth."],
    added: true,
  },
  {
    title: "The ending",
    syriac: ["ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ: ܐܵܡܹܝܢ ܘܐܵܡܹܝܢ ܒܲܪ ܡܲܪܝܲܡ܀"],
    letters: ["ല്‌ആലം അൽമീൻ ബർ മറ്‌യം, ആമ്മേൻ വാമ്മേൻ ബർ മറ്‌യം"],
    english: ["For ever and ever, O Son of Maryam.", "Amen and Amen, O Son of Maryam."],
  },
];

export const SHORT_FORM: HymnStanza[] = [
  {
    syriac: ["ܒܲܪ ܡܲܪܝܲܡ ܒܲܪ ܡܲܪܝܲܡ", "ܒܲܪ ܐܲܠܵܗܵܐ ܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ"],
    letters: ["ബർ മറ്‌യം ബർ മറ്‌യം", "ബർ ആലാഹാ യെൽദസ് മറ്‌യം"],
    english: ["The Son of Maryam, the Son of Maryam:", "Maryam brought forth the Son of Ālāhā."],
  },
  {
    syriac: ["ܐܵܘܥܝܼ ܣܵܘܟܹܐ ܒܲܪ ܡܲܪܝܲܡ", "ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["ആവീ സൗകേ ബർ മറ്‌യം", "അക്̱ ന്‌വിഊസാ ബർ മറ്‌യം"],
    english: ["The Son of Maryam put forth branches,", "according to the prophecy, the Son of Maryam."],
  },
  {
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["കന്ദെശ് മയ്യാ ബർ മറ്‌യം", "ബ്‌മാമോദീസേ ബർ മറ്‌യം"],
    english: ["The Son of Maryam sanctified the waters", "by his baptism, the Son of Maryam."],
  },
  {
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["ശന്ദർ റൂഹാ ബർ മറ്‌യം", "പാറക്‌ലേത്താ ബർ മറ്‌യം"],
    english: ["The Son of Maryam sent the Spirit,", "the Son of Maryam sent the Paraclete."],
  },
  {
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["എക്കൽ പെസ്‌ഹാ ബർ മറ്‌യം", "അം തൽമീദാവ് ബർ മറ്‌യം"],
    english: ["The Son of Maryam ate the Pasch", "with his disciples, the Son of Maryam."],
  },
  {
    syriac: ["ܫܘܼܒ݂ܚܵܐ ܠܲܫܡܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ", "ܡ̣ܢ ܟܠ ܦܘܼܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["ശുവ്‌ഹാ ലശ്‌മാക്̱ ബർ മറ്‌യം", "മിൻ കോൽ പൂമീൻ ബർ മറ്‌യം"],
    english: ["Glory to your name, O Son of Maryam,", "from every mouth, O Son of Maryam."],
  },
  {
    syriac: ["ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ", "ܐܵܡܹܝܢ ܘܐܵܡܹܝܢ ܒܲܪ ܡܲܪܝܲܡ"],
    letters: ["ല്‌ആലം അൽമീൻ ബർ മറ്‌യം", "ആമ്മേൻ വാമ്മേൻ ബർ മറ്‌യം"],
    english: ["For ever and ever, O Son of Maryam.", "Amen and Amen, O Son of Maryam."],
  },
];

export const TURKIC_REFRAIN: TurkicStanza = {
  syriac: ["ܙܹܗ ܡܲܪܝܲܡ. ܦܵܟ݁ ܡܲܪܝܲܡ. ܢܘܼܪ ܡܲܪܝܲܡ. ܫܵܗܡܲܪܘܵܪܝܼܕ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
  latin: ["zäh maryam pak maryam. nur maryam šah märwarid maryam dogmıš"],
  english: ["Excellent Mary, pure Mary, glorious Mary, the King’s pearl of Mary was born."],
};

export const YOUKHANA_REFRAIN = {
  syriac: ["ܙܹܗ ܡܲܪܝܲܡ. ܦܲܟ ܡܲܪܝܲܡ. ܢܘܼܪ ܡܲܪܝܲܡ. ܫܲܗܡܲܪܘܵܪܝܼ ܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
  latin: "zēh maryam. pak maryam. nur maryam. šahmarwārī maryam duğmīš",
};

export const YOUKHANA: YoukhanaStanza[] = [
  {
    syriac: ["ܕܘܼܓ݂ܵܢܵܐ ܕܘܼܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܹܝܠ ܓܘܿܢ ܨܢܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܬܲܓ݂ܪܝܼ ܒܘܼܚܲܕܢܵܐ ܒܘܼܢܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["duğānā duğmīš", "ēl gōn ṣnāmīš", "tağrī buḥadnā bunarmīš"],
    note: "In the second line *il gün* (“the people”) is the same, but the verb is different. The third line leaves out the khans and lords, and its sense is unclear.",
  },
  {
    syriac: ["ܝܘܿܚܲܢܵܢ ܐܵܓ݂ܵܐ ܓ݂ܵܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܥܡܵܕ݂ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܵܘܵܢ ܠܲܪܐܝܘܿܠ ܓܘܼܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
    latin: ["yōḥanān āğā ğālmīš", "ʿmāḏ īlāmīš", "arkāwān laryōl gursatmīš"],
    note: "The same text, except that the word for the Christians is spelt *arkāwān* and its plural ending *-lar* is joined to the next word.",
  },
  {
    syriac: ["ܩܸܪܟ݂ܓ̰ܘܿܢ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܗܹܐܓ̰ ܝܸܡܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܫܲܝܛܵܢܝܼ ܐܘܼܢܛܵܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["qerxǧōn duṭmīš", "hēǧ yemāmīš", "šayṭānī unṭāmīš"],
    note: "The first line on the desert is missing, and the rest of the stanza is spread over all three lines.",
  },
  {
    syriac: ["ܩܘܼܠܵܢܵܐ ܡܝܼܢܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܘܼܕܲܣܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܲܫ ܐܘܿܫܲܓܠܲܪ ܐܘܿܫܲܥܢܲܬ݁ ܐܵܓ݂ܵܓܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["qulānā mīnmīš", "qudasā gīrmīš", "yaš ōšaglar ōšaʿnat āğāgarmīš"],
    note: "The same text, except that the boys are called *ōšaglar* (“children”) rather than *oglanlar*. Mingana Syr. 51 may have the same reading.",
  },
  {
    syriac: ["ܬܲܠܡܝܼܕ݂ ܠܲܪ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܦܸܨܵܚ ܛܘܿܝ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܘܿ ܙܝܼ ܐܹܝܠ ܒܲܐ ܐܝܼܠ ܩܘܼܪܒܵܢ ܛܲܦܫܘܿܠܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["talmīḏ lar yağlmīš", "peṣāḥ ṭōy īlāmīš", "ō zī ēl ba īl qurbān ṭapšōlmīš"],
    note: "The first two lines are the same. In the third, *özni adabilä* has broken down into short syllables that no longer make sense.",
  },
  {
    syriac: ["ܓܘܼܗܘܼܕܠܲܪ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܵܓ݂ܵܓ݂ܵܐ ܐܲܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܝܼܠܓܘܿܢ ܓܘܼܓܬܵܐ ܓܘܼܡܣܘܿܢ ܓܘܼܗܘܼܕܠܲܪ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["guhudlar duṭmīš", "āğāğā aṣmīš", "īlgōn gugtā gumsōn guhudlar"],
    note: "The first line uses the verb *dutmıš* (“took”), as in Mingana Syr. 51. In the third line *gugtā* (“in the sky”) can still be made out, and the Jews are named again at the end.",
  },
  {
    syriac: ["ܐܘܿܠܘܿܡܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܘܿܓܓܘܿܢ ܢܲܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܦ ܐܵܕܵܡܝܼ ܙܘܼܢܕܵܢܕܵܢ ܩܘܼܪܛܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["ōlōmā gīrmīš", "ōggōn naṭmīš", "āp ādāmī zundāndān qurṭarmīš"],
    note: "The same text. The last verb is *qurtarmıš* (“freed”), as in several manuscripts used in the edition.",
  },
  {
    syriac: ["ܒܘܼܠܘܼܛܵܐ ܐܘܼܬ݂ܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܝܘܹܟܵܠ ܓܲܝܟ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܢ ܠܲܪ ܒܲܓܠܲܪ ܐܵܓ݂ܵܐ ܓܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["buluṭā uṯurmīš", "ywēkāl gayxmīš", "xān lar baglar āğā garmīš"],
    note: "The third line has khans, lords, and aghas in place of the angels. In the edition those titles appear in the *Yaldā* stanza.",
  },
  {
    syriac: ["ܐܘܿܓܵܓܘܿܢ ܠܲܪ ܕܘܼܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܝܼܵܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܒܘܼܢܵܐ ܩܵܬ݂ܘܿܠܝܼܩܵܐ ܪܘܼܚܩܘܼܕܣܵܐ ܩܲܘܠ ܐܝܼܵܠܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["ōgāgōn lar duṣmīš", "iyālāmīš", "abunā qāṯōlīqā ruḥqudsā qawl iyālmīš"],
    note: "The word *arqil* is missing in the second line. The third mentions an *abunā* and a catholicos together with the Holy Spirit, and ends with a different verb.",
  },
  {
    syriac: ["ܗܹܠܹܢܹܐ ܟ݂ܵܬܘܿܢ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟ݂ܵܓ̰ܝܼ ܠܲܪ ܛܲܦܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܡܝܼܢ ܬܘܼܡܵܢ ܠܲܪܡܵܠ ܐܘܼܢܕܵܐ ܕܲܓ݂ܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["hēlēnē xātōn yağlmīš", "xāǧī lar ṭapmīš", "mīn tumān larmāl undā dağtmīš"],
    note: "The first line has “gathered” instead of “came”. The third line is discussed above.",
  },
  {
    syriac: ["ܬܲܠܡܝܼܕ݂ ܠܲܪ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܝܼܠܝܼܣܵܐ ܠܲܕܩܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܢܲܡܲܙܟܲܒܘܼܢ ܠܲܪ ܛܲܦܫܘܼܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["talmīḏ lar yağlmīš", "kīlīsā ladqurmīš", "arnamazkabun lar ṭapšurmīš"],
    note: "The first two lines are the same. In the third, *namaz* (“prayer”) is still clear, but the verb repeats “offered” from stanza 5 and there is no mention of miracles.",
  },
];
