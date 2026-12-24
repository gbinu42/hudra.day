"use client";

import Link from "next/link";
import {
  chapterPath,
  formatNumber,
  peshittaName,
  peshittaTitle,
  testaments,
} from "@/lib/peshitta";
import { cn } from "@/lib/utils";
import {
  NameLangSwitch,
  SIZES,
  nameFont,
  nameLangCode,
  usePeshittaPrefs,
} from "./PeshittaPrefs";

/** A title in one line, or on phones with its second part, after the dash, on a line of its own */
const onPhones = (title: string) => {
  const [first, second] = title.split(" - ");
  return (
    <>
      <span className="max-sm:block">{first}</span>
      <span className="max-sm:hidden"> - </span>
      <span className="max-sm:block">{second}</span>
    </>
  );
};

/** Every book with links to its chapters */
export default function BookList() {
  const { prefs, setPrefs } = usePeshittaPrefs();
  const { lang } = prefs;
  const resize = (step: 1 | -1) => (
    <button
      type="button"
      aria-label={step > 0 ? "Larger text" : "Smaller text"}
      title={step > 0 ? "Larger text" : "Smaller text"}
      disabled={!SIZES[prefs.list + step]}
      onClick={() => setPrefs((p) => ({ list: p.list + step }))}
      className="h-full px-3 text-gray-600 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
    >
      {step > 0 ? "A+" : "A-"}
    </button>
  );
  const syriac = lang === "syr";

  return (
    <>
      <div className="mb-8 flex flex-col items-center gap-5 text-center">
        <h1 className="space-y-2 text-foreground">
          <span
            lang="syc"
            dir="rtl"
            className={cn(
              "block text-[1.6rem] leading-snug text-primary sm:text-4xl",
              nameFont.syr,
            )}
          >
            {onPhones(peshittaTitle.syr)}
          </span>
          <span className="block text-2xl">{onPhones(peshittaTitle.en)}</span>
          <span lang="ml" className={cn("block text-xl", nameFont.ml)}>
            {onPhones(peshittaTitle.ml)}
          </span>
        </h1>
        <nav
          aria-label="Testaments"
          lang={nameLangCode[lang]}
          dir={syriac ? "rtl" : "ltr"}
          className={cn(
            "flex flex-wrap justify-center gap-x-6 gap-y-1 text-primary",
            syriac && "text-xl",
            nameFont[lang],
          )}
        >
          {testaments.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="hover:underline">
              {t.name[lang]}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap justify-center gap-2">
          <NameLangSwitch />
          <div className="inline-flex h-9 items-center rounded-lg border border-gray-200 bg-white text-sm">
            {resize(-1)}
            {resize(1)}
          </div>
        </div>
      </div>
      <div className="space-y-12">
        {testaments.map((testament) => (
          <section
            key={testament.id}
            id={testament.id}
            className="scroll-mt-20"
          >
            <h2
              lang={nameLangCode[lang]}
              dir={syriac ? "rtl" : "ltr"}
              className={cn(
                "mb-3 px-4 text-foreground sm:px-8",
                syriac ? "text-3xl leading-snug" : "text-xl",
                nameFont[lang],
              )}
            >
              {testament.name[lang]}
            </h2>
            <ul
              dir={syriac ? "rtl" : "ltr"}
              lang={nameLangCode[lang]}
              style={{ "--scale": SIZES[prefs.list] } as React.CSSProperties}
              className={cn(
                "divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white px-4 py-2 shadow-sm sm:px-8",
                nameFont[lang],
              )}
            >
              {testament.books.map((book) => (
                <li
                  key={book.slug}
                  className="py-3 sm:grid sm:grid-cols-[calc(12rem*max(1,var(--scale)))_1fr] lg:grid-cols-[calc(20rem*max(1,var(--scale)))_1fr] sm:gap-4"
                >
                  <h3
                    className={cn(
                      "text-foreground",
                      syriac
                        ? "text-[calc(1.5rem*var(--scale))] leading-[calc(2.25rem*var(--scale))]"
                        : "text-[calc(1rem*var(--scale))] leading-[calc(2.25rem*var(--scale))]",
                    )}
                  >
                    {lang === "en" && book.translit ? (
                      <>
                        {book.translit}{" "}
                        <span className="text-muted-foreground">
                          ({book.en})
                        </span>
                      </>
                    ) : (
                      book[lang]
                    )}
                  </h3>
                  <div className="-mx-2 flex flex-wrap sm:mx-0">
                    {Array.from({ length: book.chapters }, (_, i) => (
                      <Link
                        key={i}
                        href={chapterPath(book.slug, i + 1)}
                        prefetch={false}
                        aria-label={peshittaName(book, lang, i + 1)}
                        className={cn(
                          "flex h-[calc(2.25rem*var(--scale))] min-w-[calc(2.25rem*var(--scale))] items-center justify-center rounded-md px-1 text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary",
                          syriac
                            ? "text-[calc(1.25rem*var(--scale))]"
                            : "text-[calc(0.875rem*var(--scale))]",
                        )}
                      >
                        {formatNumber(i + 1, lang)}
                      </Link>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
