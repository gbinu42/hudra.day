import type { ReactNode } from "react";
import Image from "next/image";
import type { BookSource, Press, PrintedBook } from "./types";

export function Syr({ children }: { children: ReactNode }) {
  return (
    <span
      dir="rtl"
      lang="syc"
      className="font-east-syriac-mosul text-[1.25em] text-slate-800 inline-block px-0.5"
      style={{ fontWeight: 400, fontSynthesis: "none" }}
    >
      {children}
    </span>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Heading({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 not-prose text-left text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-800 mt-8 mb-3 pb-1.5 border-b border-slate-200"
    >
      {children}
    </h2>
  );
}

export function TitlePages({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-5">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={630}
        priority
        className="rounded-lg border border-slate-200 w-full h-auto"
      />
      <figcaption className="mt-2.5 text-xs leading-relaxed text-left text-muted-foreground font-sans">
        {children}
      </figcaption>
    </figure>
  );
}

/** Keeps a prefix such as d- on the same line as its word: "d-ʿannīdē". */
function Name({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 && part.length < 24 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Puts any Syriac words inside an English note into the Syriac font. */
function Note({ text }: { text: string }) {
  return text
    .split(/([\u0700-\u074F]+)/)
    .map((part, i) => (i % 2 ? <Syr key={i}>{part}</Syr> : part));
}

function Links({ items }: { items: BookSource[] }) {
  return (
    <>
      {items.map((link, i) => (
        <span key={link.href ?? link.label}>
          {i > 0 && <span className="text-slate-400"> · </span>}
          {link.href ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${link.label.length < 26 ? "whitespace-nowrap " : ""}text-primary decoration-primary/30! hover:decoration-primary!`}
            >
              {link.label}
            </a>
          ) : (
            link.label
          )}
        </span>
      ))}
    </>
  );
}

function Book({ book }: { book: PrintedBook }) {
  const { year, title, syriac, reading, info, scans, other, source } = book;
  const links = (scans || other || source) && (
    <>
      {scans && (
        <>
          <span className="mr-1.5 rounded bg-emerald-50 px-1.5 py-0.5 font-sans text-xs text-emerald-800">
            Scan
          </span>
          <Links items={scans} />
        </>
      )}
      {scans && other && <span className="text-slate-400"> · </span>}
      {other && <Links items={other} />}
      {source && (
        <>
          {(scans || other) && <span className="text-slate-400"> · </span>}
          Source: <Links items={source} />
        </>
      )}
    </>
  );
  return (
    <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] sm:grid-cols-[4rem_minmax(0,1fr)] gap-x-2 py-2 border-t border-slate-100 first:border-t-0">
      <span className="text-sm leading-6 tabular-nums text-slate-500">
        {year}
      </span>
      <div className="min-w-0">
        <div className="text-[1.0625rem] leading-6 text-slate-800">
          <h3 className="mr-2 inline font-medium font-[family-name:var(--font-lora)]">
            <Name text={title} />
          </h3>
          {syriac && (
            <span
              dir="rtl"
              lang="syc"
              className="mr-2 inline-block font-east-syriac-mosul text-[1.2em] leading-6 text-slate-600"
              style={{ fontWeight: 400, fontSynthesis: "none" }}
            >
              {syriac}
            </span>
          )}
          {reading && (
            <span
              lang="syc-Latn"
              className="text-[0.9375rem] text-slate-500"
            >
              <Name text={reading} />
            </span>
          )}
        </div>
        {(info || links) && (
          <p className="text-sm leading-[1.375rem] text-slate-600">
            {info && (
              <>
                <Note text={info} />{" "}
              </>
            )}
            {links}
          </p>
        )}
      </div>
    </li>
  );
}

export function PressIndex({ presses }: { presses: Press[] }) {
  return (
    <nav
      aria-label="Presses in this list"
      className="not-prose my-5 rounded-xl border border-slate-200 bg-[#faf7f0] px-4 py-3 text-left"
    >
      <p className="mb-1.5 text-sm text-slate-500">
        The presses, in the order of their first book
      </p>
      <ol className="gap-x-8 space-y-0.5 sm:columns-2">
        {presses.map((press) => (
          <li
            key={press.id}
            className="flex items-baseline justify-between gap-3 text-sm leading-[1.375rem] break-inside-avoid"
          >
            <a
              href={`#${press.id}`}
              className="text-slate-800! no-underline! hover:text-primary! hover:underline!"
            >
              {press.name}
              {press.place && (
                <span className="text-slate-500">, {press.place}</span>
              )}
            </a>
            <span className="shrink-0 tabular-nums text-slate-500">
              {press.years}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PressList({ presses }: { presses: Press[] }) {
  return (
    <>
      {presses.map((press) => (
        <section key={press.id}>
          <Heading id={press.id}>
            {press.place ? `${press.name}, ${press.place}` : press.name}
            <span className="font-normal text-slate-500">
              {"\u00A0"}({press.books.length})
            </span>
          </Heading>
          {press.about?.map((text) => (
            <p key={text} className="my-3! text-left hyphens-none">
              {text}
            </p>
          ))}
          {press.contact && (
            <p className="my-3! text-left hyphens-none">
              {press.contact.text}{" "}
              <Ext href={press.contact.link.href}>
                {press.contact.link.label}
              </Ext>
              .
            </p>
          )}
          <ol className="not-prose list-none p-0 mt-2 text-left hyphens-none">
            {press.books.map((book) => (
              <Book key={`${book.year}-${book.title}`} book={book} />
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
