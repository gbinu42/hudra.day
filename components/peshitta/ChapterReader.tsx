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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  chapterPath,
  formatNumber,
  getPeshittaBook,
  peshittaBooks,
  peshittaChapters,
  peshittaName,
  type VerseRow,
  type VerseText,
} from "@/lib/peshitta";
import { readerFont, readerFonts, type Column } from "@/lib/peshitta-fonts";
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

const COLUMNS = {
  s: { title: "Mosul Peshitta", lang: "syc" },
  a: { title: "Mani Kathanar (1940)", lang: "ml" },
  m: { title: "Mani Kathanar, modern", lang: "ml" },
  k: { title: "Koonammakkal", lang: "ml" },
} as const;

export default function ChapterReader({
  slug,
  chapter,
  rows,
}: {
  slug: string;
  chapter: number;
  rows: VerseRow[];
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

  // The bar and the heads of the columns stay in view; their heights change with the width of the window and the texts shown
  const page = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const heads = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const measure = () => {
      page.current?.style.setProperty(
        "--bar",
        `${bar.current?.offsetHeight}px`,
      );
      page.current?.style.setProperty(
        "--heads",
        `${heads.current?.offsetHeight}px`,
      );
    };
    const observer = new ResizeObserver(measure);
    if (bar.current) observer.observe(bar.current);
    if (heads.current) observer.observe(heads.current);
    return () => observer.disconnect();
  }, []);

  const book = getPeshittaBook(slug)!;
  const hasM = rows.some((r) => r.m);
  const hasK = rows.some((r) => r.k);
  const columns: Column[] = ["s"];
  if (prefs.andumalil) columns.push("a");
  if (hasM && prefs.modern) columns.push("m");
  if (hasK && prefs.koonammakkal) columns.push("k");
  // four texts stand two by two until the window is wide enough
  const gridClass =
    columns.length > 3
      ? "md:grid-cols-2 xl:grid-cols-4 xl:gap-x-8"
      : "md:grid-flow-col md:auto-cols-fr";
  // a thin line in the gap to the right of every column but the first
  const lineClass = (i: number) =>
    i > 0 &&
    cn(
      "relative before:absolute before:-bottom-4 before:-top-4 before:-right-5 before:hidden before:w-px before:bg-gray-200",
      columns.length > 3
        ? cn("xl:before:-right-4 xl:before:block", i % 2 && "md:before:block")
        : "md:before:block",
    );
  // In reading mode the Syriac stands one verse to a line, without gaps; the number of a verse opens the translations chosen in the toolbar under it (all there are, if none is chosen)
  const chosen = columns.filter((c) => c !== "s");
  const translations: Column[] = chosen.length
    ? chosen
    : (["a", "m", "k"] as const).filter((c) => rows.some((r) => r[c]));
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
      : rows.flatMap((r) => (r.s ?? []).map((verse) => ({ s: [verse] })));

  const at = peshittaChapters.findIndex(
    (c) => c.book.slug === slug && c.chapter === chapter,
  );
  const name = (c?: (typeof peshittaChapters)[number]) =>
    c && peshittaName(c.book, lang, c.chapter);
  const previous = peshittaChapters[at - 1];
  const next = peshittaChapters[at + 1];

  const nameClass = nameFont[lang];
  const itemClass = cn(nameClass, lang === "syr" && "text-xl");

  const toggle = (
    label: string,
    key: "andumalil" | "modern" | "koonammakkal",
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

  const resize = (c: Column, step: 1 | -1) => {
    const aria = `${step > 0 ? "Larger" : "Smaller"} text: ${COLUMNS[c].title}`;
    return (
      <button
        type="button"
        aria-label={aria}
        title={step > 0 ? "Larger text" : "Smaller text"}
        disabled={!SIZES[prefs.sizes[c] + step]}
        onClick={() =>
          setPrefs((p) => ({
            sizes: { ...p.sizes, [c]: p.sizes[c] + step },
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
    : "scroll-mt-20 md:scroll-mt-[calc(4rem+var(--bar)+var(--heads))]";

  // a column of text: its language, font, size and line spacing
  const cell = (c: Column, i: number) => ({
    lang: COLUMNS[c].lang,
    dir: c === "s" ? "rtl" : "ltr",
    className: cn(
      lineClass(i),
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
        {adapt ? adapt(text) : text}
      </p>
    ));
  };

  return (
    <div ref={page} className="[--bar:3.5rem] [--heads:3.5rem]">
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
              {peshittaBooks.map((b) => (
                <SelectItem key={b.slug} value={b.slug} className={itemClass}>
                  {peshittaName(b, lang)}
                </SelectItem>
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
          {toggle(COLUMNS.a.title, "andumalil")}
          {hasM && toggle("Mani Kathanar, modern", "modern")}
          {hasK && toggle("Koonammakkal", "koonammakkal")}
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
          reading
            ? "max-w-3xl py-4"
            : [
                "max-w-3xl py-10",
                "max-w-6xl py-10",
                "max-w-[90rem] py-10",
                "max-w-[110rem] py-10",
              ][columns.length - 1],
        )}
      >
        <h1
          lang={nameLangCode[lang]}
          dir={lang === "syr" ? "rtl" : "ltr"}
          className={cn(
            "text-center text-foreground",
            nameClass,
            lang === "syr" ? "text-5xl leading-snug" : "text-3xl",
            reading && "mb-4",
          )}
        >
          {lang === "en" && book.translit ? (
            <>
              {book.translit} {chapter}{" "}
              <span className="text-muted-foreground">
                ({book.en} {chapter})
              </span>
            </>
          ) : (
            name(peshittaChapters[at])
          )}
        </h1>
        <p
          className={cn(
            "mb-8 mt-3 text-center text-sm text-muted-foreground",
            reading && "hidden",
          )}
        >
          Found a mistake? Select the words, or tap the number of the verse.
        </p>

        <div
          className={cn(
            "rounded-xl border border-gray-200 bg-white px-4 shadow-sm sm:px-8",
            reading ? "py-3" : "py-2",
          )}
        >
          <div
            ref={heads}
            dir="rtl"
            className={cn(
              "-mx-4 grid gap-x-10 gap-y-2 rounded-t-xl border-b border-gray-200 bg-white px-4 py-3 text-sm text-muted-foreground sm:-mx-8 sm:px-8",
              "md:sticky md:top-[calc(4rem+var(--bar))] md:z-30",
              reading && "hidden",
              gridClass,
            )}
          >
            {columns.map((c, i) => (
              <div
                key={c}
                dir="ltr"
                className={cn(
                  "flex flex-wrap items-center justify-between gap-x-3 gap-y-1",
                  lineClass(i),
                  i > 0 && "before:-bottom-3 before:-top-5",
                )}
              >
                {COLUMNS[c].title}
                <div className="ml-auto flex items-center gap-1.5">
                  {fontSelect(c)}
                  {c === "s" && lineSelect}
                  <div className="inline-flex h-8 items-center rounded-md border border-gray-200 bg-white">
                    {resize(c, -1)}
                    {resize(c, 1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {reading ? (
            <div
              {...cell("s", 0)}
              className={cn(cell("s", 0).className, "py-1")}
            >
              {rows.map((row) => {
                const first = Math.min(
                  ...Object.values(row).map((l: VerseText[]) => l[0][0]),
                );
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
                    {row.s ? (
                      row.s.map(([from, to, text]) => (
                        <p
                          key={from}
                          id={`v${from}`}
                          data-verse={`s ${from} ${to}`}
                          className={cn(scrollMargin, "target:bg-amber-50")}
                        >
                          {number(from, to)}
                          {readerFont("s", prefs.fonts.s).adapt?.(text) ?? text}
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
                          <div key={c} {...cell(c, 0)}>
                            {translations.length > 1 && (
                              <div
                                lang="en"
                                className="font-[system-ui] text-xs leading-normal text-muted-foreground"
                              >
                                {COLUMNS[c].title}
                              </div>
                            )}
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
              const first = Math.min(
                ...Object.values(row).map((l: VerseText[]) => l[0][0]),
              );
              return (
                <div
                  key={first}
                  id={`v${first}`}
                  dir="rtl"
                  className={cn(
                    "grid gap-x-10 gap-y-2 border-b border-gray-200 py-4 target:bg-amber-50 last:border-0 max-md:gap-y-4",
                    scrollMargin,
                    gridClass,
                  )}
                >
                  {columns.map((c, i) => (
                    <div key={c} {...cell(c, i)}>
                      {columns.length > 2 && c !== "s" && (
                        <div
                          lang="en"
                          className={cn(
                            "mb-2 font-[system-ui] text-xs leading-normal text-muted-foreground",
                            columns.length > 3 ? "xl:hidden" : "md:hidden",
                          )}
                        >
                          {COLUMNS[c].title}
                        </div>
                      )}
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

      {reading && (
        <button
          type="button"
          onClick={() => setPrefs({ reading: false })}
          title="Leave reading mode (Esc)"
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-4 z-50 inline-flex h-11 md:left-auto md:right-4 items-center gap-1.5 rounded-full border border-gray-200 bg-white/90 px-4 text-sm text-gray-600 shadow-lg backdrop-blur transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" aria-hidden />
          Leave reading mode
        </button>
      )}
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
