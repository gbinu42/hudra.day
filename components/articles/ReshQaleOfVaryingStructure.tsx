import Link from "next/link";
import { InSyriac, Syr } from "@/components/articles/SyriacMalayalam";

const ArticleLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link
    href={href}
    className="text-primary underline underline-offset-2 hover:text-primary/80"
  >
    {children}
  </Link>
);

function CaseHeading({
  syr,
  children,
}: {
  syr: string;
  children: React.ReactNode;
}) {
  return (
    <div className="not-prose mt-8 mb-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
      <div>
        <h2 className="text-lg font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          {children}
        </h2>
      </div>
      <Syr className="ml-auto !text-slate-800">{syr}</Syr>
    </div>
  );
}

export default function ReshQaleOfVaryingStructure() {
  return (
    <>
      <div className="not-prose mb-6 rounded-lg bg-yellow-50 border border-yellow-300 px-5 py-3 flex items-center gap-3 text-yellow-800">
        <span className="text-lg" aria-hidden="true">
          🚧
        </span>
        <p className="text-sm font-medium m-0">
          Work in progress - this article is incomplete and may change
          significantly.
        </p>
      </div>

      <div className="not-prose mb-4">
        <h2 className="text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          Introduction
        </h2>
      </div>
      <p>
        The <em>Resh Qale</em> (<Syr>ܪܹܫ ܩܵܠܹ̈ܐ</Syr>, literally &ldquo;head
        melodies&rdquo;) are the named model tunes of East Syriac liturgical
        chant. This article is about <em>resh qale</em> whose texts do not all
        have the same structure, as they appear in performance and in printed
        texts. The main catalogue is given in{" "}
        <ArticleLink href="/articles/resh-qale">Resh Qale</ArticleLink>.
      </p>

      <CaseHeading syr="ܡܥܝܼܢܵܐ ܕܛܵܒ݂̈ܵܬ݂ܵܐ">
        <ArticleLink href="/hymns/mina-dtawatha">
          M&apos;ina d&apos;tawatha
        </ArticleLink>
      </CaseHeading>
      <p>
        Two <em>resh qale</em>, set to different types of text, share the name{" "}
        <em>M&apos;ina d&apos;tawatha</em>. One is sung to the tune of{" "}
        <ArticleLink href="/hymns/bmadnahay-sapra">
          <em>B&apos;madnahay Sapra</em>
        </ArticleLink>{" "}
        <InSyriac>ܒܡܲܕ݂ܢܵܚܲܝ̈ ܨܲܦܪܵܐ</InSyriac>, and the other to the tune of{" "}
        <em>Kyana Mayotha</em> <InSyriac>ܟܝܵܢܵܐ ܡܵܝܘܿܬ݂ܵܐ</InSyriac>.
      </p>

      <CaseHeading syr="ܡܵܐ ܕܲܫܡܲܥܢܲܢ">Ma Dashma&apos;nan</CaseHeading>
      <p>
        The tune of the <em>resh qala</em> <em>Ma Dashma&apos;nan</em> is said
        to be the same as that of <em>Hadu Hayla</em>{" "}
        <InSyriac>ܚܲܕܘܼ ܚܲܝܠܵܐ</InSyriac>, as is that of the funeral <em>qala</em>{" "}
        <ArticleLink href="/hymns/malka-mshiha-paroqan">
          <em>Malka Mshiha Paroqan</em>
        </ArticleLink>{" "}
        <InSyriac>ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܦܵܪܘܿܩܲܢ</InSyriac>. All three differ in the number of
        lines and in the syllables of each line. The <em>resh qala</em> for{" "}
        <em>Malka Mshiha Paroqan</em> is also given as{" "}
        <ArticleLink href="/hymns/malka-mshiha-paroqan">
          <em>Thuwe l&apos;Ruhak</em>
        </ArticleLink>{" "}
        <InSyriac>ܛܘܼܒܹܝܗ̇ ܠܪܘܼܚܵܟ݂</InSyriac>, which is yet another hymn of a
        different text type.
      </p>

      <CaseHeading syr="ܐܲܠܵܗܵܐ ܡܸܠܬ݂ܵܐ">
        <ArticleLink href="/hymns/alaha-meltha">Alaha Meltha</ArticleLink>
      </CaseHeading>
      <p>
        <em>Alaha Meltha</em> is a tune that can accommodate various numbers of
        lines, as long as they are in pairs.
      </p>
    </>
  );
}
