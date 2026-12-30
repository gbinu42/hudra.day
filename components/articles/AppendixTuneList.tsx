import { Fragment } from "react";
import Link from "next/link";
import {
  AppendixEntry,
  AppendixName,
  AppendixPage,
  bonnScanIds,
} from "@/components/articles/festalBreviaryAppendix";
import { Mal, MalReading, Syr } from "@/components/articles/SyriacMalayalam";

/** The burgundy of the title, lighter: for what is red in the print, the qala and the shuraya. */
const RED_IN_PRINT = "text-[color-mix(in_oklch,var(--primary)_70%,white)]";

function TuneName({ name }: { name: AppendixName }) {
  if (!name.href) return <span className="text-slate-900">{name.text}</span>;
  return <Link href={name.href}>{name.text}</Link>;
}

const samplesOf = (entry: AppendixEntry): AppendixName[] =>
  !entry.sample
    ? []
    : Array.isArray(entry.sample)
      ? entry.sample
      : [entry.sample];

/** Keeps two letters joined when they stand in elements of different colours. */
const JOIN = "\u200D";

/** The page number given in the print, if any, and a link to the page of the hymn in the Bonn scan of the book it is in. */
function PrintedPage({ page }: { page: AppendixPage }) {
  return (
    <span className="ms-auto flex shrink-0 items-baseline gap-x-3 sm:flex-col sm:items-end">
      {page.letters ? <span>{page.letters}</span> : null}
      <span
        dir="ltr"
        className="whitespace-nowrap font-[family-name:var(--font-gentium)] text-sm leading-tight text-slate-500"
      >
        {page.letters
          ? `${page.number ? `p. ${page.number}` : "misprint"} · `
          : null}
        <a
          href={`https://digitale-sammlungen.ulb.uni-bonn.de/content/pageview/${bonnScanIds[page.book][page.bonnPage]}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {page.book}, p. {page.bonnPage}
        </a>
      </span>
    </span>
  );
}

/**
 * The line in Syriac, set out as in the print: the Beth in front of the resh qala ("to the tune of") in black, the name
 * in red, a red asterisk, the sample hymn in black, the shuraya in red, and the page number at the left end.
 */
function SyriacLine({ entry }: { entry: AppendixEntry }) {
  const samples = samplesOf(entry);
  const name = entry.reshQala.syriac;
  // no. 31 already begins with its Beth
  const ownBeth = entry.beth === "";
  return (
    <Syr className="mt-1 flex flex-wrap items-baseline gap-x-6 sm:flex-nowrap !text-2xl !leading-normal !text-slate-800">
      <span>
        {entry.ditto ? (
          <span>. .</span>
        ) : (
          <>
            {ownBeth ? name[0] : (entry.beth ?? "ܒ")}
            {JOIN}
            <span className={RED_IN_PRINT}>
              {JOIN}
              {ownBeth ? name.slice(1) : name}{" "}
              <span className="align-baseline text-[0.5em]">✻</span>
            </span>
          </>
        )}{" "}
        {samples.map((sample, i) => (
          <Fragment key={i}>{sample.syriac}. </Fragment>
        ))}
        {entry.shuraya ? (
          <span className={RED_IN_PRINT}>{entry.shuraya.syriac}.</span>
        ) : null}
      </span>
      <PrintedPage page={entry.page} />
    </Syr>
  );
}

/** The line in Malayalam letters. */
function MalayalamLine({ entry }: { entry: AppendixEntry }) {
  const samples = samplesOf(entry);
  return (
    <Mal className="mt-0.5 block text-left text-sm leading-relaxed text-slate-600">
      <MalReading text={entry.reshQala.malayalam} />
      {samples.length > 0 ? " - " : null}
      {samples.map((sample, i) => (
        <Fragment key={i}>
          {i > 0 ? ". " : null}
          <MalReading text={sample.malayalam} />
        </Fragment>
      ))}
      {entry.shuraya ? (
        <>
          {" / "}
          <span className={RED_IN_PRINT}>
            <MalReading text={entry.shuraya.malayalam} />
          </span>
        </>
      ) : null}
    </Mal>
  );
}

export default function AppendixTuneList({
  entries,
  markUnrecorded = false,
}: {
  entries: AppendixEntry[];
  markUnrecorded?: boolean;
}) {
  return (
    <ol className="not-prose list-decimal space-y-5 pl-6 my-6 font-[family-name:var(--font-gentium)] text-base leading-relaxed text-slate-700">
      {entries.map((entry) => (
        <li
          key={entry.num}
          value={entry.num}
          className={
            markUnrecorded && entry.unrecorded
              ? "border-l-2 border-primary pl-3 marker:font-semibold marker:text-primary"
              : "marker:text-slate-500"
          }
        >
          <span className="font-medium">
            <TuneName name={entry.reshQala} />
          </span>
          {entry.sample ? (
            <>
              {" - "}
              {samplesOf(entry).map((name, i) => (
                <Fragment key={i}>
                  {i > 0 ? ". " : null}
                  <TuneName name={name} />
                </Fragment>
              ))}
              {entry.shuraya ? (
                <>
                  {" / "}
                  <span className={RED_IN_PRINT}>{entry.shuraya.text}</span>
                </>
              ) : null}
            </>
          ) : (
            <>
              {" - "}
              <em>none given</em>
            </>
          )}
          {entry.repeatOf ? (
            <em className="ml-2 text-sm text-slate-600">
              probably a repeat of no. {entry.repeatOf}
            </em>
          ) : null}
          {entry.typo ? (
            <em className="ml-2 text-sm text-slate-600">probably a typo</em>
          ) : null}
          {markUnrecorded && entry.unrecorded ? (
            <em className="ml-2 text-sm text-amber-800">
              Malabar melody not known
            </em>
          ) : null}
          <MalayalamLine entry={entry} />
          <SyriacLine entry={entry} />
        </li>
      ))}
    </ol>
  );
}
