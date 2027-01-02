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
 * `letters` is the text as printed in Malayalam letters; `added` marks the
 * stanzas that are not in Bedjan, whose Syriac is put back from the letters.
 * WEDDING: the short form of the CD Qambel Maran.
 */

export interface TurkicStanza {
  syriac: string[];
  latin: string[];
  malayalam: string;
  english: string;
}

export interface HymnStanza {
  title?: string;
  syriac: string[];
  letters?: string[];
  malayalam: string;
  english: string;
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

export const REFRAIN_LETTERS = "ബറുമറിയം ബറുമറിയം ബറ ആലാഹാ ദ്‌യെൽ ദസ് മറിയം";

export const POEM: HymnStanza[] = [
  {
    title: "Yaldā",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ. ܒܓ݂ܵܘ ܒܹܝܬ݂ ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "നമുക്കായി ജനിച്ചു മറിയത്തിന്റെ പുത്രൻ, ബേത്‌ലഹേമിൽ, മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ ആദരിച്ച് ആരാധിക്കാൻ ജ്ഞാനികൾ വന്നു.",
    english: "Born to us is the Son of Mary, in Bethlehem, the Son of Mary; and the Magi came to honour and worship Christ the King, whom Mary bore.",
    turkic: {
      syriac: ["ܕܘܼܓ݂ܵܢܐ ܕܘܼܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܹܝܠ ܓܘܼܢ ܝܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܢܠܵܪ ܒܲܓ݁ܠܪ ܐܵܓ݂ܠܵܪ ܝܘܼܟ݂ܘܢܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓܡܝܼܫ."],
      latin: ["dugana dogmıš bar maryam", "il gün yıgmıš bar maryam", "xanlar bäglär agalar yükünmiš", "xanımız isa d-maryam dogmıš"],
      malayalam: "പ്രസവിക്കുന്നവളേ, മറിയത്തിന്റെ പുത്രൻ ജനിച്ചു; ജനങ്ങൾ മറിയത്തിന്റെ പുത്രനു ചുറ്റും കൂടി; ഖാന്മാരും പ്രഭുക്കന്മാരും തലവന്മാരും വണങ്ങി. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "O you who give birth, born is the Son of Mary; the people gathered round the Son of Mary; khans, lords and chiefs bowed down; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "Denḥā",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܢܸܚܬܲܬ݀ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "യോർദ്ദാനിൽ യോഹന്നാനിൽനിന്ന് മാമ്മോദീസാ സ്വീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെമേൽ പരിശുദ്ധ റൂഹാ ഇറങ്ങിവന്നു.",
    english: "The Son of Mary was baptised in the Jordan, by John, the Son of Mary; and the Holy Spirit came down upon Christ the King, whom Mary bore.",
    turkic: {
      syriac: ["ܝܘܿܚܲܢܵܢ ܐܵܓ݂ܵܐ ܓܲܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܥܡܵܕ ܐܲܝܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܪܟܵܘܼܘܼܢܵܠܪܐ ܝܘܿܠ ܓܘܿܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["yohanan aga gälmiš bar maryam", "amad äylämiš bar maryam", "ärkäünlärä yol görsätmiš", "xanımız isa d-maryam dogmıš"],
      malayalam: "യോഹന്നാൻ ആഗാ മറിയത്തിന്റെ പുത്രന്റെ അടുക്കൽ വന്നു, മറിയത്തിന്റെ പുത്രനു മാമ്മോദീസാ നൽകി; അവൻ ക്രിസ്ത്യാനികൾക്കു വഴി കാണിച്ചു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "John Agha came to the Son of Mary and baptised the Son of Mary; he showed the Christians the way; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܐܲܪܒܥܝܼܢ ܝܵܘܡ̈ܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܝܗܝ ܠܐܵܟܹܠܩܲܪܨܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "മരുഭൂമിയിൽ നാല്പതു ദിവസം ഉപവസിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ പിശാചിനെ താഴ്ത്തി ജയിച്ചു.",
    english: "The Son of Mary fasted in the desert for forty days, the Son of Mary; and Christ the King, whom Mary bore, humbled and conquered the devil.",
    turkic: {
      syriac: ["ܜܠܵܝܵܐ ܓܲܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܝܼܪܟ݂ ܓܘܼܢ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܗܹܜ ܝܹܡܵܡܝܼܫ ܫܵܝܛܵܢܝܼ ܐܘܼܛܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["čölä girmiš bar maryam", "qırx gün dutmıš bar maryam", "hič yimämiš šäytanı utmıš", "xanımız isa d-maryam dogmıš"],
      malayalam: "മറിയത്തിന്റെ പുത്രൻ മരുഭൂമിയിൽ പ്രവേശിച്ചു; നാല്പതു ദിവസം മറിയത്തിന്റെ പുത്രൻ ഉപവസിച്ചു; ഒന്നും ഭക്ഷിക്കാതെ അവൻ സാത്താനെ ജയിച്ചു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The Son of Mary went into the desert; for forty days the Son of Mary fasted; eating nothing, he overcame Satan; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܘܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܝ. ܠܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "കഴുതക്കുട്ടിയുടെ പുറത്തേറി ജറുസലേമിൽ പ്രവേശിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ പൈതങ്ങൾ ഓശാന പാടി സ്തുതിച്ചു.",
    english: "The Son of Mary rode on a colt and entered Jerusalem, the Son of Mary; and children praised Christ the King, whom Mary bore, with their hosannas.",
    turkic: {
      syriac: ["ܩܘܼܠܵܢܵܐ ܡܝܼܢܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܘܼܕܣܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܫ ܐܘܿܓ݂ܠܵܢܠܵܪ ܐܘܿܫܲܥܢܬ݁ ܜܓ݂ܪܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["qulana minmiš bar maryam", "qudsa girmiš bar maryam", "yaš oglanlar ošʿana čagırmıš", "xanımız isa d-maryam dogmıš"],
      malayalam: "മറിയത്തിന്റെ പുത്രൻ കഴുതപ്പുറത്തു കയറി; മറിയത്തിന്റെ പുത്രൻ വിശുദ്ധ നഗരത്തിൽ പ്രവേശിച്ചു; ബാലന്മാർ ഓശാന എന്ന് ആർത്തുവിളിച്ചു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The Son of Mary rode on a donkey; the Son of Mary entered the Holy City; young boys cried Hosanna; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "തന്റെ ശിഷ്യന്മാരോടുകൂടെ പെസഹാ ഭക്ഷിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അപ്പത്തിലും വീഞ്ഞിലും തന്റെ ശരീരം ഏല്പിച്ചുതന്നു.",
    english: "The Son of Mary ate the Pasch with his disciples, the Son of Mary; and Christ the King, whom Mary bore, gave up his body in bread and wine.",
    turkic: {
      syriac: ["ܬܲܠܡܝܼܕܠܵܪܝܼ ܝܹܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܦܲܨܚ ܛܘܿܝ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܘܿܙܢܝ ܐܵܕܵܒܝܼܠܵܐ ܩܘܼܪܒܵܢ ܛܲܦܫܘܪܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["talmidları yıgmıš bar maryam", "päsax toy äylämiš bar maryam", "özni adabilä qurban tapšurmıš", "xanımız ʿisā d-maryam dogmıš"],
      malayalam: "ശിഷ്യന്മാർ മറിയത്തിന്റെ പുത്രനു ചുറ്റും കൂടി; മറിയത്തിന്റെ പുത്രൻ പെസഹാവിരുന്ന് ഒരുക്കി; ആചാരപ്രകാരം അവൻ തന്നെത്തന്നെ ബലിയായി അർപ്പിച്ചു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The disciples gathered round the Son of Mary; the Son of Mary prepared the feast of the Pasch; he offered himself as a sacrifice, according to the custom; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Passion",
    syriac: ["ܣܠܸܩ ܠܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "യഹൂദരാൽ സ്ലീവായിലേറി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തല ചായ്ച്ച് ആത്മാവിനെ ഏല്പിച്ചു.",
    english: "The Son of Mary went up on the Cross, at the hands of the Jews, the Son of Mary; Christ the King, whom Mary bore, bowed his head and gave up his spirit.",
    turkic: {
      syriac: ["ܜܗܘܕܠܵܪ ܝܹܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܵܓ݂ܵܜܵܐ ܐܵܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܝ ܓܘܼܢ ܓܘܼܢܵܫ ܓܘܿܓ݁ܬ݁ܐ ܛܘܼܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["ǧahudlar yıgılmıš bar maryam", "agača asmıš bar maryam", "ay gün günäš gögdä tutulmıš", "xanımız isa d-maryam dogmıš"],
      malayalam: "യഹൂദർ മറിയത്തിന്റെ പുത്രനെ വളഞ്ഞു; അവർ മറിയത്തിന്റെ പുത്രനെ മരത്തിൽ തൂക്കി; ചന്ദ്രനും സൂര്യനും ആകാശത്തിൽ ഇരുണ്ടു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The Jews surrounded the Son of Mary; they hung the Son of Mary on the tree; the moon and the sun were darkened in the sky; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܬܠܵܬ݂ܵܐ ܝܵܘܡ̈ܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܝܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "മൂന്നു ദിവസം കബറിൽ വയ്ക്കപ്പെട്ടു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ ഉയിർത്തെഴുന്നേറ്റ്, ജീർണിച്ചുപോയ ആദത്തെയും എഴുന്നേല്പിച്ചു.",
    english: "The Son of Mary was laid in the tomb for three days, the Son of Mary; and Christ the King, whom Mary bore, rose and raised up Adam, who had decayed.",
    turkic: {
      syriac: ["ܐܘܿܠܘܼܡܵܐ ܓܲܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܘܼܜ ܓܘܼܢ ܝܲܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܗܵܦ ܐܵܕܵܡܝܼ ܙܘܢܕܵܢܕܵܢ ܩܘܼܪܛܘܼܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["ölümä girmiš bar maryam", "üč gün yatmıš bar maryam", "haf adamı zundandan qurtulmıš", "xanımız isa d-maryam dogmıš"],
      malayalam: "മറിയത്തിന്റെ പുത്രൻ മരണത്തിലേക്കു പ്രവേശിച്ചു; മൂന്നു ദിവസം മറിയത്തിന്റെ പുത്രൻ അവിടെ കിടന്നു; എളിയവനായ ആദം തടവറയിൽനിന്നു മോചിതനായി. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The Son of Mary entered into death; for three days the Son of Mary lay there; the lowly Adam was released from the prison; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "സ്വർഗത്തിലേക്ക്, തന്നെ അയച്ചവന്റെ അടുക്കലേക്ക്, കയറി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവിടെ വലതുഭാഗത്ത് ഇരുന്നു.",
    english: "The Son of Mary ascended to heaven, to him who sent him, the Son of Mary; and Christ the King, whom Mary bore, sat down there at the right hand.",
    turkic: {
      syriac: ["ܒܘܼܠܘܼܛܬܐ ܐܘܼܛܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܓܘܿܓ݁ܐ ܜܟ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܡܝܼ ܡܵܠܐܟ݁ܠܵܪ ܐܘܿܓ݁ܝܼܢܐ ܓܲܠܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["bulutta oturmıš bar maryam", "gögä čıkmıš bar maryam", "hämi malayiklär oŋına gälmiš", "xanımız isa d-maryam dugmıš"],
      malayalam: "മറിയത്തിന്റെ പുത്രൻ മേഘങ്ങളിൽ ഇരുന്നു; മറിയത്തിന്റെ പുത്രൻ സ്വർഗത്തിലേക്കു കയറി; എല്ലാ മാലാഖമാരും അവന്റെ വലത്തുഭാഗത്തു വന്നു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The Son of Mary sat on the clouds; the Son of Mary went up to heaven; all the angels came to his right hand; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "പാറേക്ലേത്തായായ റൂഹായെ ശിഷ്യന്മാരുടെമേൽ അയച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവരെ ജ്ഞാനികളാക്കി.",
    english: "The Son of Mary sent the Spirit, the Paraclete, the Son of Mary, upon the disciples; and Christ the King, whom Mary bore, made them wise.",
    turkic: {
      syriac: ["ܐܘܿܢ ܓܘܼܢ ܐܘܼܬ݁ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܲܪܩܝܼܠ ܐܝܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܒܘܼܢܵܠܵܪ ܐܝܼܣܢ݁ܐ ܪܘܼܚܩܘܼܕܣ ܩܘܿܢܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["on gün ötmiš bar maryam", "arqil äylämiš bar maryam", "abuna-lar usına ruhquds qonmıš", "xanımız isa d-maryam dogmıš"],
      malayalam: "പത്തു ദിവസം കഴിഞ്ഞു, മറിയത്തിന്റെ പുത്രാ; മറിയത്തിന്റെ പുത്രൻ യാത്രയായിരുന്നു; പരിശുദ്ധ റൂഹാ പിതാക്കന്മാരുടെ മനസ്സിൽ ഇറങ്ങിവന്നു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "Ten days passed, Son of Mary; the Son of Mary had departed; the Holy Spirit came down on the minds of the fathers; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Cross",
    syriac: ["ܐܸܫܬ݁ܟܲܚ ܩܲܝܣܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܕܲܨܠܝܼܒ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܲܬ݂ܠܵܬܲܥܣܲܪ ܒܐܝܼܠܘܿܠ ܝܲܪܚܵܐ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "മറിയത്തിന്റെ പുത്രൻ ക്രൂശിക്കപ്പെട്ട മരം, മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെ മരം, ഈലോൽ മാസം പതിമൂന്നാം തീയതി കണ്ടെത്തപ്പെട്ടു.",
    english: "The wood was found, Son of Mary, of the crucifixion, Son of Mary, on the thirteenth of the month of Īlōl, of Christ the King, whom Mary bore.",
    turkic: {
      syriac: ["ܗܹܠܵܢܵܐ ܟ݂ܵܬ݁ܘܼܢ ܓܲܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܵܜܝܼ ܛܲܦܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܬܘܼܡܢܠܵܪ ܡܵܠ ܐܘܿܓ݁ܝܼܢܕܵܐ ܕܵܓ݂ܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["häläna xatun gälmiš bar maryam", "xačı tapmıš bar maryam", "tümänlär mal ögindä dagıtmıš", "xanımız īsā d-maryam dogmıš"],
      malayalam: "ഹെലേന മഹതി വന്നു, മറിയത്തിന്റെ പുത്രാ; അവൾ സ്ലീവാ കണ്ടെത്തി, മറിയത്തിന്റെ പുത്രാ; അവരുടെ മുമ്പിൽ പതിനായിരക്കണക്കിനു തിരുശേഷിപ്പുകൾ വിതരണം ചെയ്തു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "Lady Helena came, Son of Mary; she found the Cross, Son of Mary; she gave out relics by the ten thousand before them; our Lord Jesus was born of Mary.",
    },
  },
  {
    title: "The Church",
    syriac: ["ܓܒ݂ܵܐ ܠܹܗ ܥܹܕܬܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܡ̣ܢ ܟܠ ܥܲܡ̈ܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܲܗ݇ܒ݂ ܠܵܗ̇ ܦܲܓ݂ܪܹܗ ܘܲܕ݂ܡܹܗ ܚܲܝܵܐ. ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."],
    malayalam: "സകല ജനതകളിലുംനിന്ന് സഭയെ തനിക്കായി തിരഞ്ഞെടുത്തു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തന്റെ ശരീരവും ജീവനുള്ള രക്തവും അവൾക്കു നൽകി.",
    english: "The Son of Mary chose the Church for himself from among all the peoples, the Son of Mary; and Christ the King, whom Mary bore, gave her his body and his living blood.",
    turkic: {
      syriac: ["ܬܠܡܝܼܕܠܵܪ ܝܹܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܠ ܟܠܝܼܣܵܐ ܩܘܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܢܵܡܵܙ ܩܝܼܠܡܝܼܫ ܟܲܪܡܬ݁ܠܵܪ ܓܘܼܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܙ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
      latin: ["tilmidlar yıgılmıš bar maryam", "kälisä kurmıš bar maryam", "namaz qılmıš karamätlär görsätmiš", "xanımız isa d-maryam dogmıš"],
      malayalam: "ശിഷ്യന്മാർ മറിയത്തിന്റെ പുത്രനു ചുറ്റും കൂടി; മറിയത്തിന്റെ പുത്രൻ സഭ പണിതു; അവൻ പ്രാർത്ഥിച്ചു, അത്ഭുതങ്ങൾ കാണിച്ചു. നമ്മുടെ കർത്താവായ ഈശോ മറിയത്തിൽനിന്നു ജനിച്ചു.",
      english: "The disciples gathered round the Son of Mary; the Son of Mary built the Church; he prayed and showed miracles; our Lord Jesus was born of Mary.",
    },
  },
];

export const YALDA: HymnStanza[] = [
  {
    title: "The birth at Bethlehem",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܒܓ݂ܵܘ ܒܹܝܬ݂ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "നമുക്കായി ജനിച്ചു മറിയത്തിന്റെ പുത്രൻ, ബേത്‌ലഹേമിൽ, മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ ആദരിച്ച് ആരാധിക്കാൻ ജ്ഞാനികൾ വന്നു.",
    english: "Born to us is the Son of Mary, in Bethlehem, the Son of Mary; and the Magi came to honour and worship Christ the King, whom Mary bore.",
  },
  {
    title: "The angels and the shepherds",
    syriac: ["ܐܲܚܸܬ݂ ܥܝܼܪܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܩܘܼܠܵܣ ܝܲܠܕܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܙܲܡܸܢܘ ܠܪ̈ܵܥܵܘܵܬ݂ܵܐ ܠܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "തന്റെ പിറവിയെ സ്തുതിക്കാൻ മാലാഖമാരെ ഇറക്കി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ ആരാധിക്കാൻ അവർ ഇടയന്മാരെ ക്ഷണിച്ചു.",
    english: "The Son of Mary brought down the angels to praise his birth, the Son of Mary; and they invited the shepherds to worship Christ the King, whom Mary bore.",
  },
  {
    title: "The manger",
    syriac: ["ܒܲܟܲܪ ܘܲܩܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܢܵܛܪ̈ܲܝ ܥܵܢ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܣܓ݂ܸܕܘ ܒܐܘܼܪܝܵܐ ܠܪܵܥܝܵܐ ܪܲܒܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "ആട്ടിൻകൂട്ടങ്ങളുടെ കാവൽക്കാരെ ആദ്യം വിളിച്ചു മറിയത്തിന്റെ പുത്രൻ; വലിയ ഇടയനെ, മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ, അവർ പുൽത്തൊട്ടിയിൽ ആരാധിച്ചു.",
    english: "The Son of Mary first called the keepers of the flocks, the Son of Mary; and at the manger they worshipped the great Shepherd, Christ the King, whom Mary bore.",
  },
  {
    title: "The star",
    syriac: ["ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܫܬܵܘܕܲܥܘ ܗ݇ܘܵܘ ܡܓ݂ܘܼܫܲܝ̈ ܦܵܪܹܣ ܕܲܢܚܸܬ݂ ܠܐܲܪܥܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "പ്രവചനപ്രകാരം തന്റെ നക്ഷത്രം കാണിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ ഭൂമിയിലേക്ക് ഇറങ്ങിവന്നു എന്ന് പേർഷ്യയിലെ ജ്ഞാനികൾ മനസ്സിലാക്കി.",
    english: "The Son of Mary showed his star, according to the prophecy, the Son of Mary; and the Magi of Persia understood that Christ the King, whom Mary bore, had come down to the earth.",
  },
  {
    title: "Herod and the flight to Egypt",
    syriac: ["ܐܲܙܝܼܥ ܠܡܲܠܟܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܘܲܒ݂ܥܵܝܗܝ ܠܩܸܛܠܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܦܩܲܕ ܠܡܲܠܲܐܟ݂ܹܗ ܘܙܲܗܲܪ ܠܝܵܘܣܸܦ ܕܢܲܥ݇ܪܩܝܼܘܗܝ ܠܡܸܨܪܹܝܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "രാജാവിനെ അസ്വസ്ഥനാക്കി മറിയത്തിന്റെ പുത്രൻ; രാജാവ് അവനെ കൊല്ലാൻ അന്വേഷിച്ചു. അവൻ തന്റെ മാലാഖയോടു കല്പിച്ചു; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെയുംകൊണ്ട് ഈജിപ്തിലേക്ക് ഓടിപ്പോകാൻ മാലാഖ യൗസേപ്പിനു മുന്നറിയിപ്പു നൽകി.",
    english: "The Son of Mary troubled the king, who sought to kill him, the Son of Mary; he commanded his angel, who warned Joseph to flee to Egypt with Christ the King, whom Mary bore.",
  },
  {
    title: "The Holy Innocents",
    syriac: ["ܩܲܪܸܒ݂ ܕܸܒ݂ܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܐܲܒ݂ܘܼܗܝ ܟܲܣܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܢܩܲܝ̈ ܚܲܠܒ݂ܵܐ ܕܐܸܬܕܒܸܚܘ ܒܡܹܐܬ݂ܝܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "മറഞ്ഞിരിക്കുന്ന തന്റെ പിതാവിനു ബലിയർപ്പിച്ചു മറിയത്തിന്റെ പുത്രൻ: മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെ വരവിൽ കൊല്ലപ്പെട്ട, മുലകുടിക്കുന്ന പൈതങ്ങളെ.",
    english: "The Son of Mary offered a sacrifice to his hidden Father, the Son of Mary: the suckling children who were slain at the coming of Christ the King, whom Mary bore.",
  },
];

export const DENHA: HymnStanza[] = [
  {
    title: "The Baptism",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܢܸܚܬܲܬ݀ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "യോർദ്ദാനിൽ യോഹന്നാനിൽനിന്ന് മാമ്മോദീസാ സ്വീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെമേൽ പരിശുദ്ധ റൂഹാ ഇറങ്ങിവന്നു.",
    english: "The Son of Mary was baptised in the Jordan, by John, the Son of Mary; and the Holy Spirit came down upon him, Christ the King, whom Mary bore.",
  },
  {
    title: "The voice of the Father",
    syriac: ["ܣܗܸܕ ܥܠܵܘܗܝ ܐܲܒ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܫܡܲܝ̈ ܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܗܵܢܵܘ ܒܸܪܝ ܕܒܹܗ ܐܸܨܛܒ݂ܝܼܬ݂ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "ഉന്നത സ്വർഗത്തിൽനിന്ന് പിതാവ് മറിയത്തിന്റെ പുത്രനു സാക്ഷ്യം നൽകി: “ഇവൻ എന്റെ പുത്രനാകുന്നു, ഇവനിൽ ഞാൻ പ്രസാദിച്ചിരിക്കുന്നു”; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ.",
    english: "The Father bore witness to him, the Son of Mary, from the highest heavens, the Son of Mary: “This is my Son, in whom I am well pleased”, Christ the King, whom Mary bore.",
  },
  {
    title: "The blessing of the waters",
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܥܒ݂ܲܕ ܐܸܢܘܿܢ ܡܲܪܒܥܵܐ ܚܲܣܝܵܐ ܕܡܵܘܠܸܕ ܚܲܝܹ̈ܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "തന്റെ മാമ്മോദീസായാൽ വെള്ളത്തെ വിശുദ്ധീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അതിനെ ജീവനു ജന്മം നൽകുന്ന നിർമ്മലമായ ഗർഭപാത്രമാക്കി.",
    english: "The Son of Mary hallowed the waters by his baptism, the Son of Mary; and Christ the King, whom Mary bore, made them a pure womb that gives birth to life.",
  },
  {
    title: "The humility of Christ",
    syriac: ["ܐܲܡܸܟ݂ ܢܲܦܫܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܢܪܝܼܡ ܠܫܸܦܠܲܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܥܵܐ ܡ̣ܢ ܥܲܒ݂ܕܹܗ ܡܲܥܡܘܿܕܝܼܬ݂ܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "നമ്മുടെ താഴ്ചയെ ഉയർത്താൻ സ്വയം താഴ്ത്തി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തന്റെ ദാസനോടു മാമ്മോദീസാ ചോദിച്ചു.",
    english: "The Son of Mary lowered himself to raise up our lowliness, the Son of Mary; Christ the King, whom Mary bore, asked baptism of his servant.",
  },
  {
    title: "The pattern of humility",
    syriac: ["ܛܘܼܦ̮ܣܵܐ ܝܲܗܒ݂ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܕܡܲܟܝܼܟ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܒܵܗ̇ ܡܢܝܼܚ ܠܐܲܒ݂ܵܐ ܕܢܸܗܘܹܐ ܐܲܚܹ̈ܐ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "എളിമയുടെ മാതൃക നമുക്കു നൽകി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെ സഹോദരന്മാരായി നാം തീരേണ്ടതിന് അതിലൂടെ അവൻ പിതാവിനെ പ്രസാദിപ്പിക്കുന്നു.",
    english: "The Son of Mary gave us a pattern of humility, the Son of Mary, by which he pleases the Father, so that we may become brothers of Christ the King, whom Mary bore.",
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܪܒܥܝܼܢ ܝܵܘܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܐ ܠܐܵܟܹܠܩܲܪܨܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "മരുഭൂമിയിൽ നാല്പതു ദിവസം ഉപവസിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ പിശാചിനെ താഴ്ത്തി ജയിച്ചു.",
    english: "The Son of Mary fasted in the desert for forty days, the Son of Mary; and Christ the King, whom Mary bore, humbled and conquered the devil.",
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "കഴുതക്കുട്ടിയുടെ പുറത്തേറി ജറുസലേമിൽ പ്രവേശിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ പൈതങ്ങൾ ഓശാന പാടി സ്തുതിച്ചു.",
    english: "The Son of Mary rode on a colt and entered Jerusalem, the Son of Mary; and children praised Christ the King, whom Mary bore, with their hosannas.",
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "തന്റെ ശിഷ്യന്മാരോടുകൂടെ പെസഹാ ഭക്ഷിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അപ്പത്തിലും വീഞ്ഞിലും തന്റെ ശരീരം ഏല്പിച്ചുതന്നു.",
    english: "The Son of Mary ate the Pasch with his disciples, the Son of Mary; and Christ the King, whom Mary bore, gave up his body in bread and wine.",
  },
  {
    title: "The Passion",
    syriac: ["ܣܠܸܩ ܠܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "യഹൂദരാൽ സ്ലീവായിലേറി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തല ചായ്ച്ച് ആത്മാവിനെ ഏല്പിച്ചു.",
    english: "The Son of Mary went up on the Cross, at the hands of the Jews, the Son of Mary; Christ the King, whom Mary bore, bowed his head and gave up his spirit.",
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܬܠܵܬ݂ܵܐ ܝܵܘܡܝܼ̈ܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "മൂന്നു ദിവസം കബറിൽ വയ്ക്കപ്പെട്ടു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ ഉയിർത്തെഴുന്നേറ്റ്, ജീർണിച്ചുപോയ ആദത്തെയും എഴുന്നേല്പിച്ചു.",
    english: "The Son of Mary was laid in the tomb for three days, the Son of Mary; and Christ the King, whom Mary bore, rose and raised up Adam, who had decayed.",
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "സ്വർഗത്തിലേക്ക്, തന്നെ അയച്ചവന്റെ അടുക്കലേക്ക്, കയറി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവിടെ വലതുഭാഗത്ത് ഇരുന്നു.",
    english: "The Son of Mary ascended to heaven, to him who sent him, the Son of Mary; and Christ the King, whom Mary bore, sat down there at the right hand.",
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    malayalam: "പാറേക്ലേത്തായായ റൂഹായെ ശിഷ്യന്മാരുടെമേൽ അയച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവരെ ജ്ഞാനികളാക്കി.",
    english: "The Son of Mary sent the Spirit, the Paraclete, the Son of Mary, upon the disciples; and Christ the King, whom Mary bore, made them wise.",
  },
];

export const MALABAR: HymnStanza[] = [
  {
    title: "The birth at Bethlehem",
    syriac: ["ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܒܓ݂ܵܘ ܒܹܝܬ݂ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എസ്സിലദിലൻ ബറുമറിയം ബ്‌ഗാവു ബേസ്ലഹം ബറുമറിയം", "വെസ്സാഉ മ്‌ഗുശെ ലീക്കാർ സെഗദസെ ദ്‌മൽക്കാ മിശിഹാ ദ്‌യെൽ ദസ് മറിയം"],
    malayalam: "നമുക്കായി ജനിച്ചു മറിയത്തിന്റെ പുത്രൻ, ബേത്‌ലഹേമിൽ, മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ ആദരിച്ച് ആരാധിക്കാൻ ജ്ഞാനികൾ വന്നു.",
    english: "Born to us is the Son of Mary, in Bethlehem, the Son of Mary; and the Magi came to honour and worship Christ the King, whom Mary bore.",
  },
  {
    title: "The angels and the shepherds",
    syriac: ["ܐܲܚܸܬ݂ ܥܝܼܪܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܩܘܼܠܵܣ ܝܲܠܕܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܙܲܡܸܢܘ ܠܪ̈ܵܥܵܘܵܬ݂ܵܐ ܠܣܸܓ݂ܕܬܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ആഹെസ് ഈറെ ബറുമറിയം ല്ലകൂലാസ് യൽദ്ദെ ബറുമറിയം", "ഉസമ്മൻ ല്ലറാ ആവാസാ ല്ലസെഗ്‌ദസെ ദ്‌മൽക്കാ മിശിഹാ …"],
    malayalam: "തന്റെ പിറവിയെ സ്തുതിക്കാൻ മാലാഖമാരെ ഇറക്കി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ ആരാധിക്കാൻ അവർ ഇടയന്മാരെ ക്ഷണിച്ചു.",
    english: "The Son of Mary brought down the angels to praise his birth, the Son of Mary; and they invited the shepherds to worship Christ the King, whom Mary bore.",
  },
  {
    title: "The manger",
    syriac: ["ܒܲܟܲܪ ܘܲܩܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܢܵܛܪ̈ܲܝ ܥܵܢ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܣܓ݂ܸܕܘ ܒܐܘܼܪܝܵܐ ܠܪܵܥܝܵܐ ܪܲܒܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ബക്കർ വാക്രാ ബറുമറിയം ല്ലനാത്രൈ ആനാ ബറുമറിയം", "വസ്‌ഗെദ് ബുറിയാ ല്ലറായാ റമ്പാ മൽക്കാ മിശിഹാ …"],
    malayalam: "ആട്ടിൻകൂട്ടങ്ങളുടെ കാവൽക്കാരെ ആദ്യം വിളിച്ചു മറിയത്തിന്റെ പുത്രൻ; വലിയ ഇടയനെ, മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ, അവർ പുൽത്തൊട്ടിയിൽ ആരാധിച്ചു.",
    english: "The Son of Mary first called the keepers of the flocks, the Son of Mary; and at the manger they worshipped the great Shepherd, Christ the King, whom Mary bore.",
  },
  {
    title: "The star",
    syriac: ["ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܫܬܵܘܕܲܥܘ ܗ݇ܘܵܘ ܡܓ݂ܘܼܫܲܝ̈ ܦܵܪܹܣ ܕܲܢܚܸܬ݂ ܠܐܲܪܥܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹാവീ കൌക്ക്വെ ബറുമറിയം അക് നിവിയൂസാ ബറുമറിയം", "വെ സ്‌തൗ ദാവാവു മ്‌ഗുശൈ പാറേസ് ദനഹെസ്‌ലറ ആ മൽക്കാ മിശിഹാ ദ്‌യൽ ദസ് മറിയം"],
    malayalam: "പ്രവചനപ്രകാരം തന്റെ നക്ഷത്രം കാണിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ ഭൂമിയിലേക്ക് ഇറങ്ങിവന്നു എന്ന് പേർഷ്യയിലെ ജ്ഞാനികൾ മനസ്സിലാക്കി.",
    english: "The Son of Mary showed his star, according to the prophecy, the Son of Mary; and the Magi of Persia understood that Christ the King, whom Mary bore, had come down to the earth.",
  },
  {
    title: "Herod and the flight to Egypt",
    syriac: ["ܐܲܙܝܼܥ ܠܡܲܠܟܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܘܲܒ݂ܥܵܝܗܝ ܠܩܸܛܠܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܦܩܲܕ ܠܡܲܠܲܐܟ݂ܹܗ ܘܙܲܗܲܪ ܠܝܵܘܣܸܦ ܕܢܲܥ݇ܪܩܝܼܘܗܝ ܠܡܸܨܪܹܝܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അസ്സി ല്ലമൽക്കാ ബറുമറിയം വൌ ആയി ല്ലകെത്തിലെ ബറുമറിയം", "പ്‌ക്കദ് ല്ലാ മാലാകെ ഊസാഹറ് ല്ലയൌസേപ്പ് ദ്‌നർക്കിയു ല്ല് മെസ്‌റേൻ മൽക്കാ മിശിഹാ ദ്‌യെൽ ദസ് മറിയം"],
    malayalam: "രാജാവിനെ അസ്വസ്ഥനാക്കി മറിയത്തിന്റെ പുത്രൻ; രാജാവ് അവനെ കൊല്ലാൻ അന്വേഷിച്ചു. അവൻ തന്റെ മാലാഖയോടു കല്പിച്ചു; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെയുംകൊണ്ട് ഈജിപ്തിലേക്ക് ഓടിപ്പോകാൻ മാലാഖ യൗസേപ്പിനു മുന്നറിയിപ്പു നൽകി.",
    english: "The Son of Mary troubled the king, who sought to kill him, the Son of Mary; he commanded his angel, who warned Joseph to flee to Egypt with Christ the King, whom Mary bore.",
  },
  {
    title: "The Holy Innocents",
    syriac: ["ܩܲܪܸܒ݂ ܕܸܒ݂ܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܐܲܒ݂ܘܼܗܝ ܟܲܣܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܵܢܩܲܝ̈ ܚܲܠܒ݂ܵܐ ܕܐܸܬܕܒܸܚܘ ܒܡܹܐܬ݂ܝܹܗ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കാറെവു ദെവുഹാ ബറുമറിയം ലാബൂയി കസിയാ ബറുമറിയം", "യാന്‌ക്കൈഹൽബാ ദെസ് ദ്‌ബഹ് ബ്‌മേസിയെ ദ്‌മൽക്കാ …"],
    malayalam: "മറഞ്ഞിരിക്കുന്ന തന്റെ പിതാവിനു ബലിയർപ്പിച്ചു മറിയത്തിന്റെ പുത്രൻ: മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെ വരവിൽ കൊല്ലപ്പെട്ട, മുലകുടിക്കുന്ന പൈതങ്ങളെ.",
    english: "The Son of Mary offered a sacrifice to his hidden Father, the Son of Mary: the suckling children who were slain at the coming of Christ the King, whom Mary bore.",
  },
  {
    title: "The Baptism",
    syriac: ["ܥܡܲܕ ܗ݇ܘܵܐ ܒܝܘܿܪܕܢܵܢ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܘܿܚܲܢܵܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܢܚܸܬ݂ ܥܠܵܘܗܝ ܪܘܼܚܵܐ ܕܩܘܼܕܫܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമദ്‌വാ ബ്‌യോർദിനാൻ ബറുമറിയം മിൻ യോഹന്നാൻ ബറുമറിയം", "വനഹെസ് അലാവു റൂഹാദക്കുദിശാ മൽക്കാ മിശിഹാ …"],
    malayalam: "യോർദ്ദാനിൽ യോഹന്നാനിൽനിന്ന് മാമ്മോദീസാ സ്വീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെമേൽ പരിശുദ്ധ റൂഹാ ഇറങ്ങിവന്നു.",
    english: "The Son of Mary was baptised in the Jordan, by John, the Son of Mary; and the Holy Spirit came down upon him, Christ the King, whom Mary bore.",
  },
  {
    title: "The voice of the Father",
    syriac: ["ܣܗܸܕ ܥܠܵܘܗܝ ܐܲܒ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܫܡܲܝ̈ ܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܗܵܢܵܘ ܒܸܪܝ ܕܒܹܗ ܐܸܨܛܒ݂ܝܼܬ݂ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ ഹെദ് അലാവു ആബാ ബറുമറിയം മിൻശ്‌മൈ ശ്‌മായ്യ ബറുമറിയം", "ദ്‌ഹാനാവു ബേർ ദ്വെ എസ്‌ത്‌ബീസ് മൽക്കാ മിശിഹാ …"],
    malayalam: "ഉന്നത സ്വർഗത്തിൽനിന്ന് പിതാവ് മറിയത്തിന്റെ പുത്രനു സാക്ഷ്യം നൽകി: “ഇവൻ എന്റെ പുത്രനാകുന്നു, ഇവനിൽ ഞാൻ പ്രസാദിച്ചിരിക്കുന്നു”; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ.",
    english: "The Father bore witness to him, the Son of Mary, from the highest heavens, the Son of Mary: “This is my Son, in whom I am well pleased”, Christ the King, whom Mary bore.",
  },
  {
    title: "The blessing of the waters",
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܥܒ݂ܲܕ ܐܸܢܘܿܢ ܡܲܪܒܥܵܐ ܚܲܣܝܵܐ ܕܡܵܘܠܸܕ ܚܲܝܹ̈ܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കന്തെശ് മയ്യാ ബറുമറിയം ബ് മാമ്മോദീസെ ബറുമറിയം", "വാവദ് എന്നോൻ മറുബ ആ ഹസിയാദ് മൌലെദ് ഹയ്യെ മൽക്കാ …"],
    malayalam: "തന്റെ മാമ്മോദീസായാൽ വെള്ളത്തെ വിശുദ്ധീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അതിനെ ജീവനു ജന്മം നൽകുന്ന നിർമ്മലമായ ഗർഭപാത്രമാക്കി.",
    english: "The Son of Mary hallowed the waters by his baptism, the Son of Mary; and Christ the King, whom Mary bore, made them a pure womb that gives birth to life.",
  },
  {
    title: "The humility of Christ",
    syriac: ["ܐܲܡܸܟ݂ ܢܲܦܫܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܢܪܝܼܡ ܠܫܸܦܠܲܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܥܵܐ ܡ̣ܢ ܥܲܒ݂ܕܹܗ ܡܲܥܡܘܿܕܝܼܬ݂ܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["അമ്മെക് നൌശെ ബറുമറിയം ദനറീംല്ലശെപ്ലൻ ബറുമറിയം", "ബ് അമീൻ അവുദെ മാമ്മോദീസാ മൽക്കാ മിശിഹാ …"],
    malayalam: "നമ്മുടെ താഴ്ചയെ ഉയർത്താൻ സ്വയം താഴ്ത്തി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തന്റെ ദാസനോടു മാമ്മോദീസാ ചോദിച്ചു.",
    english: "The Son of Mary lowered himself to raise up our lowliness, the Son of Mary; Christ the King, whom Mary bore, asked baptism of his servant.",
  },
  {
    title: "The pattern of humility",
    syriac: ["ܛܘܼܦ̮ܣܵܐ ܝܲܗܒ݂ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܕܡܲܟܝܼܟ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܕܒܵܗ̇ ܡܢܝܼܚ ܠܐܲܒ݂ܵܐ ܕܢܸܗܘܹܐ ܐܲܚܹ̈ܐ ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["തുസ്സായവുലൻ ബറുമറിയം ദ്‌മിക്കീകൂസാ ബറുമറിയം", "ദ്‌ബാമ്‌നീഹ ലാബാദ്‌നെഹവെ ആഹദ്‌മൽക്കാ മിശിഹാ …"],
    malayalam: "എളിമയുടെ മാതൃക നമുക്കു നൽകി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായുടെ സഹോദരന്മാരായി നാം തീരേണ്ടതിന് അതിലൂടെ അവൻ പിതാവിനെ പ്രസാദിപ്പിക്കുന്നു.",
    english: "The Son of Mary gave us a pattern of humility, the Son of Mary, by which he pleases the Father, so that we may become brothers of Christ the King, whom Mary bore.",
  },
  {
    title: "The Fast",
    syriac: ["ܨܵܡ ܗ݇ܘܵܐ ܒܡܲܕܒܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܐܲܪܒܥܝܼܢ ܝܵܘܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܫܲܦܸܠ ܘܲܙܟܵܐ ܠܐܵܟܹܠܩܲܪܨܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സാം വാബ്‌മദുബ്ര ബറുമറിയം അർബ് ഈൻ യൌമ്മീൻ ബറുമറിയം", "ഉശപ്പൽവസ്‌കാല കേൽക്കറുസാ മൽക്കാ മിശിഹാ …"],
    malayalam: "മരുഭൂമിയിൽ നാല്പതു ദിവസം ഉപവസിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ പിശാചിനെ താഴ്ത്തി ജയിച്ചു.",
    english: "The Son of Mary fasted in the desert for forty days, the Son of Mary; and Christ the King, whom Mary bore, humbled and conquered the devil.",
  },
  {
    title: "Mount Tabor",
    syriac: ["ܚܵܘܝܼ ܫܘܼܒ݂ܚܹܗ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܛܘܼܪ ܬܵܒܘܿܪ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܸܬ݂ܚܙܝܼ ܠܡܘܼܫܹܐ ܐܵܦ ܐܹܠܝܼܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹാവീശൂഹെ ബറുമറിയം അൽത്തൂർ താബോർ ബറുമറിയം", "വെസഹസില്ലമൂശെ ആപ്പ് ഏലിയാ മൽക്കാ മിശിഹാ …"],
    malayalam: "താബോർ മലയിൽ തന്റെ മഹത്വം കാണിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ മോശയ്ക്കും ഏലിയായ്ക്കും പ്രത്യക്ഷനായി.",
    english: "The Son of Mary showed his glory on Mount Tabor, the Son of Mary; and Christ the King, whom Mary bore, appeared to Moses and also to Elijah.",
    added: true,
  },
  {
    title: "Hosanna Sunday",
    syriac: ["ܪܟܸܒ݂ ܥܲܠ ܥܝܼܠܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܠ ܠܐܘܿܪܸܫܠܸܡ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܲܠܣܘܼܗܝ ܫܲܒ݂ܪܹ̈ܐ ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["റ്‌കേവു അൽ ഈലാ ബറുമറിയം അല്ലോർശ്ലെം ബറുമറിയം", "ഉ കൽസൂനി ശൌറെ ബോശാനൈഹോൻ മൽക്കാ മിശിഹാ …"],
    malayalam: "കഴുതക്കുട്ടിയുടെ പുറത്തേറി ജറുസലേമിൽ പ്രവേശിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായെ പൈതങ്ങൾ ഓശാന പാടി സ്തുതിച്ചു.",
    english: "The Son of Mary rode on a colt and entered Jerusalem, the Son of Mary; and children praised Christ the King, whom Mary bore, with their hosannas.",
  },
  {
    title: "The Pasch",
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܐܲܫܠܸܡ ܦܲܓ݂ܪܹܗ ܒܠܲܚܡܵܐ ܘܚܲܡܪܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഏകൽ പെസഹാ ബറുമറിയം അംതൽ മീദാവു ബറുമറിയം", "വശ്ലെം പഗറെ ബ്‌ലഹമ്മാ ഉഅമറാ മൽക്കാ മിശിഹാ …"],
    malayalam: "തന്റെ ശിഷ്യന്മാരോടുകൂടെ പെസഹാ ഭക്ഷിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അപ്പത്തിലും വീഞ്ഞിലും തന്റെ ശരീരം ഏല്പിച്ചുതന്നു.",
    english: "The Son of Mary ate the Pasch with his disciples, the Son of Mary; and Christ the King, whom Mary bore, gave up his body in bread and wine.",
  },
  {
    title: "The Passion",
    syriac: ["ܚܲܫ ܒܲܙܩܝܼܦܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܝܗ݇ܘܼܕ݂ܵܝܹ̈ܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܸܢ ܪܹܫܹܗ ܘܐܲܫܠܸܡ ܪܘܼܚܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ഹശ്ശ ബസ്‌കീപ്പാ ബറുമറിയം മിൻ യൂദായെ ബറുമറിയം", "അർക്കെൻ റേശെ വശ്‌ളെം റൂഹെ മൽക്കാ മിശിഹാ …"],
    malayalam: "യഹൂദരാൽ സ്ലീവായിൽ പീഡ സഹിച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തല ചായ്ച്ച് ആത്മാവിനെ ഏല്പിച്ചു.",
    english: "The Son of Mary suffered on the Cross, at the hands of the Jews, the Son of Mary; Christ the King, whom Mary bore, bowed his head and gave up his spirit.",
  },
  {
    title: "The Resurrection",
    syriac: ["ܐܸܬ݁ܬ݁ܣܝܼܡ ܒܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܬܠܵܬ݂ܵܐ ܝܵܘܡܝܼ̈ܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܩܵܡ ܘܐܲܩܝܼܡܹܗ ܠܐܵܕ݂ܵܡ ܕܲܒ݂ܠܝܼ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എത്ത്‌സീംബ്‌കൌറാ ബറുമറിയം ത്‌ലാസായൌമ്മീൻ ബറുമറിയം", "ഉക്കാം വക്കീമ്മെ ലാദംദൌലി മൽക്കാ മിശിഹാ …"],
    malayalam: "മൂന്നു ദിവസം കബറിൽ വയ്ക്കപ്പെട്ടു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ ഉയിർത്തെഴുന്നേറ്റ്, ജീർണിച്ചുപോയ ആദത്തെയും എഴുന്നേല്പിച്ചു.",
    english: "The Son of Mary was laid in the tomb for three days, the Son of Mary; and Christ the King, whom Mary bore, rose and raised up Adam, who had decayed.",
  },
  {
    title: "The victory over death",
    syriac: ["ܩܵܡ ܡ̣ܢ ܩܲܒ݂ܪܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܒܙܲܗܪܵܐ ܪܲܒܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܲܙܟܵܝܗܝ ܠܡܵܘܬܵܐ ܒܝܲܕ ܩܝܵܡܬܹܗ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["കാംമിൻ കൌറാ ബറുമറിയം ബ്‌സഹറാ റമ്പാ ബറുമറിയം", "വസുകായില്ലമൌത്താ ബ്‌യദ് ക്യംതെ മൽക്കാ മിശിഹാ …"],
    malayalam: "വലിയ ശോഭയോടെ കബറിൽനിന്ന് ഉയിർത്തെഴുന്നേറ്റു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ തന്റെ ഉയിർപ്പിനാൽ മരണത്തെ ജയിച്ചു.",
    english: "The Son of Mary rose from the tomb in great splendour, the Son of Mary; and Christ the King, whom Mary bore, conquered death by his resurrection.",
    added: true,
  },
  {
    title: "The Ascension",
    syriac: ["ܣܠܸܩ ܠܲܫܡܲܝܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܠܘܵܬ݂ ܫܵܠܘܿܚܹܗ ܒܲܪ ܡܲܪܝܲܡ.", "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["സ്‌ലെക്ക്‌ലശുമയ്യാ ബറുമറിയം ല്ലവാസ് ശാലോഹെ ബറുമറിയം", "വീസെവു തമ്മൻ മിൻയമ്മീനാ മൽക്കാ മിശിഹാ …"],
    malayalam: "സ്വർഗത്തിലേക്ക്, തന്നെ അയച്ചവന്റെ അടുക്കലേക്ക്, കയറി മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവിടെ വലതുഭാഗത്ത് ഇരുന്നു.",
    english: "The Son of Mary ascended to heaven, to him who sent him, the Son of Mary; and Christ the King, whom Mary bore, sat down there at the right hand.",
  },
  {
    title: "Pentecost",
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܥܲܠ ܬܲܠܡܝܼܕܹ̈ܐ ܘܚܲܟܸܡ ܐܸܢܘܿܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ശന്തറ് റൂഹാ ബറുമറിയം പാറേക്ക്‌ലേത്താ ബറുമറിയം", "അൽ തൽമീദെ ഉഹക്കെം എന്നോൻ മൽക്കാ മിശിഹാ …"],
    malayalam: "പാറേക്ലേത്തായായ റൂഹായെ ശിഷ്യന്മാരുടെമേൽ അയച്ചു മറിയത്തിന്റെ പുത്രൻ; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ അവരെ ജ്ഞാനികളാക്കി.",
    english: "The Son of Mary sent the Spirit, the Paraclete, the Son of Mary, upon the disciples; and Christ the King, whom Mary bore, made them wise.",
  },
  {
    title: "The finding of the Cross",
    syriac: ["ܐܸܫܬܟܲܚ ܩܲܝܣܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܕܲܨܠܝܼܒܘܼܬ݂ܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܲܬ݂ܠܵܬܲܥܣܲܪ ܒܐܝܼܠܘܿܠ ܝܲܪܚܵܐ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["എസ്‌ത്‌ക്കഹ് കൈസാ ബറുമറിയം ദസ്ലീബുസാക് ബറുമറിയം", "ബസ്‌ലത്താസറ് ബീലോൽ യറഹാ മൽക്കാ മിശിഹാ …"],
    malayalam: "മറിയത്തിന്റെ പുത്രാ, നീ ക്രൂശിക്കപ്പെട്ട മരം ഈലോൽ മാസം പതിമൂന്നാം തീയതി കണ്ടെത്തപ്പെട്ടു; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹായേ.",
    english: "The wood of your crucifixion was found, Son of Mary, on the thirteenth of the month of Īlōl, Christ the King, whom Mary bore.",
    added: true,
  },
  {
    title: "The Church",
    syriac: ["ܡܟܲܪ ܠܹܗ ܟܲܠܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ: ܥܹܕܲܬ݂ ܩܘܼܕܫܵܐ ܒܲܪ ܡܲܪܝܲܡ.", "ܒܝܲܕ ܫܸܡܥܘܿܢ ܟܹܐܦܵܐ ܒܲܪ ܝܵܘܢܵܢ ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["മ്മ്‌കർല്ലെ കൽസാ ബറുമറിയം ഏദസ്‌ക്കുദിശാ ബറുമറിയം", "ബ്‌യദ് ശെമഓൻ കേപ്പാ ബറ്‌യൌനാൻ മൽക്കാ മിശിഹാ …"],
    malayalam: "വിശുദ്ധ സഭയെ തന്റെ മണവാട്ടിയായി വിവാഹനിശ്ചയം ചെയ്തു മറിയത്തിന്റെ പുത്രൻ, യൗനാന്റെ പുത്രനായ ശെമഓൻ കേപ്പാവഴി; മറിയം പ്രസവിച്ച രാജാവായ മിശിഹാ.",
    english: "The Son of Mary betrothed to himself a bride, the holy Church, the Son of Mary, through Simon Kēpā, son of Jonah; Christ the King, whom Mary bore.",
    added: true,
  },
  {
    title: "The closing praise",
    syriac: ["ܫܘܼܒ݂ܚܵܐ ܠܲܫܡܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ: ܡ̣ܢ ܟܠ ܦܘܼܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ.", "ܢܸܩܥܹܐ ܘܢܹܐܡܲܪ ܒܲܚܕ݂ܵܐ ܫܵܘܝܘܼ: ܒܪܝܼܟ݂ ܗ݇ܘܼ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"],
    letters: ["ശൂഹാ ലശ്‌മാക് ബറുമറിയം മിൻകോൽ പൂമ്മീൻ ബറുമറിയം", "നെക്ക് ഏ ഉനേമ്മറ് ബഹദാ ശവിയൂ ബ്രീകൂ മിശിഹാ …"],
    malayalam: "മറിയത്തിന്റെ പുത്രാ, എല്ലാ അധരങ്ങളിലുംനിന്ന് നിന്റെ നാമത്തിനു സ്തുതി. നമുക്ക് ഏകസ്വരത്തിൽ വിളിച്ചുപറയാം: മറിയം പ്രസവിച്ച മിശിഹാ വാഴ്ത്തപ്പെട്ടവനാകുന്നു.",
    english: "Glory to your name, Son of Mary, from all mouths, Son of Mary. Let us cry out and say with one accord: Blessed is Christ, whom Mary bore.",
    added: true,
  },
  {
    title: "The ending",
    syriac: ["ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ: ܐܵܡܹܝܢ ܘܐܵܡܹܝܢ ܒܲܪ ܡܲܪܝܲܡ܀"],
    letters: ["ല്ല ആലം അൽമീൻ ബറുമറിയം ആമ്മേനുവാമ്മേൻ ബറുമറിയം"],
    malayalam: "എന്നുമെന്നേക്കും, മറിയത്തിന്റെ പുത്രാ; ആമ്മേൻ, ആമ്മേൻ, മറിയത്തിന്റെ പുത്രാ.",
    english: "For ever and ever, Son of Mary. Amen and Amen, Son of Mary.",
  },
];

export const WEDDING: HymnStanza[] = [
  {
    syriac: ["ܒܲܪ ܡܲܪܝܲܡ ܒܲܪ ܡܲܪܝܲܡ", "ܒܲܪ ܐܲܠܵܗܵܐ ܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ"],
    malayalam: "മറിയത്തിന്റെ പുത്രൻ, മറിയത്തിന്റെ പുത്രൻ, മറിയം പ്രസവിച്ച ദൈവപുത്രൻ.",
    english: "Son of Mary, Son of Mary, the Son of God whom Mary bore.",
  },
  {
    syriac: ["ܐܵܘܥܝܼ ܣܵܘܟܹܐ ܒܲܪ ܡܲܪܝܲܡ", "ܐܲܝܟ݂ ܢܒ݂ܝܼܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "പ്രവചനപ്രകാരം ശാഖകൾ മുളപ്പിച്ചു മറിയത്തിന്റെ പുത്രൻ.",
    english: "The Son of Mary brought forth branches, according to the prophecy.",
  },
  {
    syriac: ["ܩܲܕܸܫ ܡܲܝ̈ܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܒܡܲܥܡܘܿܕܝܼܬܹܗ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "തന്റെ മാമ്മോദീസായാൽ വെള്ളത്തെ വിശുദ്ധീകരിച്ചു മറിയത്തിന്റെ പുത്രൻ.",
    english: "The Son of Mary hallowed the waters by his baptism.",
  },
  {
    syriac: ["ܫܲܕܲܪ ܪܘܼܚܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܦܵܪܲܩܠܹܝܛܵܐ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "പാറേക്ലേത്തായായ റൂഹായെ അയച്ചു മറിയത്തിന്റെ പുത്രൻ.",
    english: "The Son of Mary sent the Spirit, the Paraclete.",
  },
  {
    syriac: ["ܐܸܟܲܠ ܦܸܨܚܵܐ ܒܲܪ ܡܲܪܝܲܡ", "ܥܲܡ ܬܲܠܡܝܼܕ݂ܵܘ̈ܗܝ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "തന്റെ ശിഷ്യന്മാരോടുകൂടെ പെസഹാ ഭക്ഷിച്ചു മറിയത്തിന്റെ പുത്രൻ.",
    english: "The Son of Mary ate the Pasch with his disciples.",
  },
  {
    syriac: ["ܫܘܼܒ݂ܚܵܐ ܠܲܫܡܵܟ݂ ܒܲܪ ܡܲܪܝܲܡ", "ܡ̣ܢ ܟܠ ܦܘܼܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "മറിയത്തിന്റെ പുത്രാ, എല്ലാ അധരങ്ങളിലുംനിന്ന് നിന്റെ നാമത്തിനു സ്തുതി.",
    english: "Glory to your name, Son of Mary, from all mouths.",
  },
  {
    syriac: ["ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ ܒܲܪ ܡܲܪܝܲܡ", "ܐܵܡܹܝܢ ܘܐܵܡܹܝܢ ܒܲܪ ܡܲܪܝܲܡ"],
    malayalam: "എന്നുമെന്നേക്കും, മറിയത്തിന്റെ പുത്രാ; ആമ്മേൻ, ആമ്മേൻ.",
    english: "For ever and ever, Son of Mary. Amen and Amen.",
  },
];

export const TURKIC_REFRAIN: TurkicStanza = {
  syriac: ["ܙܹܗ ܡܲܪܝܲܡ. ܦܵܟ݁ ܡܲܪܝܲܡ. ܢܘܼܪ ܡܲܪܝܲܡ. ܫܵܗܡܲܪܘܵܪܝܼܕ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
  latin: ["zäh maryam pak maryam. nur maryam šah märwarid maryam dogmıš"],
  malayalam: "മഹനീയയായ മറിയം, നിർമ്മലയായ മറിയം, പ്രകാശമായ മറിയം; രാജാവിന്റെ മുത്ത് മറിയത്തിൽനിന്നു ജനിച്ചു.",
  english: "Glorious Mary, pure Mary, Mary of light; the King’s pearl was born of Mary.",
};

export const YOUKHANA_REFRAIN = {
  syriac: ["ܙܹܗ ܡܲܪܝܲܡ. ܦܲܟ ܡܲܪܝܲܡ. ܢܘܼܪ ܡܲܪܝܲܡ. ܫܲܗܡܲܪܘܵܪܝܼ ܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
  latin: "zēh maryam. pak maryam. nur maryam. šahmarwārī maryam duğmīš",
};

export const YOUKHANA: YoukhanaStanza[] = [
  {
    syriac: ["ܕܘܼܓ݂ܵܢܵܐ ܕܘܼܓ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܹܝܠ ܓܘܿܢ ܨܢܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܬܲܓ݂ܪܝܼ ܒܘܼܚܲܕܢܵܐ ܒܘܼܢܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["duğānā duğmīš", "ēl gōn ṣnāmīš", "tağrī buḥadnā bunarmīš"],
    note: "In the second line *il gün*, “the people”, is the same, but the verb is a different one. The third line has nothing of the khans and lords, and its meaning is not clear.",
  },
  {
    syriac: ["ܝܘܿܚܲܢܵܢ ܐܵܓ݂ܵܐ ܓ݂ܵܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܥܡܵܕ݂ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܟܵܘܵܢ ܠܲܪܐܝܘܿܠ ܓܘܼܪܣܲܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܿܓ݂ܡܝܼܫ."],
    latin: ["yōḥanān āğā ğālmīš", "ʿmāḏ īlāmīš", "arkāwān laryōl gursatmīš"],
    note: "The same text. The word for the Christians is written *arkāwān*, and its ending *lar* stands with the next word.",
  },
  {
    syriac: ["ܩܸܪܟ݂ܓ̰ܘܿܢ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܗܹܐܓ̰ ܝܸܡܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܫܲܝܛܵܢܝܼ ܐܘܼܢܛܵܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["qerxǧōn duṭmīš", "hēǧ yemāmīš", "šayṭānī unṭāmīš"],
    note: "The line on the desert is missing. The rest of the stanza is spread over all three lines.",
  },
  {
    syriac: ["ܩܘܼܠܵܢܵܐ ܡܝܼܢܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܩܘܼܕܲܣܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܝܲܫ ܐܘܿܫܲܓܠܲܪ ܐܘܿܫܲܥܢܲܬ݁ ܐܵܓ݂ܵܓܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["qulānā mīnmīš", "qudasā gīrmīš", "yaš ōšaglar ōšaʿnat āğāgarmīš"],
    note: "The same text, except that the boys are called *ōšaglar*, “children”, and not *oglanlar*. Mingana 51 may have the same word.",
  },
  {
    syriac: ["ܬܲܠܡܝܼܕ݂ ܠܲܪ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܦܸܨܵܚ ܛܘܿܝ ܐܝܼܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܘܿ ܙܝܼ ܐܹܝܠ ܒܲܐ ܐܝܼܠ ܩܘܼܪܒܵܢ ܛܲܦܫܘܿܠܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["talmīḏ lar yağlmīš", "peṣāḥ ṭōy īlāmīš", "ō zī ēl ba īl qurbān ṭapšōlmīš"],
    note: "The first two lines are the same. In the third, the words *özni adabilä* have become a row of short syllables, and their sense is lost.",
  },
  {
    syriac: ["ܓܘܼܗܘܼܕܠܲܪ ܕܘܼܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܵܓ݂ܵܓ݂ܵܐ ܐܲܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܝܼܠܓܘܿܢ ܓܘܼܓܬܵܐ ܓܘܼܡܣܘܿܢ ܓܘܼܗܘܼܕܠܲܪ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["guhudlar duṭmīš", "āğāğā aṣmīš", "īlgōn gugtā gumsōn guhudlar"],
    note: "The verb of the first line is *dutmıš*, “took”, as in Mingana 51. In the third line *gugtā*, “in the sky”, can be recognised, and the Jews are named again at the end.",
  },
  {
    syriac: ["ܐܘܿܠܘܿܡܵܐ ܓܝܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܘܿܓܓܘܿܢ ܢܲܛܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܵܦ ܐܵܕܵܡܝܼ ܙܘܼܢܕܵܢܕܵܢ ܩܘܼܪܛܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["ōlōmā gīrmīš", "ōggōn naṭmīš", "āp ādāmī zundāndān qurṭarmīš"],
    note: "The same text. The last verb is *qurtarmıš*, “freed”, as in some manuscripts of the edition.",
  },
  {
    syriac: ["ܒܘܼܠܘܼܛܵܐ ܐܘܼܬ݂ܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܝܘܹܟܵܠ ܓܲܝܟ݂ܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܟ݂ܵܢ ܠܲܪ ܒܲܓܠܲܪ ܐܵܓ݂ܵܐ ܓܲܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["buluṭā uṯurmīš", "ywēkāl gayxmīš", "xān lar baglar āğā garmīš"],
    note: "In the third line there are khans, lords and aghas in place of the angels. The edition has these titles in the stanza for Yaldā.",
  },
  {
    syriac: ["ܐܘܿܓܵܓܘܿܢ ܠܲܪ ܕܘܼܨܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܐܝܼܵܠܵܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܒܘܼܢܵܐ ܩܵܬ݂ܘܿܠܝܼܩܵܐ ܪܘܼܚܩܘܼܕܣܵܐ ܩܲܘܠ ܐܝܼܵܠܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["ōgāgōn lar duṣmīš", "iyālāmīš", "abunā qāṯōlīqā ruḥqudsā qawl iyālmīš"],
    note: "The word *arqil* is missing in the second line. The third names an abuna and a catholicos together with the Holy Spirit, and ends with a different verb.",
  },
  {
    syriac: ["ܗܹܠܹܢܹܐ ܟ݂ܵܬܘܿܢ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟ݂ܵܓ̰ܝܼ ܠܲܪ ܛܲܦܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܡܝܼܢ ܬܘܼܡܵܢ ܠܲܪܡܵܠ ܐܘܼܢܕܵܐ ܕܲܓ݂ܬ݁ܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["hēlēnē xātōn yağlmīš", "xāǧī lar ṭapmīš", "mīn tumān larmāl undā dağtmīš"],
    note: "The first line has “gathered” in place of “came”. The third line is discussed above.",
  },
  {
    syriac: ["ܬܲܠܡܝܼܕ݂ ܠܲܪ ܝܲܓ݂ܠܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ. ܟܝܼܠܝܼܣܵܐ ܠܲܕܩܘܼܪܡܝܼܫ ܒܲܪ ܡܲܪܝܲܡ.", "ܐܲܪܢܲܡܲܙܟܲܒܘܼܢ ܠܲܪ ܛܲܦܫܘܼܪܡܝܼܫ. ܟ݂ܵܢܡܹܣ ܥܝܼܣܵܐ ܕܡܲܪܝܲܡ ܕܘܼܓ݂ܡܝܼܫ."],
    latin: ["talmīḏ lar yağlmīš", "kīlīsā ladqurmīš", "arnamazkabun lar ṭapšurmīš"],
    note: "The first two lines are the same. In the third, *namaz*, “prayer”, can be recognised, but the verb is that of stanza 5, “offered”, and there is nothing about miracles.",
  },
];
