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
  TRANSLATIONS,
  readerFont,
  readerFonts,
  type Column,
} from "@/lib/peshitta-fonts";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { cn } from "@/lib/utils";
import {
  NameLangSwitch,
  SIZES,
  SYRIAC_LINES,
  nameFont,
  nameLangCode,
  usePeshittaPrefs,
} from "./PeshittaPrefs";
import { ReportDialog, ReportSelection, type Mistake } from "./ReportMistake";
import ChapterRecordings from "./ChapterRecordings";
import type { PeshittaRecording } from "@/lib/peshitta-recordings";

const COLUMNS = {
  s: { title: "Mosul Peshitta", lang: "syc" },
  a: { title: "Mani Kathanar (1940)", lang: "ml" },
  m: { title: "Mani Kathanar, modern", lang: "ml" },
  k: { title: "Koonammakkal", lang: "ml" },
  u: { title: "Fr. Uppani (1997)", lang: "ml" },
  r: { title: "Malabar reading", lang: "ml" },
} as const;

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
      e.key === "Escape" && setPrefs({ reading: false });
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
  // Mani Kathanar translated only the New Testament
  const hasA = rows.some((r) => r.a);
  const hasM = rows.some((r) => r.m);
  const hasK = rows.some((r) => r.k);
  const hasU = rows.some((r) => r.u);
  const hasR = rows.some((r) => r.r);
  const columns: Column[] = ["s"];
  // the Malabar reading first, then the translations
  if (hasR && prefs.malabar) columns.push("r");
  if (hasA && prefs.andumalil) columns.push("a");
  if (hasM && prefs.modern) columns.push("m");
  if (hasK && prefs.koonammakkal) columns.push("k");
  if (hasU && prefs.uppani) columns.push("u");
  // Each Syriac verse with the translations below it, one below the other, each with its name when there are several
  const chosen = columns.filter((c) => c !== "s");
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
      {COLUMNS[c].title}
    </div>
  );
  // In reading mode the Syriac stands one verse to a line, without gaps; tapping a verse opens the translations chosen in the toolbar under it (all there are, if none is chosen)
  const translations: Column[] = chosen.length
    ? chosen
    : (["r", "a", "m", "k", "u"] as const).filter((c) => rows.some((r) => r[c]));
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => setOpen([]), [slug, chapter]);
  const toggleOpen = (first: number) =>
    setOpen((o) =>
      o.includes(first) ? o.filter((f) => f !== first) : [...o, first],
    );
  // without a translation beside it, every verse stands for itself
  const shown: VerseRow[] =
    columns.length > 1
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
    lang === "en" && book.translit ? (
      <>
        {book.translit} {chapter}{" "}
        <span className="text-muted-foreground">
          ({book.en} {chapter})
        </span>
      </>
    ) : (
      name(peshittaChapters[at])
    );

  const nameClass = nameFont[lang];
  const itemClass = cn(nameClass, lang === "syr" && "text-xl");

  const toggle = (
    label: string,
    key: "andumalil" | "modern" | "koonammakkal" | "uppani" | "malabar",
  ) => (
    <button
      type="button"
      aria-pressed={prefs[key]}
      onClick={() => setPrefs({ [key]: !prefs[key] })}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary",
        prefs[key]
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-gray-200 bg-white text-gray-600 hover:text-primary",
      )}
    >
      {prefs[key] && <Check className="h-4 w-4" aria-hidden />}
      {label}
    </button>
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
        aria-label={`Font of ${COLUMNS[c].title}`}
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

  // one font for all the translations; "default" leaves each in its own font
  const translationFont = TRANSLATIONS.every(
    (c) => prefs.fonts[c] === DEFAULT_FONTS[c],
  )
    ? "default"
    : readerFont("a", prefs.fonts.a).id;
  const translationFontSelect = (
    <Select
      value={translationFont}
      onValueChange={(v) =>
        setPrefs((p) => ({
          fonts: {
            ...p.fonts,
            ...Object.fromEntries(
              TRANSLATIONS.map((c) => [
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
        aria-label="Font of the translations"
        title="Font"
        className="bg-white text-gray-600"
      >
        <SelectValue>
          {translationFont === "default"
            ? "Default"
            : readerFont("a", translationFont).name}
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

  const lineSelect = (
    <Select
      value={String(prefs.syriacLine)}
      onValueChange={(v) => setPrefs({ syriacLine: Number(v) })}
    >
      <SelectTrigger
        size="sm"
        aria-label={`Line spacing of ${COLUMNS.s.title}: ${SYRIAC_LINES[prefs.syriacLine].name}`}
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

  // the Syriac alone, or all the translations together
  const resize = (c: Column, step: 1 | -1) => {
    const together: readonly Column[] = c === "s" ? ["s"] : TRANSLATIONS;
    const aria = `${step > 0 ? "Larger" : "Smaller"} text: ${c === "s" ? COLUMNS.s.title : "translations"}`;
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
    lang: COLUMNS[c].lang,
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
    place: `${book.en} ${chapter}:${from}${to > from ? `-${to}` : ""}, ${COLUMNS[c].title}`,
    column: c,
    className: readerFont(c, prefs.fonts[c]).className,
  });

  // the Malabar reading: the Malayalam reading (a soft ക, marked U+0331 in the data, underlined), then the Latin reading in small type
  const malabarText = (text: string, adapt?: (t: string) => string) => {
    const [ml, latin = ""] = text.split("\n");
    const parts = (adapt ? adapt(ml) : ml).split(
      /(\u0D15[\u0D3E-\u0D4D\u0D57]?\u0331)/,
    );
    return (
      <>
        {parts.map((p, i) =>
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
        <span
          lang="en"
          className="mt-0.5 block font-[system-ui] text-[0.8em] leading-normal text-gray-600"
        >
          {latin}
        </span>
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
        {column === "s"
          ? syriacText(text)
          : column === "r"
            ? malabarText(text, adapt)
            : adapt
              ? adapt(text)
              : text}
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
          <NameLangSwitch />
          {hasR && toggle(COLUMNS.r.title, "malabar")}
          {hasA && toggle(COLUMNS.a.title, "andumalil")}
          {hasM && toggle("Mani Kathanar, modern", "modern")}
          {hasK && toggle("Koonammakkal", "koonammakkal")}
          {hasU && toggle(COLUMNS.u.title, "uppani")}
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
          {/* font and size of the Syriac, and one font and size for all the translations */}
          <div
            className={cn(
              "-mx-4 space-y-1.5 rounded-t-xl border-b border-gray-200 bg-white px-4 py-3 text-sm text-muted-foreground sm:-mx-8 sm:px-8",
              reading && "hidden",
            )}
          >
            {(chosen.length ? (["s", "a"] as const) : (["s"] as const)).map(
              (c) => (
                <div
                  key={c}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"
                >
                  {c === "s"
                    ? COLUMNS.s.title
                    : chosen.length > 1
                      ? "Translations"
                      : COLUMNS[chosen[0]].title}
                  <div className="ml-auto flex flex-wrap items-center justify-end gap-1.5">
                    {c === "s" ? fontSelect("s") : translationFontSelect}
                    {c === "s" && lineSelect}
                    {c === "s" && vowelsToggle}
                    <div className="inline-flex h-8 items-center rounded-md border border-gray-200 bg-white">
                      {resize(c, -1)}
                      {resize(c, 1)}
                    </div>
                  </div>
                </div>
              ),
            )}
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
                        {translations.map((c) => (
                          <div key={c} {...cell(c)}>
                            {translations.length > 1 && label(c)}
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
