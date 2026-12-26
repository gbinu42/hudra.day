import {
  ENGLISH_TEXTS,
  MALAYALAM_TEXTS,
  type Column,
} from "@/lib/peshitta-texts";

interface ReaderFont {
  id: string;
  name: string;
  className: string;
  /** Evens out the fonts, so that the letters stay about as large in each */
  scale: number;
  /** Comes with the reader's device, not with the site: offered only where it is found */
  local?: string;
  /** The text as this font can show it */
  adapt?: (text: string) => string;
}

const SYRIAC: ReaderFont[] = [
  {
    id: "mosul",
    name: "Mosul",
    className: "font-east-syriac-mosul",
    scale: 1,
  },
  {
    id: "mosul-joined",
    name: "Mosul, joined",
    className: "font-east-syriac-mosul-joined",
    scale: 1,
  },
  {
    id: "adiabene",
    name: "Adiabene",
    className: "font-east-syriac-adiabene",
    scale: 1.45,
  },
  {
    id: "ctesiphon",
    name: "Ctesiphon",
    className: "font-east-syriac-ctesiphon",
    scale: 1.35,
  },
  {
    id: "malankara",
    name: "Malankara",
    className: "font-east-syriac-malankara",
    scale: 1.5,
  },
  {
    id: "malankara-classical",
    name: "Malankara Classical",
    className: "font-east-syriac-malankara-classical",
    scale: 1.5,
  },
  { id: "idiqlat", name: "Idiqlat", className: "font-idiqlat", scale: 1.1 },
  {
    id: "edessa",
    name: "Estrangela Edessa",
    className: "font-estrangelo-edessa",
    scale: 1.45,
  },
  {
    id: "qenneshrin",
    name: "Estrangela Qenneshrin",
    className: "font-estrangelo-qenneshrin",
    scale: 1.25,
  },
];

/** The dot reph of the 1940 print as today's chillu: ൎ becomes ർ */
const dotless = (text: string) => text.replace(/ൎ/g, "ർ");

/** Malayalam MN cannot place the dot reph, nor ൿ before a vowel sign: ർ and ക instead */
const modernLetters = (text: string) =>
  dotless(text).replace(/ൿ(?=[ാ-ൌൗ])/g, "ക");

const MALAYALAM: ReaderFont[] = [
  {
    id: "rachana",
    name: "Rachana",
    className: "font-['Rachana']",
    scale: 1.25,
  },
  {
    id: "meera",
    name: "Meera",
    className: "font-['Meera']",
    scale: 1.25,
  },
  {
    id: "dyuthi",
    name: "Dyuthi",
    className: "font-['Dyuthi']",
    scale: 1.18,
  },
  {
    id: "anjali",
    name: "Anjali Old Lipi",
    className: "font-['Anjali_Old_Lipi']",
    scale: 1.07,
  },
  {
    id: "malayalam-mn",
    name: "Malayalam MN",
    className: "font-['Malayalam_MN','Noto_Sans_Malayalam']",
    scale: 1.2,
    local: "Malayalam MN",
    adapt: modernLetters,
  },
  {
    id: "manjari",
    name: "Manjari",
    className: "font-['Manjari']",
    scale: 1.12,
  },
  {
    id: "noto",
    name: "Noto Sans",
    className: "font-['Noto_Sans_Malayalam']",
    scale: 1,
  },
];

/** Uppani was set in a font that writes the vowel signs ു ൂ apart from the letter, as in today's script */
const NOTO_SERIF: ReaderFont = {
  id: "noto-serif",
  name: "Noto Serif",
  className: "font-['Noto_Serif_Malayalam']",
  scale: 1,
};

/**
 * One list for all the Malayalam translations, chosen once for all of them.
 * Mani Kathanar (1940) and the other old prints of Mannanam have the dot reph: each font with it, as printed, and dotless, named with ർ.
 * Short names, so that the menu stays narrow
 */
const TRANSLATION: ReaderFont[] = [...MALAYALAM, NOTO_SERIF].flatMap((f) => {
  const name = f.id === "anjali" ? "Anjali" : f.name;
  return f.adapt
    ? [f]
    : [
        { ...f, name },
        { ...f, id: `${f.id}-dotless`, name: `${name} ർ`, adapt: dotless },
      ];
});

const ENGLISH: ReaderFont[] = [
  {
    id: "serif",
    name: "Serif",
    className: "font-[Georgia,'Times_New_Roman',serif]",
    scale: 1,
  },
  {
    id: "sans",
    name: "Sans",
    className: "font-[system-ui]",
    scale: 1,
  },
];

/** The texts that share one font menu and one size: the Malayalam ones with the Malabar reading, and the English ones */
export const TOGETHER = {
  ml: ["r", ...MALAYALAM_TEXTS],
  en: ENGLISH_TEXTS,
} as const;

export const readerFonts: Record<Column, ReaderFont[]> = {
  s: SYRIAC,
  a: TRANSLATION,
  m: TRANSLATION,
  k: TRANSLATION,
  f: TRANSLATION,
  t: TRANSLATION,
  v: TRANSLATION,
  u: TRANSLATION,
  r: TRANSLATION,
  l: ENGLISH,
  d: ENGLISH,
  e: ENGLISH,
  n: ENGLISH,
  o: ENGLISH,
  c: ENGLISH,
  y: ENGLISH,
};

/** Each translation's own font, until a font is chosen for all of them */
export const DEFAULT_FONTS: Record<Column, string> = {
  s: "mosul",
  a: "rachana",
  m: "noto",
  k: "noto",
  f: "rachana",
  t: "rachana",
  v: "rachana",
  u: "noto-serif",
  r: "noto",
  l: "serif",
  d: "serif",
  e: "serif",
  n: "serif",
  o: "serif",
  c: "serif",
  y: "serif",
};

/** The chosen font; the default one if the choice is no longer offered */
export const readerFont = (column: Column, id: string): ReaderFont =>
  readerFonts[column].find((f) => f.id === id) ??
  readerFonts[column].find((f) => f.id === DEFAULT_FONTS[column])!;
