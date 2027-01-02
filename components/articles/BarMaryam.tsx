/**
 * The hymn Bar Maryam: the Syriac and Turkic sōgīṯā ascribed to Khamis bar
 * Qardahe, the hymns printed in Urmia and Paris, and the text sung in Malabar.
 */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HymnText, Refrain, YoukhanaText } from "@/components/articles/BarMaryamStanzas";
import {
  DENHA,
  MALABAR,
  POEM,
  SHORT_FORM,
  TURKIC_REFRAIN,
  YALDA,
  type TurkicStanza,
} from "@/components/articles/barMaryamTexts";
import { InSyriac, Mal, MalReading, Syr } from "@/components/articles/SyriacMalayalam";

function Heading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 not-prose text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 mt-10 mb-5 text-left">
      {children}
    </h2>
  );
}

function Subheading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3
      id={id}
      className="not-prose scroll-mt-24 text-base font-semibold font-[family-name:var(--font-lora)] text-slate-700 mt-9 mb-3 text-left"
    >
      {children}
    </h3>
  );
}

const YALDA_TURKIC = POEM[0].turkic as TurkicStanza;

const REFRAIN = ["ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** A stanza in Syriac with its translation below. */
function Stanza({ lines, english }: { lines: string[]; english: string[] }) {
  return (
    <div className="not-prose my-7 rounded-lg border border-slate-200 bg-slate-50/60 px-5 py-5 text-center">
      <div dir="rtl" lang="syc" className="space-y-3">
        {lines.map((line) => (
          <div key={line}>
            <Syr className="!text-2xl sm:!text-3xl !text-slate-800 !leading-snug">
              {line}
            </Syr>
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm leading-relaxed text-slate-600">
        {english.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
}

interface ContentRow {
  content: string;
  poem: string;
  bedjan: string;
  malabar: string;
}

/** Which stanzas each version has for each subject. */
const CONTENTS: ContentRow[] = [
  { content: "Birth at Bethlehem and the Magi", poem: "1", bedjan: "Yaldā 1", malabar: "1" },
  { content: "Angels, shepherds, star, Herod, and the Innocents", poem: "—", bedjan: "Yaldā 2–6", malabar: "2–6" },
  { content: "Baptism in the Jordan", poem: "2", bedjan: "Denḥā 1", malabar: "7" },
  { content: "Voice of the Father, blessing of the waters, humility", poem: "—", bedjan: "Denḥā 2–5", malabar: "8–11" },
  { content: "Fast of forty days", poem: "3", bedjan: "Denḥā 6", malabar: "12" },
  { content: "Mount Tabor", poem: "—", bedjan: "—", malabar: "13" },
  { content: "Entry into Jerusalem", poem: "4", bedjan: "Denḥā 7", malabar: "14" },
  { content: "Pasch with the disciples", poem: "5", bedjan: "Denḥā 8", malabar: "15" },
  { content: "Crucifixion", poem: "6", bedjan: "Denḥā 9", malabar: "16" },
  { content: "Three days in the tomb; Adam raised", poem: "7", bedjan: "Denḥā 10", malabar: "17" },
  { content: "Resurrection in splendour", poem: "—", bedjan: "—", malabar: "18" },
  { content: "Ascension", poem: "8", bedjan: "Denḥā 11", malabar: "19" },
  { content: "Sending of the Spirit (Pentecost)", poem: "9", bedjan: "Denḥā 12", malabar: "20" },
  { content: "Finding of the Cross", poem: "10", bedjan: "—", malabar: "21" },
  { content: "The Church", poem: "11", bedjan: "—", malabar: "22 (different text)" },
  { content: "Closing praise and ending", poem: "—", bedjan: "—", malabar: "23, ending" },
];

interface ManuscriptRow {
  name: string;
  date: string;
  place: string;
  href?: string;
}

const EDITION: ManuscriptRow[] = [
  {
    name: "Vatican, Borg. sir. 33",
    date: "16th–17th century",
    place: "ff. 240v–242v",
    href: "https://digi.vatlib.it/view/MSS_Borg.sir.33",
  },
  { name: "Birmingham, Mingana Syr. 51", date: "16th century (?)", place: "ff. 30r–35v" },
  { name: "Mardin, Chaldean Cathedral, CCM 402", date: "17th century", place: "ff. 92r–94v" },
  { name: "Cambridge, Add. 2055", date: "17th century (?)", place: "ff. 24r–30r" },
  { name: "Uppsala, Syr. 613", date: "1764", place: "ff. 84v–87r, 91r" },
  { name: "Cambridge, Add. 2041", date: "18th century", place: "ff. 114r–119v" },
  { name: "Cambridge, Add. 2820", date: "1882", place: "ff. 129r–132v" },
];

const FURTHER: ManuscriptRow[] = [
  {
    name: "Mosul, Chaldean Archdiocese, CAM 74",
    date: "18th century",
    place: "images 197–202",
    href: "https://www.vhmml.org/readingRoom/view/512030",
  },
  {
    name: "Mosul, Daughters of the Sacred Heart, CDSHJM 37",
    date: "18th century",
    place: "ff. 74r–76v",
    href: "https://www.vhmml.org/readingRoom/view/530139",
  },
  { name: "Birmingham, Mingana Syr. 129 (from the catalogue)", date: "1855, Ashitha", place: "within ff. 1–117" },
  { name: "Birmingham, Mingana Syr. 494 (from the catalogue)", date: "1609 and 1616", place: "f. 129a" },
  { name: "Baghdad, archives of the Metropolitan of the Church of the East (from Youkhana)", date: "1719", place: "not stated" },
];

interface Reading {
  syriac: string;
  english: string;
}

/** Where the Syriac in Youkhana's books differs from the edition. */
const SYRIAC_DIFFERENCES: { stanza: string; edition: Reading; youkhana: Reading }[] = [
  {
    stanza: "2. Denḥā",
    edition: { syriac: "ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ", english: "of King Christ, whom Mary brought forth" },
    youkhana: { syriac: "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ", english: "Mary brought forth King Christ" },
  },
  {
    stanza: "3. The Fast",
    edition: { syriac: "ܨܵܡ ܗ݇ܘܵܐ", english: "he fasted" },
    youkhana: { syriac: "ܘܨܵܡ ܗ݇ܘܵܐ", english: "and he fasted" },
  },
  {
    stanza: "4. Hosanna Sunday",
    edition: { syriac: "ܒܐܘܿܫܲܥܢܲܝ̈ܗܝ ܠܡܲܠܟܵܐ", english: "with his hosannas, (to) the King" },
    youkhana: { syriac: "ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ", english: "with their hosannas, the King" },
  },
  {
    stanza: "8. The Ascension",
    edition: { syriac: "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ", english: "and he sat there at the right hand" },
    youkhana: { syriac: "ܘܝܼܬܸܒ݂ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܕܐܲܒ݂ܘܼܗܝ", english: "and he sat at the right hand of his Father" },
  },
  {
    stanza: "10. The Cross",
    edition: { syriac: "ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ", english: "of King Christ" },
    youkhana: { syriac: "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ", english: "King Christ" },
  },
  {
    stanza: "11. The Church",
    edition: { syriac: "ܡ̣ܢ ܟܠ ܥܲܡ̈ܡܝܼܢ", english: "from all the peoples" },
    youkhana: { syriac: "", english: "a gap, as Youkhana’s manuscript could not be read here" },
  },
  {
    stanza: "11. The Church",
    edition: { syriac: "ܦܲܓ݂ܪܹܗ ܘܲܕ݂ܡܹܗ ܚܲܝܵܐ", english: "his body and his living blood" },
    youkhana: { syriac: "ܦܲܓ݂ܪܹܗ ܘܲܕ݂ܡܹܗ", english: "his body and his blood" },
  },
];

const TH = "px-2 py-2 sm:px-3 text-left font-semibold text-slate-700 align-bottom";
const TD = "px-2 py-2 sm:px-3 align-top";

function ManuscriptRows({ title, rows }: { title: string; rows: ManuscriptRow[] }) {
  return (
    <tbody>
      <tr className="border-t border-slate-200 bg-slate-50">
        <th colSpan={3} scope="colgroup" className={`${TD} text-left font-medium text-slate-600`}>
          {title}
        </th>
      </tr>
      {rows.map(({ name, date, place, href }) => (
        <tr key={name} className="border-t border-slate-100">
          <td className={TD}>{href ? <Ext href={href}>{name}</Ext> : name}</td>
          <td className={TD}>{date}</td>
          <td className={TD}>{place}</td>
        </tr>
      ))}
    </tbody>
  );
}

export default function BarMaryam() {
  return (
    <>
      <p>
        The East Syriac hymn <em>Bar Maryam</em> (&ldquo;Son of Mary&rdquo;)
        goes back to the Mongol period in Iraq, around the end of the thirteenth
        or the start of the fourteenth century. In the oldest manuscripts of the
        Church of the East, each stanza appears twice: first in Syriac and then
        in a Turkic language written in Syriac letters. The words{" "}
        <em>bar maryam</em> are repeated in both languages, and the Syriac
        refrain is still sung today:
      </p>
      <Stanza
        lines={["ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܡܲܪܝܲܡ:", "ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"]}
        english={[
          "The Son of Mary, the Son of Mary,",
          "the Son of God, whom Mary brought forth.",
        ]}
      />
      <p>
        The hymn follows the life of Christ from his birth at Bethlehem through
        his baptism, Passion, Resurrection, and Pentecost. In its longer forms,
        it goes on to the finding of the Cross and the founding of the Church.
        In Iraq it is still sung on the great feasts, especially <em>Yaldā</em>{" "}
        (Nativity) and <em>Denḥā</em> (Epiphany). In Kerala it was once heard on{" "}
        <em>Denḥā</em>, and the Knanaya also sing it at their weddings.
      </p>
      <p>
        In Kerala the text is known from <em>Purātanappāṭṭukaḷ</em>{" "}
        (&ldquo;Ancient Songs&rdquo;), a collection published by P. U. Lukas in
        1910. In 2022 Wilson Muriyadan of the Chaldean Syrian Church in Thrissur
        wrote an{" "}
        <Ext href="http://www.thecmsindia.org/aramaic-project/interviews-and-performances/ap-271-to-280/is-bar-maryam-son-of-mary-knanaya">
          article
        </Ext>{" "}
        for the website of the Christian Musicological Society of India showing
        that the hymn is found in the books of the Church of the East as a{" "}
        <em>sōgīṯā</em> for <em>Yaldā</em> and <em>Denḥā</em>. A comment below
        the article asked whether any text of the hymn from Kerala is older than
        Lukas&rsquo;s book of 1910.
      </p>
      <p>
        In this article I trace <em>Bar Maryam</em> across its three main
        versions: the bilingual Syriac and Turkic poem, the two hymns printed in
        Urmia and Paris in the nineteenth century, and the text sung in Malabar.
        I then return to the question of whether it is attested in Kerala before
        1910. As it turns out, the Malabar text is by far the fullest of the
        three, and keeps material that is missing from the nineteenth-century
        prints. The <a href="#texts">full texts</a> are given at the end.
      </p>

      <Heading>A poem from the Mongol period</Heading>
      <p>
        Around 1300, Arbela (modern Erbil) in northern Iraq was ruled by the
        Mongol Ilkhans of Persia, and Christians had an active place at their
        court. Doquz Khatun, the Christian wife of Hülegü Khan, had built a
        chapel at the khans&rsquo; summer residence on Mount Ala-Tagh. The East
        Syriac liturgy was still celebrated there long after her death, at least
        until 1291, with the patriarch of the Church of the East taking part.
        Khamis bar Qardahe, a priest and well-known poet who lived at or near
        Arbela, may well have been present at some of these services. Besides
        his church hymns, he wrote wine songs, one of which Anton Pritula has
        published as a poem for a khan&rsquo;s residence.
      </p>
      <p>
        Under Khamis&rsquo;s name, the manuscripts preserve a poem called a{" "}
        <em>sōgīṯā</em> of the Economy{" "}
        <InSyriac>ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</InSyriac>. A <em>sōgīṯā</em>{" "}
        (plural <em>sōgyāṯā</em>) is a Syriac stanzaic poem sung with a refrain,
        and <em>mdabrānūṯā</em> (the Economy) is the usual Syriac word for
        everything God did for our salvation in Christ. The poem moves through
        the church year in eleven stanzas, one for each of the major feasts:{" "}
        <em>Yaldā</em>, <em>Denḥā</em>, the Great Fast, Hosanna Sunday, the
        Pasch, the Passion, the Resurrection, the Ascension, Pentecost, the
        Cross, and the Church. Each Syriac stanza has four lines of 7, 7, 8, and
        8 syllables: two short lines that each end with <em>bar maryam</em>, a
        third line carrying the story forward, and the fixed closing line{" "}
        <em>(d-)malkā mshīḥā d-yeldaṯ maryam</em> (&ldquo;King Christ, whom Mary
        brought forth&rdquo;). Its refrain is the same one still sung in Kerala.
      </p>
      <p>
        It is not certain that Khamis himself wrote the poem. It is missing from
        the oldest surviving manuscript of his works, copied in 1394, so Anton
        Pritula and Peter Zieme, who published the{" "}
        <Ext href="https://doi.org/10.1163/2212943X-00702005">
          critical edition
        </Ext>{" "}
        in 2019, leave the question open. Even so, they date the poem close to
        his lifetime, because most manuscripts call the second language
        &ldquo;Mongol&rdquo;, a name that belongs to the period of Mongol rule.
        In their view, the Turkic stanzas are more likely the work of a
        Turkic-speaking writer who was in contact with him.
      </p>
      <p>
        Every stanza in the manuscripts is given twice, first in Syriac and then
        in a Turkic language written in Syriac script. Pritula and Zieme think
        that the choir sang each stanza in both languages in turn on its feast
        day, so that worshippers who did not know Syriac could follow along. The
        words <em>bar maryam</em> were left untranslated, so they are heard in
        both halves. Here is the Turkic stanza for <em>Yaldā</em>, with the
        editors&rsquo; translation:
      </p>
      <Stanza lines={YALDA_TURKIC.syriac} english={YALDA_TURKIC.english} />
      <p>
        In the Syriac it is the Magi who come to worship the child. In the
        Turkic they become khans, chiefs, and seigniors, the great men the
        listeners knew in their own world. In the next stanza John the Baptist
        is John Aga. Jerusalem is called the Holy City (<em>Quds</em>), as
        Muslims call it, and Jesus has his Qurʾānic name, <em>ʿĪsā</em>. For the
        feast of the Cross, the Syriac only gives the date when the wood was
        found. The Turkic tells how Helena, the mother of Constantine, came and
        found it, and calls her <em>Häläna Xatun</em>, using the same title as
        Doquz Khatun.
      </p>
      <p>
        Writing another language in Syriac letters is called Garshuni. Usually
        the language is Arabic, though there are also texts in Persian, Kurdish,
        and Armenian, and this poem is the earliest Turkic Garshuni text its
        editors know. The Syriac alphabet needed very few changes for Turkic:
        the soft <em>kāp</em> wrote the <em>kh</em> of <em>khan</em>{" "}
        <InSyriac>ܟ݂ܵܢ</InSyriac>, and the soft <em>gāmal</em> wrote the{" "}
        <em>g</em> of <em>aga</em> <InSyriac>ܐܵܓ݂ܵܐ</InSyriac>. Only the sounds{" "}
        <em>č</em> (ch) and <em>ǧ</em> (j) needed an extra letter, which the
        edition prints as the Garshuni <em>ṭēṯ</em>{" "}
        <Syr className="!text-2xl">ܜ</Syr>.
      </p>
      <p>
        Kerala has a Garshuni of its own, called <em>Karshon</em> or{" "}
        <em>Suriyāni Malayāḷam</em>. Because Malayalam has many sounds that
        Syriac lacks, scribes added eight letters from an old Malayalam script
        to the Syriac alphabet, and a few more later. For <em>ch</em>, many used{" "}
        <em>shīn</em> with a line underneath. As István Perczel has shown, the
        script was already in use in the sixteenth century, and the{" "}
        <Link href="/books/canons-of-the-synod-of-diamper-karshon">
          canons of the Synod of Diamper
        </Link>{" "}
        are among the texts preserved in it. In both places Garshuni helped
        people who could not understand Syriac, though it was used differently.
        In Mongol Iraq, the Turkic repeated the hymn itself for the people in
        church. In Malabar service books, the prayers stayed in Syriac while the
        directions for the priest were written in Malayalam Karshon. As Perczel
        explains, every priest could read Syriac letters, even if he did not
        understand the language.
      </p>

      <Heading>How the poem was copied</Heading>
      <p>
        Mongol rule ended in the fourteenth century, but scribes kept copying
        the bilingual poem. The surviving manuscripts were written between the
        sixteenth century (or perhaps the fifteenth, as Alessandro Mengozzi has
        suggested for Vatican Borg. sir. 33) and 1882. Most include it in the{" "}
        <em>Book of Khamis</em>, the collection of his poems. In Borg. sir. 33,
        on which the critical edition is based, the heading reads:
      </p>
      <Stanza
        lines={[
          "ܒܫܸܡ ܡܵܪܲܢ ܟܵܬ݂ܒܝܼܢܲܢ ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ܀",
          "ܕܲܥܒ݂ܝܼܕ݂ܵܐ ܠܡܲܠܦܵܢܵܐ ܟܵܡܝܼܣ ܡܢܵܚܵܐ܀",
          "ܬܲܪܥܵܐ ܒܣܘܼܪܝܵܝܵܐ ܘܬܲܪܥܵܐ ܒܡܘܼܓ݂ܠܵܝܵܐ.",
        ]}
        english={[
          "In the name of our Lord we write the sōgīṯā of the Economy,",
          "made by the late teacher Khamis,",
          "a stanza in Syriac and a stanza in Mongol.",
        ]}
      />
      <p>
        Here it is the last of the festal <em>sōgyāṯā</em>. Directly below it is
        the closing note{" "}
        <Syr className="!text-2xl">ܫܠܸܡ ܣܘܿܓ݂ܝ̈ܵܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</Syr>{" "}
        (&ldquo;Here end the <em>sōgyāṯā</em> of the Economy&rdquo;), and then
        the wine songs begin. A manuscript of the Daughters of the Sacred Heart
        in Mosul (CDSHJM 37) has the same order.
      </p>
      <p>
        In 1719 another priest named Khamis copied the poem into a 276-page book
        now kept in the archives of the Metropolitan of the Church of the East
        in Baghdad. Fr. Emmanuel Youkhana printed it from this manuscript in
        2012, in all seven volumes of his festal prayer books. By 1719 the
        Turkic was clearly no longer well understood: endings are separated from
        their words, other words are run together, and some lines make no clear
        sense. I have <a href="#text-youkhana">compared it</a> with the
        critical edition below.
      </p>
      <p>
        Altogether I know of twelve copies, which are{" "}
        <a href="#manuscripts">listed below</a>. As far as we can tell, all
        twelve have both languages. That is surprising, because in the printed
        books and in Kerala the hymn is in Syriac alone.
      </p>

      <Heading>Printed editions in Urmia and Paris</Heading>
      <p>
        The earliest printed edition I know of is the{" "}
        <Ext href="https://books.google.com/books?id=RuhdZ9cIn7kC">
          <em>Manuel de prières</em>
        </Ext>{" "}
        (<em>Kṯāḇā da-ṣlāwāṯā</em>), published in 1876 by Fr. Désiré Salomon at
        the Lazarist mission press in Urmia, in north-western Persia. Ten years
        later Paul Bedjan, a Chaldean Lazarist who came from Persia himself,
        included the hymn in his{" "}
        <Ext href="https://archive.org/details/bx4714.372.k731886">
          <em>Manuel de piété</em>
        </Ext>
        , printed in Paris in 1886.
      </p>
      <p>
        In these books the Turkic is gone and no author is named. Instead of one
        poem for the whole year, there are two Syriac hymns. The first,{" "}
        <Link href="/hymns/ethiled-lan-bar-maryam">
          <em>Eṯīled Lan Bar Maryam</em>
        </Link>
        , has six stanzas for <em>Yaldā</em> and is marked <em>rēsh qālā</em>{" "}
        <InSyriac>ܪܹܫ ܩܵܠܵܐ</InSyriac>, meaning that its melody is a{" "}
        <Link href="/articles/resh-qale">model tune</Link> for other texts. The
        second,{" "}
        <Link href="/hymns/amar-wa-byordnan-bar-maryam">
          <em>ʿMad Wā Byordnān Bar Maryam</em>
        </Link>
        , has twelve stanzas for <em>Denḥā</em> and is sung to the tune of the
        first.
      </p>

      <figure className="not-prose my-9 max-w-xl mx-auto">
        <Image
          src="/images/bar-maryam/bedjan-1886-p459.jpg"
          alt="The sōgīṯā of Yaldā in Syriac, with the refrain in red, in Bedjan's Manuel de piété of 1886"
          width={1400}
          height={1211}
          className="rounded-lg border border-slate-200 w-full h-auto"
        />
        <figcaption className="mt-2.5 text-xs leading-relaxed text-left text-muted-foreground font-sans">
          The start of the <em>sōgīṯā</em> of <em>Yaldā</em> in Bedjan&rsquo;s{" "}
          <em>Manuel de piété</em> (Paris, 1886), p. 459, with the refrain in
          red. Scan from the{" "}
          <Ext href="https://archive.org/details/bx4714.372.k731886">
            Internet Archive
          </Ext>
          .
        </figcaption>
      </figure>

      <p>
        Nine of the eleven Syriac stanzas of the old poem reappear here almost
        word for word. The other nine stanzas are new and tell the story of the
        two feasts in greater detail. For Christmas, the Son of Mary brings down
        the angels (<em>ʿīrē</em>, &ldquo;watchers&rdquo;) to praise his birth
        and calls the shepherds to the manger; he shows his star to the Magi of
        Persia, troubles the king who seeks his life, is taken to Egypt, and
        offers the Holy Innocents as a sacrifice to his hidden Father. At the
        Jordan, the Father speaks from heaven, the waters are blessed as a womb
        that brings forth life, and Christ humbles himself to ask his own
        servant for baptism.
      </p>
      <p>
        It seems very likely that the shorter eleven-stanza poem is the older of
        the two. Bedjan&rsquo;s hymn for <em>Denḥā</em> does not stop at the
        baptism, but goes on to the Fast, Palm Sunday, the Pasch, the Passion,
        the Resurrection, the Ascension, and Pentecost, none of which belong to
        Epiphany. The easiest explanation is that a poem on the whole year was
        split between <em>Yaldā</em> and <em>Denḥā</em>, with extra stanzas
        added to each part. The <em>Yaldā</em> hymn points the same way: in its
        first stanza the Magi have already arrived to worship the child, and
        only in stanzas 2 to 4 do we go back to the angels, the shepherds, and
        the star. Of course, an older Syriac-only manuscript could still turn up
        and prove otherwise, but on present evidence the shorter poem looks
        closer to the original.
      </p>
      <p>
        Both the Urmia and Paris prints end at Pentecost and leave out the
        stanzas on the Cross and the Church. Interestingly, the Syriac text in
        one of the older manuscripts, Mingana Syr. 51 in Birmingham (which
        differs from the other copies in many places), also stops at Pentecost.
        The printed hymn may go back to a branch of the tradition with that
        shorter ending.
      </p>

      <Heading>The Malabar text</Heading>
      <p>
        In Kerala the hymn comes down to us in P. U. Lukas&rsquo;s{" "}
        <em>Purātanappāṭṭukaḷ</em>, a collection of old Knanaya songs. In later
        editions it appears in the appendix, with the Syriac written in
        Malayalam letters, the reverse of Karshon.
      </p>
      <p>
        Of the three versions, the Malabar text is by far the fullest. The old
        bilingual poem has eleven stanzas and Bedjan&rsquo;s two hymns together
        have eighteen. The Malabar text has twenty-three stanzas and a short
        ending, and includes every event found in the other two. It joins
        Bedjan&rsquo;s two hymns into one and then continues past Pentecost to
        the finding of the Cross, the Church, and a closing praise.
      </p>
      <p>
        Because all eighteen stanzas of Bedjan appear here in the same order,
        Fr. Joseph Palackal has suggested that Lukas used Bedjan&rsquo;s book.
        Yet Bedjan alone cannot explain the Malabar text. Right after Pentecost,
        where Bedjan stops, the Malabar version goes on to the finding of the
        Cross:
      </p>
      <Stanza lines={MALABAR[20].syriac} english={MALABAR[20].english} />
      <p>
        Restored here to Syriac script, this stanza is not in Bedjan at all. It
        is, however, in the old Syriac and Turkic poem, where stanza 10 reads:
      </p>
      <Stanza lines={POEM[9].syriac} english={POEM[9].english} />
      <p>
        Apart from small differences, such as <em>da-ṣlīḇūṯāḵ</em> (&ldquo;of
        your crucifixion&rdquo;) in place of <em>da-ṣlīḇūṯā</em> (&ldquo;of the
        crucifixion&rdquo;), it is the same stanza, with the same date: the
        thirteenth of <em>Īlōl</em> (September), when the Church of the East
        keeps the feast of the Cross. Whoever sang or wrote this in Malabar did
        not get it from Bedjan. Part of the older text must have reached Kerala
        by another route. Two smaller details point the same way: in stanza 7 (
        <em>Denḥā</em>), Malabar has the masculine <em>nḥeṯ</em> (&ldquo;came
        down&rdquo;), agreeing with Mingana Syr. 51 against Bedjan&rsquo;s
        feminine <em>neḥtaṯ</em>; and in stanza 16 (the Passion), it says Christ
        &ldquo;suffered&rdquo; (<em>ḥash</em>) on the Cross where both Bedjan
        and the old poem have &ldquo;went up&rdquo; (<em>sleq</em>).
      </p>
      <p>
        After the Cross, both the old poem and the Malabar text have a stanza on
        the Church, though in different words. In the old poem, Christ chooses
        the Church from among all peoples and gives her his body and his living
        blood. In Malabar, he takes the holy Church as his bride through Simon
        Kēpā, the son of Jonah. Three more stanzas are known only from Malabar:
        one on Mount Tabor, where Christ shows his glory to Moses and Elijah; a
        second on his Resurrection in splendour; and a closing stanza of praise.
        Where they came from is still unknown.
      </p>
      <p>
        In a note to the tenth edition of <em>Purātanappāṭṭukaḷ</em> (2002), Fr.
        Jacob Vellian already pointed out that the last seven lines are not in
        Bedjan. I have used that tenth edition here, together with Fr. Placid
        Podipara&rsquo;s translation from the third edition (1954). I have not
        yet been able to see the 1910 first edition to check whether those lines
        were already there.
      </p>
      <p>
        One line shows how easily a text can change when it moves between
        scripts. In the short version recorded on the CD{" "}
        <Link href="/articles/qambel-maran-cd">
          <em>Qambel Maran</em>
        </Link>
        , as printed in the{" "}
        <Ext href="https://thecmsindia.org/encyclopedia-of-syriac-chants/b/bar-maryam-son-of-mary">
          Encyclopedia of Syriac Chants
        </Ext>
        , the Son of Mary &ldquo;put forth branches&rdquo;{" "}
        <InSyriac>ܐܵܘܥܝܼ ܣܵܘܟܹܐ</InSyriac> according to the prophecy. Both the
        1876 and 1886 prints read &ldquo;he showed his star&rdquo;{" "}
        <InSyriac>ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ</InSyriac>, which fits the next line about
        the Magi of Persia seeing that he had come down to earth. Lukas and the
        short version on the{" "}
        <Ext href="https://www.knanayology.org/2022/01/01/barumariam-song-in-syriac-malayalam/">
          Knanayology website
        </Ext>{" "}
        also have the star, written in Malayalam letters. In Malayalam script
        the two phrases look and sound very much alike, and it was almost
        certainly when the text was turned back into Syriac that &ldquo;showed
        his star&rdquo; became &ldquo;put forth branches&rdquo;.
      </p>

      <Heading>When the hymn is sung</Heading>
      <p>
        In the manuscripts and the nineteenth-century prints,{" "}
        <em>Bar Maryam</em> is a feast-day hymn, and in Iraq it has stayed one.
        Vellian notes that in some churches near Mosul it is sung at communion
        and in processions. On a{" "}
        <Ext href="http://www.thecmsindia.org/interviews-and-performances-part-3/ap3-01-to-10/bar-maryam-chaldean-version-from-iraq-fr-stefan-rabban-cor-episcopa">
          recording from Kirkuk
        </Ext>
        , Cor-episcopa Fr. Stefan Rabban sings three stanzas with the refrain
        after each, just as in Kerala.
      </p>
      <p>
        In Kerala too it was sung on a feast day. Fr. Joseph Kurmankan wrote in
        1944 that in former times it was heard at Kuravilangad and elsewhere on{" "}
        <em>Denḥā</em>, during the procession around the open-air cross before
        the noon <em>Qurbānā</em>. Vellian recalls that in Kerala, as in
        Mesopotamia, people used to bathe in the river on the night before{" "}
        <em>Denḥā</em> in memory of Christ&rsquo;s baptism, which is why the
        feast is called <em>rākkuḷi</em> (&ldquo;night bathing&rdquo;) in
        Malayalam. Bedjan&rsquo;s second hymn, which opens with Christ in the
        Jordan, was meant for this day, and Lukas himself, according to
        Podipara, noted that the hymn belonged to the Chaldean offices of
        Christmas and Epiphany.
      </p>
      <p>
        The Knanaya sing <em>Bar Maryam</em> at weddings, after the{" "}
        <em>Qurbānā</em>. Vellian explains it as a blessing on the couple,
        recalling the Lord who raised marriage to a sacrament. There is no
        record of when this custom began, and people have argued for a long time
        over whether the hymn belongs to the Knanaya alone. Kurmankan&rsquo;s
        1944 book was written against their claims, and he insisted that the
        hymn had nothing to do with weddings, so his remarks about Kuravilangad
        need to be read with that in mind. Fr. Joseph Palackal took up the
        question again in the 2022 video published with Wilson Muriyadan&rsquo;s
        article.
      </p>

      <Heading>The Book of Khamis in Malabar</Heading>
      <p>
        If there was ever a manuscript of <em>Bar Maryam</em> in Kerala, the
        likeliest place to find it is the <em>Book of Khamis</em>, which was
        definitely known there. In 1599 the Synod of Diamper drew up a list of
        Syriac books that the St. Thomas Christians were forbidden to keep or
        read. In Michael Geddes&rsquo;s English translation of 1694, one entry
        reads:
      </p>
      <blockquote className="not-prose border-l-4 border-primary/30 pl-4 my-6 text-slate-600 text-sm leading-relaxed text-left">
        Also the Book intituled <em>Camiz</em>; wherein it is said, That the
        Divine Word, and the Son of the Virgin are not the same; and that our
        Lady brought forth with Pain.
      </blockquote>
      <p>
        The synod does not mention <em>Bar Maryam</em>, whose refrain plainly
        calls the Son of Mary the Son of God. Still, it ordered all Syriac books
        to be handed over within two months to be corrected or destroyed, and
        the offices of Advent and Christmas were to be torn out of the
        breviaries and burnt. That may be one reason why no old copy of a{" "}
        <em>Yaldā</em> hymn has survived in Kerala.
      </p>
      <p>
        Two Vatican manuscripts with poems of Khamis, Vat. sir. 186 and Vat.
        sir. 188, may also have been in Malabar. Giorgio Levi della Vida was
        almost sure they had belonged to Mar Joseph, the sixteenth-century
        Chaldean metropolitan, who would have taken them to Italy. J. P. M. van
        der Ploeg, who reports this view, did not think it was proved.
      </p>
      <p>
        Khamis&rsquo;s poems did not disappear from Kerala after Diamper. In the
        library of the Malankara Catholic Archbishop in Trivandrum, van der
        Ploeg saw a composite manuscript (MS 1, library no. 278), one part of
        which was finished in 1734 at a church of St. Thomas in Malabar. On ff.
        4v–19v it has festal <em>sōgyāṯā</em> from Palm Sunday to the
        Dedication of the Church, followed by three pages for &ldquo;some other
        days&rdquo;. At the end of those three pages, on f. 19v, is the exact
        same closing note that sits below <em>Bar Maryam</em> in Borg. sir. 33
        (&ldquo;Here end the <em>sōgyāṯā</em> of the Economy&rdquo;), right
        before the poems of Khamis begin.
      </p>
      <p>
        Van der Ploeg does not say what was on those three pages, and they may
        have had nothing to do with our hymn. Even so, the comparison with Vat.
        sir. 188 is striking. To judge from the first lines in the
        Assemanis&rsquo; catalogue, Vat. sir. 188 has the feasts in much the
        same order and the same closing note on f. 81v, but there the note
        follows straight after the Dedication songs, with <em>Bar Maryam</em>{" "}
        missing. The Trivandrum manuscript has something extra at that very
        spot. Van der Ploeg also noted that insects had eaten large holes in the
        pages.
      </p>
      <p>
        When I asked the Archbishop&rsquo;s House in Trivandrum whether I could
        see the manuscript, I was told that it is probably no longer there, as
        the collection had been moved to the St. Ephrem Ecumenical Research
        Institute (SEERI) in Kottayam. This matches the note at the{" "}
        <Ext href="https://hmml.org/collections/repositories/india/syro-malankara-catholic-church--major-archdiocese-of-trivandrum/">
          Hill Museum &amp; Manuscript Library
        </Ext>{" "}
        (HMML), which says the collection had belonged to the family of Mar
        Ivanios and was split into two parts, one of which went to SEERI.
        However, MS 1 is not in the SEERI catalogue, nor is it among the
        Trivandrum manuscripts photographed for vHMML in 2009 and 2010. Those
        begin at MS 2, so MS 1 may already have been missing by then. Where it
        is today is unknown.
      </p>

      <Heading>What is still missing</Heading>
      <p>
        The question asked in 2022 cannot yet be answered. The hymn is centuries
        older than <em>Purātanappāṭṭukaḷ</em> and began as a feast-day{" "}
        <em>sōgīṯā</em> of the Church of the East, but no copy from Kerala older
        than Lukas&rsquo;s 1910 book has been found. Until one turns up, we
        cannot say how long the fuller Malabar version has been sung there, or
        where its five extra stanzas were written.
      </p>
      <p>
        The hymn is not in the collection of Khamis&rsquo;s poems at Thrissur
        (THRI 25), nor in the Mannanam <em>Book of Khamis</em> (MANN 108), which
        was in any case copied at Alqosh in 1701. Over twenty other collections
        were checked on vHMML, several of them only in part, without finding
        another copy. Wilson Muriyadan&rsquo;s article mentions a
        sixteenth-century manuscript with the hymn, without giving a shelfmark;
        it may be one of the copies listed below.
      </p>
      <p>
        A Syriac-only manuscript would show how old the version printed in Urmia
        and Paris is, and a manuscript from Malabar (or a book printed before
        1876) might explain the Malabar-only stanzas and how the Cross stanza
        reached Kerala. If you know of such a manuscript, a pre-1876 print, or
        where Trivandrum MS 1 is now, please leave a note in the comments below.
      </p>

      <Heading id="manuscripts">The known manuscripts</Heading>
      <p>
        Pritula and Zieme&rsquo;s edition uses seven manuscripts, listed here
        with the dates and folios given by the editors. For the first, Borg.
        sir. 33, Alessandro Mengozzi has suggested the fifteenth century. Five
        further copies not used in the edition follow below.
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Manuscript</th>
              <th scope="col" className={TH}>Date</th>
              <th scope="col" className={TH}>Folios / Location</th>
            </tr>
          </thead>
          <ManuscriptRows title="Used in the edition of Pritula and Zieme" rows={EDITION} />
          <ManuscriptRows title="Further copies" rows={FURTHER} />
        </table>
      </div>
      <p>
        The two Mosul manuscripts can be viewed on vHMML after signing in. In
        CAM 74 the hymn is easy to miss, because the catalogue description does
        not mention it. For Mingana Syr. 129 and 494 in Birmingham I have only
        Mingana&rsquo;s catalogue, which records in each a <em>sōgīṯā</em> in
        Syriac and Turkish, by Khamis in the first and probably by him in the
        second. They are very likely the same poem, though this still needs to
        be checked. The Baghdad manuscript of 1719 is known to me only through
        Youkhana&rsquo;s print.
      </p>

      <Heading id="stanzas">Comparing the three versions</Heading>
      <p>
        The table below shows how the stanzas line up across the three versions.
        For Malabar I have used the tenth edition of <em>Purātanappāṭṭukaḷ</em>{" "}
        (2002) and Podipara&rsquo;s translation from the third edition (1954).
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Subject</th>
              <th scope="col" className={TH}>Syriac and Turkic</th>
              <th scope="col" className={TH}>Bedjan (1886)</th>
              <th scope="col" className={TH}>Malabar (Lukas)</th>
            </tr>
          </thead>
          <tbody>
            {CONTENTS.map(({ content, poem, bedjan, malabar }) => (
              <tr key={content} className="border-t border-slate-100">
                <td className={TD}>{content}</td>
                <td className={TD}>{poem}</td>
                <td className={TD}>{bedjan}</td>
                <td className={TD}>{malabar}</td>
              </tr>
            ))}
            <tr className="border-t border-slate-200 bg-slate-50 font-medium">
              <td className={TD}>Total stanzas</td>
              <td className={TD}>11</td>
              <td className={TD}>18</td>
              <td className={TD}>23 and ending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Heading id="texts">The full texts</Heading>
      <p>
        The refrain is given once at the start of each version and is repeated
        after every stanza. Syriac words in the text are written in East Syriac
        transliteration: a line over a vowel marks a long vowel (<em>ā</em>,{" "}
        <em>ē</em>, <em>ī</em>, <em>ō</em>, <em>ū</em>), a line under a letter
        marks a soft consonant (<em>ḇ</em>, <em>ḡ</em>, <em>ḏ</em>, <em>ḵ</em>,{" "}
        <em>ṯ</em>), a dot below marks the emphatic and pharyngeal letters (
        <em>ḥ</em>, <em>ṣ</em>, <em>ṭ</em>), and <em>ʿ</em> marks <em>ʿē</em>.
      </p>
      <p>
        Below each Syriac stanza is a Malayalam-script reading following the
        Malabar pronunciation, prepared by the same rules for all the versions.
        A line under{" "}
        <Mal>
          <MalReading text={"ക\u0331"} />
        </Mal>{" "}
        marks the soft <em>kāp</em>.
      </p>
      <p>
        The English translations of the Syriac are line-by-line renderings
        modelled on Fr. Placid Podipara&rsquo;s translation of the Malabar text,
        and are not meant for singing. The Latin transcriptions and English
        translations of the Turkic stanzas are quoted from Pritula and Zieme
        (2019).
      </p>
      <ul className="list-disc pl-5 space-y-1 text-left marker:text-slate-400">
        <li>
          <a href="#text-poem">The poem in Syriac and Turkic</a>
        </li>
        <li>
          <a href="#text-youkhana">The Baghdad copy in Youkhana&rsquo;s books</a>
        </li>
        <li>
          <a href="#text-yalda">The hymn of Yaldā in Bedjan (1886)</a>
        </li>
        <li>
          <a href="#text-denha">The hymn of Denḥā in Bedjan (1886)</a>
        </li>
        <li>
          <a href="#text-malabar">The Malabar text</a>
        </li>
        <li>
          <a href="#text-short">The short form on the CD Qambel Maran</a>
        </li>
      </ul>

      <Subheading id="text-poem">The poem in Syriac and Turkic</Subheading>
      <p>
        The text follows Pritula and Zieme (pp. 306–313). Because the edition
        does not mark every vowel, the Syriac vowel signs have been filled in
        here from Youkhana and Bedjan. In the Turkic lines the vowels are left
        as printed, except in Syriac words. Below each Turkic stanza are the
        editors&rsquo; transcription and English translation (pp. 316–321),
        where <em>x</em> is <em>kh</em>, <em>č</em> is <em>ch</em>, <em>ǧ</em>{" "}
        is <em>j</em>, and <em>š</em> is <em>sh</em>.
      </p>
      <p>
        The Turkic often paraphrases the Syriac quite freely, though its fourth
        line stays the same in all eleven stanzas.
      </p>
      <HymnText stanzas={POEM}>
        <Refrain
          syriac={["ܒܲܪ ܡܲܪܝܲܡ. ܒܲܪ ܡܲܪܝܲܡ. ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."]}
          turkic={TURKIC_REFRAIN}
        />
      </HymnText>

      <Subheading id="text-youkhana">
        The Baghdad copy in Youkhana&rsquo;s books
      </Subheading>
      <p>
        Emmanuel Youkhana prints the poem with full vowels; the same text
        appears in volume 1 (pp. 321–324) and volume 6 (pp. 172–175). In the
        heading, the second language is called &ldquo;Turkish&rdquo; rather than
        &ldquo;Mongol&rdquo;, and the <em>sōgīṯā</em> is said to be suitable
        both for the feasts of the Economy and for the commemoration of Mart
        Maryam.
      </p>
      <p>
        The Syriac is very close to the critical edition, differing in only
        seven places:
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Stanza</th>
              <th scope="col" className={TH}>Edition</th>
              <th scope="col" className={TH}>Youkhana (2012)</th>
            </tr>
          </thead>
          <tbody>
            {SYRIAC_DIFFERENCES.map(({ stanza, edition, youkhana }) => (
              <tr key={edition.syriac} className="border-t border-slate-100">
                <td className={TD}>{stanza}</td>
                {[edition, youkhana].map(({ syriac, english }) => (
                  <td key={english} className={TD}>
                    {syriac && (
                      <Syr className="!text-xl !text-slate-800 !leading-snug">
                        {syriac}
                      </Syr>
                    )}
                    <div className="mt-1 text-slate-600">{english}</div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        In stanza 4 (Hosanna Sunday) Youkhana agrees with Bedjan, whereas in
        stanza 8 (the Ascension) Bedjan agrees with the edition.
      </p>
      <p>
        The Turkic differs much more. Like Mingana Syr. 51, Youkhana&rsquo;s
        text has <em>xānmēs</em> (&ldquo;our Lord&rdquo;) with a final{" "}
        <em>s</em>, spells the word for &ldquo;pearl&rdquo; in the refrain
        without a <em>d</em>, and uses the verb &ldquo;took&rdquo; (
        <em>dutmıš</em>) in stanza 6 (the Passion). In most other places,
        however, it sides with the majority of manuscripts against Mingana Syr.
        51: in stanza 2 (<em>Denḥā</em>), for instance, it has the word for the
        Christians where Mingana Syr. 51 has &ldquo;for us&rdquo;. Seven of the
        eleven stanzas also contain readings not recorded from any of the
        manuscripts in the edition. Youkhana&rsquo;s 1719 Baghdad manuscript
        thus looks like an independent witness, not a copy of one of the seven.
      </p>
      <p>
        The copyist, or an earlier scribe, clearly no longer understood the
        Turkic well. The plural ending <em>-lar</em> is often broken off from
        its noun, other words are run together, and several lines have become
        garbled. For that reason I have not tried to translate Youkhana&rsquo;s
        Turkic stanzas here.
      </p>
      <p>
        Still, one line may help with a difficult passage in the edition. In
        stanza 10 (the Cross), Helena gives out <em>tümänlär mal</em>, which
        Pritula and Zieme translate as &ldquo;tens of thousands of
        relics&rdquo;, even though <em>mal</em> usually means goods, wealth, or
        livestock; they also note that the next word, <em>ögindä</em>, is hard
        to explain. Youkhana&rsquo;s text has{" "}
        <em>mīn tumān larmāl undā</em>, which could be read as &ldquo;a thousand{" "}
        <em>tümän</em>s, goods, there&rdquo; (a <em>tümän</em> is ten thousand,
        and also a sum of money). The line would then be about the wealth Helena
        gave away, matching what Eusebius writes in his{" "}
        <em>Life of Constantine</em> (III.44), that on her journey she gave
        money and clothes to the poor. That is only a suggestion, for someone
        who knows older Turkic texts to judge.
      </p>
      <p>
        Below each stanza, the first three lines (leaving out{" "}
        <em>bar maryam</em>) are transliterated letter for letter from
        Youkhana&rsquo;s print beside the transcription of Pritula and Zieme,
        using the signs of the edition plus <em>ğ</em> for the soft{" "}
        <em>gāmal</em>.
      </p>
      <YoukhanaText />

      <Subheading id="text-yalda">The hymn of Yaldā in Bedjan (1886)</Subheading>
      <p>
        Paul Bedjan, <em>Manuel de piété</em> (Paris, 1886), pp. 459–460.
      </p>
      <HymnText stanzas={YALDA}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-denha">The hymn of Denḥā in Bedjan (1886)</Subheading>
      <p>
        Paul Bedjan, <em>Manuel de piété</em> (Paris, 1886), pp. 461–463. The
        heading notes that it is sung to the tune of the hymn of <em>Yaldā</em>.
      </p>
      <HymnText stanzas={DENHA}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-malabar">The Malabar text</Subheading>
      <p>
        This text follows the tenth edition of <em>Purātanappāṭṭukaḷ</em>{" "}
        (2002), pp. 235–236. That book prints the Syriac only in Malayalam
        letters, often splitting the words in the wrong places. Here the hymn
        has been put back into Syriac script, and the Malayalam reading has been
        made afresh from the Syriac.
      </p>
      <p>
        Where the Malabar text agrees with Bedjan, Bedjan&rsquo;s Syriac
        spelling is followed, apart from the two readings mentioned earlier:
        stanza 7 has the masculine <em>nḥeṯ</em> (&ldquo;came down&rdquo;), as
        in Mingana Syr. 51, and stanza 16 has <em>ḥash</em>{" "}
        (&ldquo;suffered&rdquo;) on the Cross where Bedjan has <em>sleq</em>{" "}
        (&ldquo;went up&rdquo;). The five stanzas not in Bedjan and the short
        ending had to be restored from the Malayalam letters alone.
        Podipara&rsquo;s translation and, for stanza 21, the old poem were a
        great help, though a few individual words remain uncertain.
      </p>
      <HymnText stanzas={MALABAR}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-short">
        The short form on the CD Qambel Maran
      </Subheading>
      <p>
        This short version is the one recorded on the CD <em>Qambel Maran</em>,
        as given in the Encyclopedia of Syriac Chants. It takes the refrain, the
        first two lines of stanzas 4, 9, 20, 15, and 23 of the Malabar text, and
        the ending. The version on the Knanayology website leaves out stanza 23
        and puts stanza 15 before stanza 20. In the second couplet I have kept
        the sung reading <em>awʿī sawkē</em> (&ldquo;put forth branches&rdquo;),
        even though the older texts have <em>ḥāwī kawkḇēh</em> (&ldquo;showed
        his star&rdquo;).
      </p>
      <HymnText stanzas={SHORT_FORM} />

      <Heading>Acknowledgements</Heading>
      <p>
        The text of the bilingual poem, the transcription and translation of its
        Turkic stanzas, and much of what is said here about its date and
        manuscripts come from the edition of Anton Pritula and Peter Zieme, and
        I thank them for their work. I am also indebted to the prayer books of
        Fr. Emmanuel Youkhana, the collection of P. U. Lukas, the research of
        Wilson Muriyadan, and Fr. Placid Podipara, whose translation of the
        Malabar text served as the model for the English given here. Any
        mistakes in the translations from Syriac, the added vowels, the
        restored Syriac, or the transliterations are mine.
      </p>

      <Heading>Sources</Heading>
      <ul className="list-disc pl-5 space-y-2 text-left marker:text-slate-400">
        <li>
          Assemani, S. E., and J. S. Assemani.{" "}
          <Ext href="https://archive.org/details/AssemaniBAVI3">
            <em>
              Bibliothecae Apostolicae Vaticanae Codicum Manuscriptorum
              Catalogus
            </em>
          </Ext>
          , Part I, vol. 3 (Rome, 1759), pp. 406–408 (on Vat. sir. 188).
        </li>
        <li>
          Bedjan, Paul.{" "}
          <Ext href="https://archive.org/details/bx4714.372.k731886">
            <em>Manuel de piété</em>
          </Ext>{" "}
          (Paris, 1886), pp. 459–463.
        </li>
        <li>
          Geddes, Michael.{" "}
          <Ext href="https://archive.org/details/historyofchurcho00gedd">
            <em>The History of the Church of Malabar</em>
          </Ext>{" "}
          (London, 1694), pp. 154–172 (Synod of Diamper, Action III, Decrees
          14–16).
        </li>
        <li>
          Kurmankan, Joseph.{" "}
          <Ext href="https://archive.org/details/ThekkumbhagarumVadakkumbhagarum">
            <em>Thekkumbhagarum Vadakkumbhagarum</em>
          </Ext>{" "}
          (1944), p. 447.
        </li>
        <li>
          Lukas, P. U. <em>Purātanappāṭṭukaḷ</em>, 10th ed. (Kottayam, 2002),
          pp. 234–237, with a note by Jacob Vellian.
        </li>
        <li>
          Mingana, Alphonse.{" "}
          <Ext href="https://archive.org/details/MinganaCatalogueOfTheMinganaCollection.I">
            <em>Catalogue of the Mingana Collection of Manuscripts</em>
          </Ext>
          , vol. 1 (Cambridge, 1933), nos. 129 and 494.
        </li>
        <li>
          Palackal, Joseph J. Aramaic Project no. 278 (with the Malayalam
          article by Wilson Muriyadan and the comment of the Knanaya Cultural
          Foundation) and no. 280 (recording of Cor-episcopa Fr. Stefan Rabban
          from Kirkuk), Christian Musicological Society of India, 2022.
        </li>
        <li>
          Perczel, István.{" "}
          <Ext href="https://hugoye.bethmardutho.org/pdf/vol17/HV17N2Perczel.pdf">
            &ldquo;Garshuni Malayalam: A Witness to an Early Stage of Indian
            Christian Literature&rdquo;
          </Ext>
          , <em>Hugoye: Journal of Syriac Studies</em> 17.2 (2014), pp.
          263–323, esp. pp. 266–273 and 305–319.
        </li>
        <li>
          Ploeg, J. P. M. van der.{" "}
          <Ext href="https://archive.org/details/syriacmanuscript0000vand">
            <em>The Syriac Manuscripts of St. Thomas Christians</em>
          </Ext>{" "}
          (Bangalore, 1983), pp. 87–88 and 202.
        </li>
        <li>
          Podipara, Placid J.{" "}
          <Ext href="https://archive.org/details/mariologyofeast0000plac">
            <em>Mariology of the East</em>
          </Ext>{" "}
          (Kottayam, 1980), pp. 38–42.
        </li>
        <li>
          Pritula, Anton, and Peter Zieme. &ldquo;A Syro-Turkic Poem on Divine
          Economy Ascribed to Khāmīs: Critical Edition&rdquo;,{" "}
          <em>Intellectual History of the Islamicate World</em> 7 (2019), pp.
          299–324 (the Turkic text, transcription, and translation are taken
          from this edition; Alessandro Mengozzi&rsquo;s observations are cited
          from p. 301, and the account of Doquz Khatun&rsquo;s chapel follows
          p. 303). For Pritula&rsquo;s edition of the wine song, see{" "}
          <em>
            Geschichte, Theologie und Kultur des syrischen Christentums
          </em>{" "}
          (Wiesbaden, 2014), pp. 315–328.
        </li>
        <li>
          Salomon, Désiré.{" "}
          <Ext href="https://books.google.com/books?id=RuhdZ9cIn7kC">
            <em>Manuel de prières</em> (<em>Kṯāḇā da-ṣlāwāṯā</em>)
          </Ext>{" "}
          (Urmia, 1876).
        </li>
        <li>
          Youkhana, Emmanuel. Festal prayer books, 7 vols. (2012):{" "}
          <Ext href="https://archive.org/details/vol10001anon">vol. 1</Ext>{" "}
          (Christmas), pp. 321–324, and vol. 6 (Transfiguration), pp. 172–175.
        </li>
      </ul>
    </>
  );
}
