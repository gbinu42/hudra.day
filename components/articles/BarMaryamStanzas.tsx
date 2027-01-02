/** The full texts of the hymn Bar Maryam, one version after the other. */

import type { ReactNode } from "react";
import { Mal, MalReading, Syr } from "@/components/articles/SyriacMalayalam";
import {
  POEM,
  REFRAIN_LETTERS,
  YOUKHANA,
  YOUKHANA_REFRAIN,
  type HymnStanza,
  type TurkicStanza,
} from "@/components/articles/barMaryamTexts";

const FRAME =
  "not-prose my-7 overflow-hidden rounded-lg border border-slate-200 text-left hyphens-none";

function SyriacLines({ lines }: { lines: string[] }) {
  return (
    <div dir="rtl" lang="syc" className="space-y-2.5 text-right">
      {lines.map((line) => (
        <div key={line}>
          <Syr className="!text-[1.6rem] sm:!text-[1.75rem] !text-slate-800 !leading-snug">
            {line}
          </Syr>
        </div>
      ))}
    </div>
  );
}

/** The reading in Malayalam or Latin letters, line by line. */
function Letters({ lines, latin }: { lines: string[]; latin?: boolean }) {
  return (
    <div className="mt-4 space-y-1 border-l-2 border-slate-200 pl-3 text-sm leading-relaxed text-slate-700">
      {lines.map((line) => (
        <div key={line}>
          {latin ? (
            line
          ) : (
            <Mal>
              <MalReading text={line} />
            </Mal>
          )}
        </div>
      ))}
    </div>
  );
}

/** The translation, one line for each part of the stanza. */
function Translation({ lines }: { lines: string[] }) {
  return (
    <div className="mt-4 text-[0.95rem] leading-relaxed text-slate-700">
      {lines.map((line) => (
        <div key={line} className="pl-5 -indent-5">
          {line}
        </div>
      ))}
    </div>
  );
}

/** A Turkic stanza below the Syriac one that it translates. */
function Turkic({ syriac, latin, english }: TurkicStanza) {
  return (
    <div className="mt-5 border-t border-dashed border-slate-200 pt-4">
      <div className="mb-2 text-xs text-slate-500">Turkic</div>
      <SyriacLines lines={syriac} />
      <Letters lines={latin} latin />
      <Translation lines={english} />
    </div>
  );
}

/** The refrain, which is repeated after every stanza. */
export function Refrain({
  syriac,
  turkic,
}: {
  syriac: string[];
  turkic?: TurkicStanza;
}) {
  return (
    <div className="border-b border-slate-200 bg-slate-50/60 px-4 py-5 sm:px-6">
      <div className="mb-3 text-xs font-medium text-slate-500">Refrain</div>
      <SyriacLines lines={syriac} />
      <Letters lines={[REFRAIN_LETTERS]} />
      <Translation
        lines={[
          "The Son of Maryam, the Son of Maryam,",
          "the Son of Ālāhā, whom Maryam brought forth.",
        ]}
      />
      {turkic && <Turkic {...turkic} />}
    </div>
  );
}

/** All stanzas of one version: Syriac, its reading, translation. */
export function HymnText({
  stanzas,
  children,
}: {
  stanzas: HymnStanza[];
  children?: ReactNode;
}) {
  return (
    <div className={FRAME}>
      {children}
      <ol className="divide-y divide-slate-100">
        {stanzas.map(
          ({ title, syriac, letters, english, added, turkic }, i) => (
            <li key={syriac[0]} className="px-4 py-5 sm:px-6">
              {title && (
                <div className="mb-3 flex flex-wrap items-baseline gap-x-2 text-xs text-slate-500">
                  <span className="font-medium">
                    {title === "The ending" ? title : `${i + 1}. ${title}`}
                  </span>
                  {added && <span className="text-primary">not in Bedjan</span>}
                </div>
              )}
              <SyriacLines lines={syriac} />
              <Letters lines={letters} />
              <Translation lines={english} />
              {turkic && <Turkic {...turkic} />}
            </li>
          ),
        )}
      </ol>
    </div>
  );
}

const COLUMN = "w-1/2 pr-4 align-top";

/** The Turkic stanzas in Youkhana's books beside the transcription of the edition. */
export function YoukhanaText() {
  return (
    <div className={FRAME}>
      <div className="border-b border-slate-200 bg-slate-50/60 px-4 py-5 sm:px-6">
        <div className="mb-3 text-xs font-medium text-slate-500">Refrain</div>
        <SyriacLines lines={YOUKHANA_REFRAIN.syriac} />
        <Letters lines={[YOUKHANA_REFRAIN.latin]} latin />
      </div>
      <ol className="divide-y divide-slate-100">
        {YOUKHANA.map(({ syriac, latin, note }, i) => {
          const { title, turkic } = POEM[i];
          return (
            <li key={title} className="px-4 py-5 sm:px-6">
              <div className="mb-3 text-xs font-medium text-slate-500">
                {`${i + 1}. ${title}`}
              </div>
              <SyriacLines lines={syriac} />
              <table className="mt-4 w-full table-fixed text-left text-sm leading-relaxed text-slate-700">
                <thead className="text-xs text-slate-500">
                  <tr>
                    <th scope="col" className={`${COLUMN} pb-1 font-normal`}>
                      Youkhana
                    </th>
                    <th scope="col" className={`${COLUMN} pb-1 font-normal`}>
                      Pritula and Zieme
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {latin.map((line, n) => (
                    <tr key={line}>
                      <td className={`${COLUMN} py-0.5`}>{line}</td>
                      <td className={`${COLUMN} py-0.5`}>
                        {turkic?.latin[n].replace(/ bar maryam$/, "")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {note
                  .split("*")
                  .map((part, n) => (n % 2 === 1 ? <em key={n}>{part}</em> : part))}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
