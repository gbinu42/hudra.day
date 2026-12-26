"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  UnfoldVertical,
  X,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  bareSyriac,
  chapterPath,
  firstVerse,
  formatNumber,
  getPeshittaBook,
  peshittaChapters,
  peshittaName,
  testaments,
  type VerseRow,
  type VerseText,
} from "@/lib/peshitta";
import {
  DEFAULT_FONTS,
  TOGETHER,
  readerFont,
  readerFonts,
} from "@/lib/peshitta-fonts";
import {
  COLUMNS,
  ENGLISH_TEXTS,
  MALAYALAM_TEXTS,
  TEXTS,
  type Column,
  type Translation,
} from "@/lib/peshitta-texts";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { cn } from "@/lib/utils";
import {
  NameLangSelect,
  SIZES,
  SYRIAC_LINES,
  nameFont,
  nameLangCode,
  usePeshittaPrefs,
} from "./PeshittaPrefs";
import { ReportDialog, ReportSelection, type Mistake } from "./ReportMistake";
import TextMenu from "./TextMenu";
import ChapterRecordings from "./ChapterRecordings";
import type { PeshittaRecording } from "@/lib/peshitta-recordings";

export default function ChapterReader({
  slug,
  chapter,
  rows,
  recordings = [],
}: {
  slug: string;
  chapter: number;
  rows: VerseRow[];
  recordings?: PeshittaRecording[];
}) {
  const router = useRouter();
  const { prefs, setPrefs } = usePeshittaPrefs();
  const { lang, reading } = prefs;

  // Escape leaves reading mode
  useEffect(() => {
    if (!reading) return;
    const leave = (e: KeyboardEvent) =>
      // an open menu takes the first Escape for itself
      e.key === "Escape" && !e.defaultPrevented && setPrefs({ reading: false });
    addEventListener("keydown", leave);
    return () => removeEventListener("keydown", leave);
  }, [reading, setPrefs]);

  // fonts of the device that the site can use
  const [found, setFound] = useState<string[]>([]);
  useEffect(() => {
    for (const { local } of Object.values(readerFonts).flat())
      if (local)
        new FontFace("local-check", `local("${local}")`).load().then(
          () => setFound((f) => (f.includes(local) ? f : [...f, local])),
          () => {}, // not on this device
        );
  }, []);

  const [mistake, setMistake] = useState<Mistake>();

  // The bar stays in view; its height changes with the width of the window and the texts shown
  const page = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const measure = () => {
      page.current?.style.setProperty(
        "--bar",
        `${bar.current?.offsetHeight}px`,
      );
    };
    const observer = new ResizeObserver(measure);
    if (bar.current) observer.observe(bar.current);
    return () => observer.disconnect();
  }, []);

  const book = getPeshittaBook(slug)!;
  // most of the translations have only some of the books
  const has = (c: Column) => rows.some((r) => r[c]);
  const { malabar } = prefs;
  // Each Syriac verse with the chosen texts below it, one below the other, each with its name when there are several: the Malabar reading, then the translations
  const chosen = COLUMNS.filter(
    (c) =>
      c !== "s" &&
      has(c) &&
      (c === "r" ? malabar.ml || malabar.latin : prefs.shown[c]),
  );
  const stacked = chosen.length > 1;
  // a translation's name above its text
  const label = (c: Column, className?: string) => (
    <div
      lang="en"
      className={cn(
        "font-[system-ui] text-xs leading-normal text-muted-foreground",
        className,
      )}
    >
      {TEXTS[c].title}
    </div>
  );
  // In reading mode the Syriac stands one verse to a line, without gaps; tapping a verse opens the texts chosen in the menus under it
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => setOpen([]), [slug, chapter]);
  const toggleOpen = (first: number) =>
    setOpen((o) =>
      o.includes(first) ? o.filter((f) => f !== first) : [...o, first],
    );
  // without a translation beside it, every verse stands for itself
  const shown: VerseRow[] = chosen.length
    ? rows
    : rows.flatMap((r) =>
        (r.s ?? []).map((verse, i) => ({
          h: i ? undefined : r.h,
          s: [verse],
        })),
      );

  const at = peshittaChapters.findIndex(
    (c) => c.book.slug === slug && c.chapter === chapter,
  );
  const name = (c?: (typeof peshittaChapters)[number]) =>
    c && peshittaName(c.book, lang, c.chapter);
  const previous = peshittaChapters[at - 1];
  const next = peshittaChapters[at + 1];

  const title =
    lang === "en" ? (
      <>
        {book.translit} {chapter}{" "}
        <span className="inline-block text-muted-foreground">
          ({book.en} {chapter})
        </span>
      </>
    ) : (
      name(peshittaChapters[at])
    );

  const nameClass = nameFont[lang];
  const itemClass = cn(nameClass, lang === "syr" && "text-xl");

  // the texts of this chapter that can be shown or hidden, one menu for each language
  const translationMenu = (name: string, texts: readonly Translation[]) => (
    <TextMenu
      name={name}
      choices={texts.filter(has).map((c) => ({
        id: c,
        title: TEXTS[c].title,
        detail: TEXTS[c].detail,
        on: prefs.shown[c],
      }))}
      onChange={(ids, on) =>
        setPrefs((p) => ({
          shown: {
            ...p.shown,
            ...Object.fromEntries(ids.map((c) => [c, on])),
          },
        }))
      }
    />
  );

  // in the bar, and below the title in reading mode
  const textMenus = (
    <>
      {translationMenu("Malayalam", MALAYALAM_TEXTS)}
      {translationMenu("English", ENGLISH_TEXTS)}
      {has("r") && (
        <TextMenu
          name="Transliteration"
          choices={[
            {
              id: "ml",
              title: "Malayalam letters",
              detail: TEXTS.r.detail,
              on: malabar.ml,
            },
            {
              id: "latin",
              title: "Latin letters",
              detail: "The same, with ṯ ḵ ḥ ṭ ṣ and ā ē ī ō ū",
              on: malabar.latin,
            },
          ]}
          onChange={(ids, on) =>
            setPrefs((p) => ({
              malabar: {
                ...p.malabar,
                ...Object.fromEntries(ids.map((c) => [c, on])),
              },
            }))
          }
        />
      )}
    </>
  );

  const fontSelect = (c: Column) => (
    <Select
      value={readerFont(c, prefs.fonts[c]).id}
      onValueChange={(v) =>
        setPrefs((p) => ({ fonts: { ...p.fonts, [c]: v } }))
      }
    >
      <SelectTrigger
        size="sm"
        aria-label={`Font of ${TEXTS[c].title}`}
        title="Font"
        className="bg-white text-gray-600"
      >
        <SelectValue>{readerFont(c, prefs.fonts[c]).name}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {readerFonts[c]
          .filter((f) => !f.local || found.includes(f.local))
          .map((f) => (
            <SelectItem key={f.id} value={f.id}>
              {f.name}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );

  // one font for all the Malayalam texts; "default" leaves each in its own font
  const malayalamFont = TOGETHER.ml.every(
    (c) => prefs.fonts[c] === DEFAULT_FONTS[c],
  )
    ? "default"
    : readerFont("a", prefs.fonts.a).id;
  const malayalamFontSelect = (
    <Select
      value={malayalamFont}
      onValueChange={(v) =>
        setPrefs((p) => ({
          fonts: {
            ...p.fonts,
            ...Object.fromEntries(
              TOGETHER.ml.map((c) => [
                c,
                v === "default" ? DEFAULT_FONTS[c] : v,
              ]),
            ),
          },
        }))
      }
    >
      <SelectTrigger
        size="sm"
        aria-label="Font of the Malayalam texts"
        title="Font"
        className="bg-white text-gray-600"
      >
        <SelectValue>
          {malayalamFont === "default"
            ? "Default"
            : readerFont("a", malayalamFont).name}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="default">Default</SelectItem>
        {readerFonts.a
          .filter((f) => !f.local || found.includes(f.local))
          .map((f) => (
            <SelectItem key={f.id} value={f.id}>
              {f.name}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );

  // and one for all the English ones
  const englishFontSelect = (
    <Select
      value={readerFont("d", prefs.fonts.d).id}
      onValueChange={(v) =>
        setPrefs((p) => ({
          fonts: {
            ...p.fonts,
            ...Object.fromEntries(TOGETHER.en.map((c) => [c, v])),
          },
        }))
      }
    >
      <SelectTrigger
        size="sm"
        aria-label="Font of the English texts"
        title="Font"
        className="bg-white text-gray-600"
      >
        <SelectValue>{readerFont("d", prefs.fonts.d).name}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {readerFonts.d.map((f) => (
          <SelectItem key={f.id} value={f.id}>
            {f.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  // the settings above the text: a row for the Syriac, one for the Malayalam texts, one for the English, where they are shown
  const settings = (
    [
      { id: "s", name: TEXTS.s.title, texts: ["s"], font: fontSelect("s") },
      {
        id: "a",
        name: "Malayalam",
        texts: TOGETHER.ml,
        font: malayalamFontSelect,
      },
      {
        id: "d",
        name: "English",
        texts: TOGETHER.en,
        font: englishFontSelect,
      },
    ] as const
  ).flatMap((row) => {
    const here = COLUMNS.filter(
      (c) =>
        (c === "s" || chosen.includes(c)) &&
        (row.texts as readonly Column[]).includes(c),
    );
    // with one text its own name, so that a single text without a name above it is still named
    return here.length
      ? [{ ...row, name: here.length === 1 ? TEXTS[here[0]].title : row.name }]
      : [];
  });

  const lineSelect = (
    <Select
      value={String(prefs.syriacLine)}
      onValueChange={(v) => setPrefs({ syriacLine: Number(v) })}
    >
      <SelectTrigger
        size="sm"
        aria-label={`Line spacing of ${TEXTS.s.title}: ${SYRIAC_LINES[prefs.syriacLine].name}`}
        title="Line spacing"
        className="gap-1 bg-white px-2 text-gray-600"
      >
        <UnfoldVertical className="size-4 text-gray-600" />
      </SelectTrigger>
      <SelectContent>
        {SYRIAC_LINES.map((l, i) => (
          <SelectItem key={l.name} value={String(i)}>
            {l.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  // the Syriac with and without its vowels: both are in the page (search engines find either), the one not chosen is display: none, so screen readers, copying and finding in the page see only the one shown
  const syriacText = (text: string) => {
    const { adapt } = readerFont("s", prefs.fonts.s);
    const show = (t: string) => (adapt ? adapt(t) : t);
    return (
      <>
        <span className={cn(!prefs.vowels && "hidden")}>{show(text)}</span>
        <span className={cn(prefs.vowels && "hidden")}>
          {show(bareSyriac(text))}
        </span>
      </>
    );
  };

  // what stands above a verse in the print: the title of a psalm, the letter of a stanza
  const heading = (row: VerseRow) => {
    const first = firstVerse(row);
    return (
      row.h && (
        <div
          data-verse={`s ${first} ${first}`}
          className="mb-1 whitespace-pre-line text-balance text-center text-[0.85em] leading-[1.6] text-muted-foreground"
        >
          {syriacText(row.h)}
        </div>
      )
    );
  };

  const vowelsToggle = (
    <button
      type="button"
      aria-pressed={prefs.vowels}
      onClick={() => setPrefs((p) => ({ vowels: !p.vowels }))}
      title={prefs.vowels ? "Hide the vowels" : "Show the vowels"}
      className={cn(
        "inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-md border px-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary",
        prefs.vowels
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-gray-200 bg-white text-gray-600 hover:text-primary",
      )}
    >
      {prefs.vowels && <Check className="h-3.5 w-3.5" aria-hidden />}
      Vowels
    </button>
  );

  // the Syriac alone, the Malayalam texts together, the English ones together
  const resize = (c: "s" | "a" | "d", step: 1 | -1) => {
    const [together, texts]: [readonly Column[], string] =
      c === "s"
        ? [["s"], TEXTS.s.title]
        : c === "a"
          ? [TOGETHER.ml, "Malayalam"]
          : [TOGETHER.en, "English"];
    const aria = `${step > 0 ? "Larger" : "Smaller"} text: ${texts}`;
    return (
      <button
        type="button"
        aria-label={aria}
        title={step > 0 ? "Larger text" : "Smaller text"}
        disabled={!SIZES[prefs.sizes[c] + step]}
        onClick={() =>
          setPrefs((p) => ({
            sizes: {
              ...p.sizes,
              ...Object.fromEntries(
                together.map((t) => [t, p.sizes[c] + step]),
              ),
            },
          }))
        }
        className="h-full px-2 text-gray-600 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
      >
        {step > 0 ? "A+" : "A-"}
      </button>
    );
  };

  // room for what stays at the top when going to a verse
  const scrollMargin = reading
    ? "scroll-mt-2"
    : "scroll-mt-20 md:scroll-mt-[calc(4rem+var(--bar))]";

  // a column of text: its language, font, size and line spacing
  const cell = (c: Column) => ({
    lang: TEXTS[c].lang,
    dir: c === "s" ? "rtl" : "ltr",
    className: cn(
      readerFont(c, prefs.fonts[c]).className,
      "text-[calc(var(--size)*var(--font-scale))] text-black",
      c === "s"
        ? "leading-[calc(var(--size)*var(--line))] [--size:calc(1.5rem*var(--scale))] md:[--size:calc(1.75rem*var(--scale))]"
        : cn(
            "[--size:calc(0.95rem*var(--scale))] md:[--size:calc(1.0625rem*var(--scale))]",
            reading
              ? "leading-[calc(var(--size)*1.6)]"
              : "leading-[calc(var(--size)*1.8)]",
          ),
    ),
    style: {
      "--scale": SIZES[prefs.sizes[c]],
      "--font-scale": readerFont(c, prefs.fonts[c]).scale,
      "--line": SYRIAC_LINES[prefs.syriacLine].height,
    } as React.CSSProperties,
  });

  const verseMistake = (c: Column, from: number, to: number) => ({
    path: `${chapterPath(slug, chapter)}#v${from}`,
    place: `${book.en} ${chapter}:${from}${to > from ? `-${to}` : ""}, ${TEXTS[c].title}`,
    column: c,
    className: readerFont(c, prefs.fonts[c]).className,
  });

  // the Malabar reading, in the scripts chosen: the Malayalam reading (a soft ക, marked U+0331 in the data, underlined), then the Latin reading in small type
  const malabarText = (text: string, adapt?: (t: string) => string) => {
    const [ml, latin = ""] = text.split("\n");
    const parts = (adapt ? adapt(ml) : ml).split(
      /(\u0D15[\u0D3E-\u0D4D\u0D57]?\u0331)/,
    );
    const alone = !malabar.ml;
    return (
      <>
        {!alone &&
          parts.map((p, i) =>
            p.endsWith("\u0331") ? (
              <u
                key={i}
                className="decoration-[1.5px] underline-offset-[3px]"
                title="soft k"
              >
                {p.slice(0, -1)}
              </u>
            ) : (
              p
            ),
          )}
        {malabar.latin && (
          <span
            lang="syc-Latn"
            className={cn(
              "font-[system-ui]",
              alone
                ? "text-[0.9em]"
                : "mt-0.5 block text-[0.8em] leading-normal text-gray-600",
            )}
          >
            {latin}
          </span>
        )}
      </>
    );
  };

  const verses = (
    list: VerseText[] | undefined,
    column: Column,
    first: number,
  ) => {
    if (!list) return <p className="text-muted-foreground">-</p>;
    const { adapt } = readerFont(column, prefs.fonts[column]);
    return list.map(([from, to, text]) => (
      <p
        key={from}
        data-verse={`${column} ${from} ${to}`}
        id={column === "s" && from !== first ? `v${from}` : undefined}
        className={scrollMargin}
      >
        {/* Syriac letters in the Syriac text, 1, 2, 3 in the translations */}
        <button
          type="button"
          title="Report a mistake in this verse"
          aria-label={`${from}, report a mistake`}
          onClick={() =>
            setMistake({ ...verseMistake(column, from, to), words: text })
          }
          className={cn(
            "relative me-2 cursor-pointer select-none rounded text-primary/70 after:absolute after:-inset-x-2 after:-inset-y-1 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary",
            column === "s" ? "text-[0.85em]" : "text-[0.8em]",
          )}
        >
          {formatNumber(from, column === "s" ? "syr" : "en")}
          {to > from && `-${formatNumber(to, column === "s" ? "syr" : "en")}`}
          {column === "s" ? ":" : "."}
        </button>
        {column === "s" ? (
          syriacText(text)
        ) : column === "r" ? (
          malabarText(text, adapt)
        ) : column === "v" ? (
          // a poem keeps its lines, all beginning at the same place beside the number
          <span className="inline-block whitespace-pre-line align-top">
            {adapt ? adapt(text) : text}
          </span>
        ) : adapt ? (
          adapt(text)
        ) : (
          text
        )}
      </p>
    ));
  };

  return (
    <div ref={page} className="[--bar:3.5rem]">
      <div
        ref={bar}
        className={cn(
          "z-40 border-b border-gray-200 bg-white/95 backdrop-blur md:sticky md:top-16",
          reading && "hidden",
        )}
      >
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 px-4 py-2.5">
          <Link
            href="/peshitta"
            aria-label="All books"
            title="All books"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary max-md:-order-2"
          >
            <Home className="h-4 w-4" aria-hidden />
          </Link>
          <Select
            value={slug}
            onValueChange={(v) => router.push(chapterPath(v, 1))}
          >
            <SelectTrigger
              aria-label="Book"
              className={cn("bg-white max-md:-order-2", itemClass)}
            >
              <SelectValue>{peshittaName(book, lang)}</SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-96">
              {testaments.map((t) => (
                <SelectGroup key={t.id}>
                  <SelectLabel
                    lang={nameLangCode[lang]}
                    className={cn(nameClass, lang === "syr" && "text-base")}
                  >
                    {t.name[lang]}
                  </SelectLabel>
                  {t.books.map((b) => (
                    <SelectItem
                      key={b.slug}
                      value={b.slug}
                      className={itemClass}
                    >
                      {peshittaName(b, lang)}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={String(chapter)}
            onValueChange={(v) => router.push(chapterPath(slug, +v))}
          >
            <SelectTrigger
              aria-label="Chapter"
              className={cn("bg-white max-md:-order-2", itemClass)}
            >
              <SelectValue>{formatNumber(chapter, lang)}</SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-96">
              {Array.from({ length: book.chapters }, (_, i) => (
                <SelectItem key={i} value={String(i + 1)} className={itemClass}>
                  {formatNumber(i + 1, lang)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <NameLangSelect />
          {/* on phones the texts have a line of their own */}
          <div
            role="group"
            aria-label="Texts below the Syriac"
            className="flex flex-wrap items-center justify-center gap-2 max-md:-order-1 max-md:w-full md:mx-1 md:border-x md:border-gray-200 md:px-3"
          >
            {textMenus}
          </div>
          <button
            type="button"
            onClick={() => {
              setPrefs({ reading: true });
              scrollTo({ top: 0 });
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <BookOpen className="h-4 w-4" aria-hidden />
            Reading mode
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto px-4",
          reading ? "max-w-3xl py-4" : "max-w-3xl py-10",
        )}
      >
        {/* in reading mode the title stands where its script begins (on the right in Syriac), the settings of the Syriac on the other side; on phones both are centred, the settings below */}
        <div
          dir={reading && lang === "syr" ? "rtl" : undefined}
          className={cn(
            reading &&
              "mb-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-between sm:gap-x-4",
          )}
        >
          <h1
            lang={nameLangCode[lang]}
            dir={lang === "syr" ? "rtl" : "ltr"}
            className={cn(
              "text-foreground",
              reading ? "text-center sm:text-start" : "text-center",
              // a little room on both sides of the title, which would otherwise stand flush with the edge of the text below (with the padding of the chapter select in reading mode)
              reading && "px-1",
              nameClass,
              lang === "syr"
                ? reading
                  ? "text-3xl leading-snug"
                  : "text-5xl leading-snug"
                : reading
                  ? "text-xl"
                  : "text-3xl",
            )}
          >
            {reading ? (
              // in reading mode the title chooses the chapter, since the bar with the selects is hidden
              <Select
                value={String(chapter)}
                onValueChange={(v) => router.push(chapterPath(slug, +v))}
                dir={lang === "syr" ? "rtl" : "ltr"}
              >
                <SelectTrigger
                  aria-label="Chapter"
                  title="Choose a chapter"
                  className="h-auto cursor-pointer border-0 px-2 py-0.5 text-[length:inherit] leading-[inherit] shadow-none hover:bg-gray-100"
                >
                  <SelectValue>{title}</SelectValue>
                </SelectTrigger>
                <SelectContent className="max-h-96">
                  {Array.from({ length: book.chapters }, (_, i) => (
                    <SelectItem
                      key={i}
                      value={String(i + 1)}
                      className={itemClass}
                    >
                      {peshittaName(book, lang, i + 1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              title
            )}
          </h1>
          {reading && (
            <div
              dir="ltr"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {fontSelect("s")}
              {lineSelect}
              {vowelsToggle}
              <div className="inline-flex h-8 items-center rounded-md border border-gray-200 bg-white">
                {resize("s", -1)}
                {resize("s", 1)}
              </div>
              <button
                type="button"
                onClick={() => setPrefs({ reading: false })}
                title="Leave reading mode (Esc)"
                aria-label="Leave reading mode"
                className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-gray-200 bg-white px-2.5 text-sm text-gray-600 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="h-4 w-4" aria-hidden />
                <span className="sm:hidden">Leave</span>
                <span className="max-sm:hidden">Leave reading mode</span>
              </button>
            </div>
          )}
        </div>
        {reading && (
          <div
            role="group"
            aria-label="Texts below the Syriac"
            className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start"
          >
            {textMenus}
            <span className="px-1 text-sm text-muted-foreground max-sm:w-full max-sm:text-center">
              Tap a verse to see its translation.
            </span>
          </div>
        )}
        <p
          className={cn(
            "mb-8 mt-3 text-center text-sm text-muted-foreground",
            reading && "hidden",
          )}
        >
          Found a mistake? Select the words, or tap the number of the verse.
        </p>

        {/* stays in reading mode too, so a recording that is playing can still be paused */}
        <ChapterRecordings recordings={recordings} className="mb-6" />

        <div
          className={cn(
            "rounded-xl border border-gray-200 bg-white px-4 shadow-sm sm:px-8",
            reading ? "py-3" : "py-2",
          )}
        >
          {/* font and size of the Syriac, of the Malayalam and of the English texts */}
          <div
            className={cn(
              "-mx-4 space-y-1.5 rounded-t-xl border-b border-gray-200 bg-white px-4 py-3 text-sm text-muted-foreground sm:-mx-8 sm:px-8",
              reading && "hidden",
            )}
          >
            {settings.map(({ id, name, font }) => (
              <div
                key={id}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"
              >
                {name}
                <div className="ml-auto flex flex-wrap items-center justify-end gap-1.5">
                  {font}
                  {id === "s" && lineSelect}
                  {id === "s" && vowelsToggle}
                  <div className="inline-flex h-8 items-center rounded-md border border-gray-200 bg-white">
                    {resize(id, -1)}
                    {resize(id, 1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {reading ? (
            <div {...cell("s")} className={cn(cell("s").className, "py-1")}>
              {rows.map((row) => {
                const first = firstVerse(row);
                const isOpen = open.includes(first);
                const number = (from: number, to: number) => (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${from}, ${isOpen ? "hide" : "show"} the translation`}
                    title={
                      isOpen ? "Hide the translation" : "Show the translation"
                    }
                    onClick={() => toggleOpen(first)}
                    className={cn(
                      "relative me-1.5 cursor-pointer select-none rounded text-[0.85em] after:absolute after:-inset-x-2 after:-inset-y-1 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary",
                      isOpen ? "text-primary" : "text-primary/70",
                    )}
                  >
                    {formatNumber(from, "syr")}
                    {to > from && `-${formatNumber(to, "syr")}`}:
                  </button>
                );
                return (
                  <Fragment key={first}>
                    {heading(row)}
                    {row.s ? (
                      row.s.map(([from, to, text]) => (
                        <p
                          key={from}
                          id={`v${from}`}
                          data-verse={`s ${from} ${to}`}
                          // a tap on the verse opens its translations; not when words were selected to report a mistake
                          onClick={(e) => {
                            if (
                              (e.target as HTMLElement).closest("button") ||
                              !getSelection()?.isCollapsed
                            )
                              return;
                            toggleOpen(first);
                          }}
                          className={cn(
                            scrollMargin,
                            "cursor-pointer target:bg-amber-50",
                          )}
                        >
                          {number(from, to)}
                          {syriacText(text)}
                        </p>
                      ))
                    ) : (
                      // a verse that is not in the Syriac (Acts 8:37)
                      <p id={`v${first}`}>{number(first, first)}</p>
                    )}
                    {isOpen && (
                      <div
                        dir="ltr"
                        className="my-1.5 space-y-2 rounded-md border-s-2 border-primary/30 bg-gray-50 px-3 py-2"
                      >
                        {!chosen.length && (
                          <p className="font-[system-ui] text-sm leading-normal text-muted-foreground">
                            No translation is chosen in the menus above.
                          </p>
                        )}
                        {chosen.map((c) => (
                          <div key={c} {...cell(c)}>
                            {stacked && label(c)}
                            {verses(row[c], c, first)}
                          </div>
                        ))}
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          ) : (
            shown.map((row) => {
              const first = firstVerse(row);
              return (
                <div
                  key={first}
                  id={`v${first}`}
                  className={cn(
                    "space-y-3 border-b border-gray-200 py-4 target:bg-amber-50 last:border-0",
                    scrollMargin,
                  )}
                >
                  <div {...cell("s")}>
                    {heading(row)}
                    {verses(row.s, "s", first)}
                  </div>
                  {chosen
                    // a translation without this verse is left out (James 4:17 is only in Uppani)
                    .filter((c) => row[c])
                    .map((c) => (
                      <div key={c} {...cell(c)}>
                        {stacked && label(c, "mb-0.5")}
                        {verses(row[c], c, first)}
                      </div>
                    ))}
                </div>
              );
            })
          )}
        </div>

        <nav
          aria-label="Chapters"
          lang={nameLangCode[lang]}
          className={cn(
            "mt-8 flex items-center justify-between gap-4 text-primary",
            nameClass,
            lang === "syr" && "text-2xl",
          )}
        >
          {previous ? (
            <Link
              href={chapterPath(previous.book.slug, previous.chapter)}
              rel="prev"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
              <bdi>{name(previous)}</bdi>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={chapterPath(next.book.slug, next.chapter)}
              rel="next"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <bdi>{name(next)}</bdi>
              <ChevronRight className="h-5 w-5" aria-hidden />
            </Link>
          )}
        </nav>
      </div>

      <ScrollToTopButton className="bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 size-11 md:hidden" />
      <ReportSelection
        find={(verse) => {
          const [c, from, to] = verse.dataset.verse!.split(" ");
          return verseMistake(c as Column, +from, +to);
        }}
        onReport={setMistake}
      />
      <ReportDialog mistake={mistake} onClose={() => setMistake(undefined)} />
    </div>
  );
}
