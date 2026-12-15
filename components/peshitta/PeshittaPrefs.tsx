"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { NameLang } from "@/lib/peshitta";
import { DEFAULT_FONTS, TRANSLATIONS, type Column } from "@/lib/peshitta-fonts";
import { cn } from "@/lib/utils";

interface Prefs {
  lang: NameLang;
  andumalil: boolean;
  modern: boolean;
  koonammakkal: boolean;
  uppani: boolean;
  /** The Malabar reading of the Syriac, where there is one */
  malabar: boolean;
  /** Size of each text, as an index in SIZES */
  sizes: Record<Column, number>;
  /** Size of the list of books, as an index in SIZES */
  list: number;
  /** Font of each text, by its id */
  fonts: Record<Column, string>;
  /** Line spacing of the Syriac text, as an index in SYRIAC_LINES */
  syriacLine: number;
  /** The Syriac with its vowels and points (the default), or only the letters */
  vowels: boolean;
  /** Reading mode: no menus, no space between the verses */
  reading: boolean;
  /** 2 while Mani Kathanar (1940) was shown dotless by default (7 December 2026), 3 since it is Rachana with the dot again, 4 since the translations share one font menu and one size (8 December 2026) */
  version: number;
}

export const SIZES = [0.8, 0.9, 1, 1.15, 1.3, 1.5];

/** Line spacing of the Syriac text, as a multiple of its size */
export const SYRIAC_LINES = [
  { name: "Tight", height: 1.5 },
  { name: "Normal", height: 1.75 },
  { name: "Wide", height: 2 },
  { name: "Wider", height: 2.3 },
  { name: "Widest", height: 2.6 },
];

const KEY = "peshitta-prefs";
const DEFAULT_SIZES: Record<Column, number> = { s: 2, a: 2, m: 2, k: 2, u: 2, r: 2 };
const DEFAULTS: Prefs = {
  lang: "en",
  andumalil: true,
  modern: true,
  koonammakkal: true,
  uppani: true,
  malabar: true,
  sizes: DEFAULT_SIZES,
  list: 2,
  fonts: DEFAULT_FONTS,
  syriacLine: 1,
  vowels: true,
  reading: false,
  version: 4,
};

/** What changes, or how it follows from the choices so far */
type Change = Partial<Prefs> | ((prefs: Prefs) => Partial<Prefs>);

const PrefsContext = createContext<{
  prefs: Prefs;
  setPrefs: (change: Change) => void;
}>({ prefs: DEFAULTS, setPrefs: () => {} });

export const usePeshittaPrefs = () => useContext(PrefsContext);

/** Keeps the reader's choices while going from chapter to chapter, and in this browser */
export function PeshittaPrefsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [prefs, set] = useState(DEFAULTS);
  // quick clicks one after another build on each other
  const latest = useRef(DEFAULTS);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      const next = {
        ...DEFAULTS,
        ...saved,
        sizes: { ...DEFAULT_SIZES, ...saved.sizes },
        fonts: { ...DEFAULT_FONTS, ...saved.fonts },
      };
      // every change stored all the fonts, so the dotless Rachana of version 2 was stored where nobody chose it
      if (saved.version === 2 && next.fonts.a === "rachana-dotless")
        next.fonts.a = DEFAULT_FONTS.a;
      // before version 4 each translation had its own font and size; now one choice holds for all of them
      if ((saved.version ?? 0) < 4) {
        const fonts = TRANSLATIONS.map((c) => next.fonts[c]);
        const own = TRANSLATIONS.every(
          (c) => next.fonts[c] === DEFAULT_FONTS[c],
        );
        if (!own && new Set(fonts).size > 1)
          for (const c of TRANSLATIONS) next.fonts[c] = DEFAULT_FONTS[c];
        for (const c of TRANSLATIONS) next.sizes[c] = next.sizes.a;
      }
      next.version = DEFAULTS.version;
      if (!["syr", "en", "ml"].includes(next.lang)) next.lang = DEFAULTS.lang;
      for (const c of ["s", "a", "m", "k", "u", "r"] as const)
        if (!SIZES[next.sizes[c]]) next.sizes[c] = c === "r" ? next.sizes.a : DEFAULT_SIZES[c];
      // the Malabar reading came later: it takes the font the other translations share, or its own
      if (!next.fonts.r)
        next.fonts.r = TRANSLATIONS.slice(0, 4).every((c) => next.fonts[c] === DEFAULT_FONTS[c])
          ? DEFAULT_FONTS.r
          : next.fonts.a;
      if (typeof next.malabar !== "boolean") next.malabar = DEFAULTS.malabar;
      if (!SIZES[next.list]) next.list = DEFAULTS.list;
      if (!SYRIAC_LINES[next.syriacLine]) next.syriacLine = DEFAULTS.syriacLine;
      if (typeof next.vowels !== "boolean") next.vowels = DEFAULTS.vowels;
      latest.current = next;
      set(next);
    } catch {
      // no storage: the defaults stay
    }
  }, []);

  const setPrefs = (change: Change) => {
    const before = latest.current;
    const next = {
      ...before,
      ...(typeof change === "function" ? change(before) : change),
    };
    latest.current = next;
    set(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // no storage: the choice holds until the page is left
    }
  };

  return <PrefsContext value={{ prefs, setPrefs }}>{children}</PrefsContext>;
}

/** Shows its children except on a chapter read in reading mode */
export function HideWhenReading({ children }: { children: React.ReactNode }) {
  const { prefs } = usePeshittaPrefs();
  const chapter = usePathname().split("/").filter(Boolean).length === 3;
  return prefs.reading && chapter ? null : children;
}

/** Font for names and numbers in the chosen script */
export const nameFont: Record<NameLang, string> = {
  syr: "font-east-syriac-mosul",
  en: "",
  ml: "font-['Noto_Sans_Malayalam']",
};

/** lang attribute for names and numbers */
export const nameLangCode: Record<NameLang, string> = {
  syr: "syc",
  en: "en",
  ml: "ml",
};

const CHOICES: { lang: NameLang; label: string; className: string }[] = [
  { lang: "syr", label: "ܣܘܪܝܝܐ", className: cn(nameFont.syr, "text-lg") },
  { lang: "en", label: "English", className: "text-sm" },
  { lang: "ml", label: "മലയാളം", className: cn(nameFont.ml, "text-sm") },
];

export function NameLangSwitch() {
  const { prefs, setPrefs } = usePeshittaPrefs();
  return (
    <div
      role="group"
      aria-label="Language of book names and chapter numbers"
      title="Language of book names and chapter numbers"
      className="inline-flex h-9 items-stretch rounded-lg border border-gray-200 bg-white p-0.5"
    >
      <span className="hidden items-center pl-2.5 pr-1 text-sm text-muted-foreground sm:flex">
        Names
      </span>
      {CHOICES.map((c) => (
        <button
          key={c.lang}
          type="button"
          lang={nameLangCode[c.lang]}
          aria-pressed={prefs.lang === c.lang}
          onClick={() => setPrefs({ lang: c.lang })}
          className={cn(
            "flex items-center rounded-md px-3 leading-none text-gray-600 transition-colors hover:text-primary",
            "focus-visible:outline-2 focus-visible:outline-primary",
            c.className,
            prefs.lang === c.lang && "bg-primary/10 text-primary",
          )}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
