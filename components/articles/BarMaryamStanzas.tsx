/** The full texts of the hymn Bar Maryam, one version after the other. */

import type { ReactNode } from "react";
import { Mal, Syr } from "@/components/articles/SyriacMalayalam";
import {
  POEM,
  YOUKHANA,
  YOUKHANA_REFRAIN,
  type HymnStanza,
  type TurkicStanza,
} from "@/components/articles/barMaryamTexts";

const REFRAIN_MALAYALAM =
  "മറിയത്തിന്റെ പുത്രൻ, മറിയത്തിന്റെ പുത്രൻ, മറിയം പ്രസവിച്ച ദൈവപുത്രൻ.";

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

/** The same text in Malayalam or Latin letters, line by line. */
function Letters({ lines, latin }: { lines: string[]; latin?: boolean }) {
  return (
    <div className="mt-4 space-y-1 border-l-2 border-slate-200 pl-3 text-sm leading-relaxed text-slate-700">
      {lines.map((line) => (
        <div key={line}>{latin ? line : <Mal>{line}</Mal>}</div>
      ))}
    </div>
  );
}

function Translations({
  malayalam,
  english,
}: {
  malayalam: string;
  english: string;
}) {
  return (
    <div className="mt-3.5 grid gap-x-7 gap-y-2.5 text-sm leading-relaxed text-slate-600 sm:grid-cols-2">
      <p>
        <Mal>{malayalam}</Mal>
      </p>
      <p>{english}</p>
    </div>
  );
}

/** A Turkic stanza below the Syriac one that it translates. */
function Turkic({ syriac, latin, malayalam, english }: TurkicStanza) {
  return (
    <div className="mt-5 border-t border-dashed border-slate-200 pt-4">
      <div className="mb-2 text-xs text-slate-500">Turkic</div>
      <SyriacLines lines={syriac} />
      <Letters lines={latin} latin />
      <Translations malayalam={malayalam} english={english} />
    </div>
  );
}

/** The refrain, which is repeated after every stanza. */
export function Refrain({
  syriac,
  letters,
  turkic,
}: {
  syriac: string[];
  letters?: string;
  turkic?: TurkicStanza;
}) {
  return (
    <div className="border-b border-slate-200 bg-slate-50/60 px-4 py-5 sm:px-6">
      <div className="mb-3 text-xs font-medium text-slate-500">Refrain</div>
      <SyriacLines lines={syriac} />
      {letters && <Letters lines={[letters]} />}
      <Translations
        malayalam={REFRAIN_MALAYALAM}
        english="Son of Mary, Son of Mary, Son of God whom Mary bore."
      />
      {turkic && <Turkic {...turkic} />}
    </div>
  );
}

/** All stanzas of one version: Syriac, Malayalam letters if any, translations. */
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
          ({ title, syriac, letters, malayalam, english, added, turkic }, i) => (
            <li key={english} className="px-4 py-5 sm:px-6">
              {title && (
                <div className="mb-3 flex flex-wrap items-baseline gap-x-2 text-xs text-slate-500">
                  <span className="font-medium">
                    {title === "The ending" ? title : `${i + 1}. ${title}`}
                  </span>
                  {added && <span className="text-primary">not in Bedjan</span>}
                </div>
              )}
              <SyriacLines lines={syriac} />
              {letters && <Letters lines={letters} />}
              <Translations malayalam={malayalam} english={english} />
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
