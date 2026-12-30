import Link from "next/link";
import AppendixTuneList from "@/components/articles/AppendixTuneList";
import AppendixPageGallery from "@/components/articles/AppendixPageGallery";
import { festalBreviaryAppendix } from "@/components/articles/festalBreviaryAppendix";
import { InSyriac, Syr } from "@/components/articles/SyriacMalayalam";

export default function FestalKthawaAppendix() {
  return (
    <>
      <div className="not-prose mb-4">
        <h2 className="text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          Introduction
        </h2>
      </div>
      <p>
        The breviary for the feasts,{" "}
        <em>
          Ṭaḵsā da-ṣlāwāṯā w-mazmōrē w-da-sṭar d-ṯeshmshāṯā ʿēttānāyāṯā
          d-yawmāṯā d-ʿēdē
        </em>{" "}
        (
        <Syr className="!text-2xl">
          ܛܲܟ݂ܣܵܐ ܕܲܨ̈ܠܵܘܵܬ݂ܵܐ ܘܡܲܙܡܘܿܪܹ̈ܐ ܘܕܲܣܛܲܪ ܕܬܸܫ̈ܡܫܵܬ݂ܵܐ ܥܹܕܬܵܢܵܝܵ̈ܬ݂ܵܐ ܕܝܵܘ̈ܡܵܬ݂ܵܐ ܕܥܹܐܕܹ̈ܐ
        </Syr>
        ), was printed at St. Joseph&rsquo;s Press, Mannanam, in 1886. It closes
        with an appendix of <em>qale</em> <InSyriac>ܩܵܠܹ̈ܐ</InSyriac>. Each entry
        names a <em>resh qala</em> <InSyriac>ܪܹܫ ܩܵܠܵܐ</InSyriac> and, in most
        cases, a sample hymn sung to that tune, together with the{" "}
        <em>shuraya</em> <InSyriac>ܫܘܼܪܵܝܵܐ</InSyriac> that precedes the hymn. The
        list is a snapshot of the named tunes current in the monastic tradition
        of Malabar at the end of the nineteenth century.
      </p>
      <p>
        The pages shown here are from the copy at Bonn. It has no title page,
        and is probably not from the first printing. The printings of the book
        are given in{" "}
        <Link href="/articles/syro-malabar-syriac-printed-books">
          Syro-Malabar Syriac Printed Books
        </Link>
        .
      </p>
      <p>
        The appendix records only part of the repertoire then in use. The ferial
        breviary has no corresponding list. For most tunes named here, the
        Malabar melody is known. A few have not yet been identified, and have
        possibly been lost forever.
      </p>
      <p>
        Where the appendix gives no sample hymn, the line below is marked{" "}
        <em>none given</em>. A tune whose Malabar melody has not yet been
        identified is marked <em>Malabar melody not known</em>. The tunes as
        they were sung in Malabar are catalogued in{" "}
        <Link href="/articles/resh-qale">Resh Qale</Link>.
      </p>
      <p>
        Many of the names in the list are links. Click on a name to open the
        page of that hymn.
      </p>
      <p>
        The appendix also gives a page number for most entries. It stands at the
        left end of the line in Syriac, as in the print. The link there opens
        the page of the hymn in the scans at Bonn: <em>feasts</em> is this
        breviary, and <em>ferial</em> is the ferial breviary.
      </p>

      <AppendixPageGallery />

      <div className="not-prose mt-10 mb-4">
        <h2 className="text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          The list
        </h2>
      </div>
      <AppendixTuneList entries={festalBreviaryAppendix} markUnrecorded />

      <div className="not-prose mt-10 mb-4">
        <h2 className="text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          The page numbers
        </h2>
      </div>
      <p>
        Of the 63 entries, 52 have a page number. In nos. 15, 26, 29, 51 and 56
        it is a page of this breviary, and in the others a page of the ferial
        breviary. The copy of the ferial breviary at Bonn is of the printing of
        1886. The numbers do not quite fit it, because the hymns stand a few
        pages further on, and more so towards the end of the book. So the
        appendix was made from another printing, probably the first one, of
        1876.
      </p>
      <p>
        The other eleven entries have no page number. Nos. 27, 30, 35, 37 and 38
        are linked to the sample hymn, and nos. 2, 16, 33 and 40 to a hymn with
        the name of the tune above it. No. 20 is linked to the hymn that begins
        with these words, and no. 28 to a hymn with the tune of no. 27.
      </p>
      <p>
        Six of the numbers are probably misprints. The hymns show which pages
        were meant: no. 3 <InSyriac>ܨܛܐ</InSyriac> is for 499, no. 4{" "}
        <InSyriac>ܨ̇ܒ</InSyriac> for 392, no. 32 <InSyriac>ܥܐ</InSyriac> for 501,
        no. 53 <InSyriac>ܠܙ</InSyriac> for 437, and no. 61{" "}
        <InSyriac>ܥܟܚ</InSyriac> for 525. No. 46 has only{" "}
        <Syr className="whitespace-nowrap !text-2xl">ܠ</Syr>, and must be for
        about 438.
      </p>
      <p>
        In the Bonn copy of the ferial breviary, a slip is pasted over the page
        of nos. 13 and 42 and covers its number. The number given here, 473, is
        the one written on the slip by hand.
      </p>

      <div className="not-prose mt-10 mb-4">
        <h2 className="text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 m-0">
          Notes
        </h2>
      </div>
      <ol className="not-prose list-decimal space-y-3 pl-6 my-6 font-[family-name:var(--font-gentium)] text-base leading-relaxed text-slate-700">
        <li>
          No. 15, <Link href="/hymns/hallelayn-byad">Ḥallelayn Byad</Link>{" "}
          <InSyriac>ܚܲܠܸܠܲܝܢܝ ܒܝܲܕ݂</InSyriac>: the sample given is a{" "}
          <em>shuraya</em> (also see no. 56), so it is possibly sung to the
          melody of the <em>shuraya</em>.
        </li>
        <li>
          No. 16, <Link href="/hymns/thuwa-lyalude">Ṭūvā lyallūdē</Link>{" "}
          <InSyriac>ܛܘܼܒ݂ܵܐ ܠܝܲܠܘܼܕܹ̈ܐ</InSyriac>, is a very popular hymn sung during
          the feast of Oshane in the Church of the East. It is a tragedy that
          such a beautiful melody was lost due to the Latinisation of the
          Passion week liturgy.
        </li>
        <li>
          No. 20, <Link href="/hymns/kyana-mayotha">Kyānā māyōṯā</Link>{" "}
          <InSyriac>ܟܝܵܢܵܐ ܡܵܝܘܿܬ݂ܵܐ</InSyriac>, can possibly be sung to the tune of{" "}
          <Link href="/hymns/adla-tayten">ʿAdlā Taytēn</Link>{" "}
          <InSyriac>ܥܲܕܠܵܐ ܬܲܝܬܹܝܢ</InSyriac>. On p. 969 of this breviary the hymn
          has the name of that tune above it.
        </li>
        <li>
          No. 28 is probably a typo. Its second word is printed almost without
          vowels and ends in a Yōḏ, where no. 27,{" "}
          <Link href="/hymns/ma-dashmanan">Mā Dashmaʿnan</Link>{" "}
          <InSyriac>ܡܵܐ ܕܲܫܡܲܥܢܲܢ</InSyriac>, ends in a Nūn.
        </li>
        <li>
          No. 40, Neṭṭayyav <InSyriac>ܢܸܬ݁ܛܲܝܲܒ݂</InSyriac>, is probably a repeat of
          no. 41, <Link href="/hymns/nettaiyaw">Neṭṭayyav Bdēḥlṯā</Link>{" "}
          <InSyriac>ܢܸܬ݁ܛܲܝܲܒ݂ ܒܕܸܚܠܬ݂ܵܐ</InSyriac>, and has the same Malabar melody.
        </li>
        <li>
          The <em>qale</em> of nos. 26 and 37 are named{" "}
          <Link href="/hymns/lashmay-shmayya">Lashmay Shmayyā</Link>{" "}
          <InSyriac>ܠܲܫܡܲܝ̈ ܫܡܲܝܵܐ</InSyriac> and Min Sāgdīnan Lāḵ{" "}
          <InSyriac>ܡ̣ܢ ܣܵܓ݂ܕܝܼܢܲܢ ܠܵܟ݂</InSyriac>. These must have been similar to the
          tune of <Link href="/hymns/mambua-hayye">Mambūʿ Ḥayyē</Link>{" "}
          <InSyriac>ܡܲܒ݁ܘܼܥ ܚܲܝܹ̈ܐ</InSyriac>, since the structure is similar. The
          appendix gives the same hymn for both, and on p. 195 of the breviary,
          the page given in no. 26, the hymn has the name of the tune of no. 37
          above it.
        </li>
      </ol>
    </>
  );
}
