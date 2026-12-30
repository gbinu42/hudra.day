import type { ReactNode } from "react";

/** Syriac text in the Adiabene font, as in the article Resh Qale. */
export function Syr({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      lang="syc"
      className={`font-east-syriac-adiabene text-3xl text-slate-600 leading-none ${className}`}
      dir="rtl"
      style={{ fontWeight: 400, fontSynthesis: "none" }}
    >
      {children}
    </span>
  );
}

export function Mal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      lang="ml"
      className={`[font-family:'Noto_Sans_Malayalam',sans-serif] ${className}`}
    >
      {children}
    </span>
  );
}

/** A Malayalam reading, with the soft Kāp (ക + U+0331 in the data) underlined. */
export function MalReading({ text }: { text: string }) {
  return text
    .split(/(ക[\u0d3e-\u0d4d\u0d57]?\u0331[\u0d3e-\u0d4d\u0d57]?)/)
    .map((part, i) =>
      i % 2 === 1 ? (
        <u
          key={i}
          className="underline decoration-[1.5px] underline-offset-[3px]"
        >
          {part.replace("\u0331", "")}
        </u>
      ) : (
        part
      ),
    );
}

/** The name of a tune in Syriac letters, in brackets after its Latin form. */
export function InSyriac({ children }: { children: string }) {
  return (
    <>
      (<Syr className="whitespace-nowrap !text-2xl">{children}</Syr>)
    </>
  );
}
