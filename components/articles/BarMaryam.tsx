/**
 * The hymn Bar Maryam: the Syriac and Turkic sōgīṯā ascribed to Khamis bar
 * Qardahe, the two hymns printed by Bedjan, and the text sung in Malabar.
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

/** Which stanza of each text has which subject; "" where the text has none. */
const CONTENTS: ContentRow[] = [
  { content: "Birth at Bethlehem, the Magi", poem: "1", bedjan: "Yaldā 1", malabar: "yes" },
  { content: "Angels, shepherds, star, Herod, Innocents", poem: "", bedjan: "Yaldā 2–6", malabar: "yes" },
  { content: "Baptism in the Jordan", poem: "2", bedjan: "Denḥā 1", malabar: "yes" },
  { content: "Voice of the Father, the waters, humility", poem: "", bedjan: "Denḥā 2–5", malabar: "yes" },
  { content: "Fast of forty days", poem: "3", bedjan: "Denḥā 6", malabar: "yes" },
  { content: "Mount Tabor", poem: "", bedjan: "", malabar: "yes" },
  { content: "Entry into Jerusalem", poem: "4", bedjan: "Denḥā 7", malabar: "yes" },
  { content: "Pasch with the disciples", poem: "5", bedjan: "Denḥā 8", malabar: "yes" },
  { content: "Crucifixion", poem: "6", bedjan: "Denḥā 9", malabar: "yes" },
  { content: "Three days in the tomb, Adam raised", poem: "7", bedjan: "Denḥā 10", malabar: "yes" },
  { content: "Resurrection in glory", poem: "", bedjan: "", malabar: "yes" },
  { content: "Ascension", poem: "8", bedjan: "Denḥā 11", malabar: "yes" },
  { content: "Sending of the Spirit", poem: "9", bedjan: "Denḥā 12", malabar: "yes" },
  { content: "Finding of the Cross", poem: "10", bedjan: "", malabar: "yes" },
  { content: "The Church", poem: "11", bedjan: "", malabar: "in other words" },
  { content: "Closing praise", poem: "", bedjan: "", malabar: "yes" },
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
  { name: "Birmingham, Mingana 51", date: "16th century (?)", place: "ff. 30r–35v" },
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
  { name: "Birmingham, Mingana 129 (from the catalogue)", date: "1855, Ashitha", place: "within ff. 1–117" },
  { name: "Birmingham, Mingana 494 (from the catalogue)", date: "1609 and 1616", place: "f. 129a" },
  { name: "Baghdad, archives of the Metropolitan of the Church of the East (from Youkhana)", date: "1719", place: "not given" },
];

interface Reading {
  syriac: string;
  english: string;
}

/** Where the Syriac of Youkhana's books differs from the edition. */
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
    youkhana: { syriac: "", english: "a gap, as his manuscript could not be read here" },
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
        The hymn <em>Bar Maryam</em> goes back, as far as we know, to the time of
        the Mongol khans. In the old manuscripts of the Church of the East its
        stanzas stand twice, once in Syriac and once in Turkic, and the
        words <em>bar maryam</em>, &ldquo;Son of Mary&rdquo;, come back in both.
        The Syriac refrain is still sung today:
      </p>
      <Stanza
        lines={["ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܡܲܪܝܲܡ:", "ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"]}
        english={[
          "The Son of Mary, the Son of Mary,",
          "the Son of God, whom Mary brought forth.",
        ]}
      />
      <p>
        The hymn follows the life of Christ from the birth at Bethlehem to the
        sending of the Spirit. In Iraq it is sung on the feasts. In Kerala it was
        once heard on Denḥā, the feast of the Epiphany, and it is also sung at
        weddings.
      </p>
      <p>
        The text of Kerala is known from <em>Purātanappāṭṭukaḷ</em>, a collection
        of old songs that P. U. Lukas published in 1910. In 2022 Wilson Muriyadan
        of the Chaldean Syrian Church in Thrissur wrote an{" "}
        <Ext href="http://www.thecmsindia.org/aramaic-project/interviews-and-performances/ap-271-to-280/is-bar-maryam-son-of-mary-knanaya">
          article
        </Ext>{" "}
        for the website of the Christian Musicological Society of India, which
        shows that the hymn is found in the books of the Church of the East, as a
        sōgīṯā for Yaldā, the Nativity, and for Denḥā. A comment below it asked whether there is any
        text of the hymn from Kerala that is older than Lukas&rsquo;s book.
      </p>
      <p>
        In this article I follow the hymn from its oldest manuscripts to Kerala,
        and then come back to that question. The text sung in Kerala turns out to
        be by far the most complete of all those that are known. The{" "}
        <a href="#texts">full texts</a> are at the end.
      </p>

      <Heading>A poem from the time of the khans</Heading>
      <p>
        Around the year 1300 Arbela, in the north of today&rsquo;s Iraq, was
        ruled by the Mongol khans of Persia, and there were Christians at their
        court. Doquz Khatun, the wife of Hülegü Khan, had founded a chapel at
        the summer residence of the khans on Mount Ala-Tagh. The
        liturgy was still celebrated there long after her death, at least until
        1291, and the patriarch of the Church of the East took part in it.
        Khamis bar Qardahe, a priest and poet who lived at or near Arbela, may
        have been present at some of these services. He wrote hymns for the
        church and also songs on wine, one of which Anton Pritula has published
        as a poem for the residence of a khan.
      </p>
      <p>
        Under his name the manuscripts have a poem which they call a sōgīṯā of
        the Economy <InSyriac>ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</InSyriac>. A sōgīṯā is a
        kind of sung poem, and the Economy is the usual Syriac term for all that
        God did for our salvation in Christ. The poem goes through the year in
        eleven stanzas, one for each of the great feasts: Yaldā, Denḥā, the Fast,
        Hosanna Sunday, the Pasch, the Passion, the Resurrection, the Ascension,
        Pentecost, the Cross and the Church. Its refrain is the one that is still
        sung in Kerala.
      </p>
      <p>
        Every stanza comes twice, first in Syriac and then in a Turkic language
        written in Syriac letters, which most of the manuscripts call Mongol.
        Pritula and Peter Zieme, who published the{" "}
        <Ext href="https://doi.org/10.1163/2212943X-00702005">
          critical edition
        </Ext>{" "}
        of the poem in 2019, think that the choir sang each stanza on its feast,
        in the two languages in turn, and that the Turkic was made for
        worshippers who could not follow the Syriac. The words{" "}
        <em>bar maryam</em> were left untranslated, so that they are heard in
        both. This is the Turkic stanza for Yaldā, with the translation of the
        editors:
      </p>
      <Stanza lines={YALDA_TURKIC.syriac} english={YALDA_TURKIC.english} />
      <p>
        In the Syriac it is the Magi who come to worship the child. In the Turkic
        they have become khans, chiefs and seigniors, the people whom the
        listeners knew as the great men of their own time. In the next stanza
        John the Baptist is John Aga. Jerusalem is called the Holy City, as
        Muslims call it, and Jesus has the name that he has in the Quran, ʿĪsā.
        For the feast of the Cross the Syriac gives only the day on which the
        wood was found. The Turkic tells how Helena, the mother of Constantine,
        came and found it, and calls her <em>Häläna Xatun</em>, with the same
        title as Doquz Khatun.
      </p>
      <p>
        A text in another language that is written in Syriac letters is called
        Garshuni. Usually the language is Arabic, but there are also texts in
        Persian, Kurdish and Armenian, and this poem is the earliest one in
        Turkic that its editors know. The Syriac alphabet was nearly enough for
        it. The word <em>khan</em> is written with the soft Kāp{" "}
        <InSyriac>ܟ݂ܵܢ</InSyriac> and <em>aga</em> with the soft Gāmal{" "}
        <InSyriac>ܐܵܓ݂ܵܐ</InSyriac>. Only the sound <em>ch</em> has a special letter,
        which the edition prints as <Syr className="!text-2xl">ܜ</Syr>.
      </p>
      <p>
        Kerala has a Garshuni of its own, which is called Karshon or Suriyāni
        Malayāḷam. Malayalam has many sounds that Syriac does not have, and so
        eight letters of an old Malayalam script were taken into the Syriac
        alphabet, and a few more later. For <em>ch</em> many scribes used the
        letter Shīn with a line below it. István Perczel, who has studied these
        manuscripts, finds that the script was already known in the sixteenth
        century. The{" "}
        <Link href="/books/canons-of-the-synod-of-diamper-karshon">
          canons of the Synod of Diamper
        </Link>{" "}
        are among the texts that have come down in it.
      </p>
      <p>
        In the liturgy Garshuni was a help in both places for those who did not
        understand the Syriac, but it was used in different ways. The Turkic
        repeats the hymn itself, for the people in the church. In the service books of Malabar the
        prayers stayed in Syriac, and it was the directions for the priest that
        were written in Malayalam. Perczel explains that every priest could read
        the Syriac letters, but not all of them understood the language.
      </p>
      <p>
        It is not certain that Khamis wrote the poem. It is missing from the
        oldest surviving copy of his works, which was written in 1394, and the
        editors leave the question open. They place it close to his lifetime all
        the same, because the name Mongol for the language points to the period
        of Mongol rule. The Turkic, in their view, is more likely the work of
        someone else, of Turkic origin, who may have been in contact with him.
      </p>

      <Heading>How the poem was copied</Heading>
      <p>
        The rule of the khans came to an end in the fourteenth century, but the
        poem stayed in the books. The copies that we have were made between the
        sixteenth century, or perhaps the fifteenth, and the year 1882. Most of
        them have it in the Book of Khamis, the collection of his poems. In the
        Vatican manuscript Borg. sir. 33, on which the edition is based, the
        scribe wrote above it:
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
        Here it is the last of the sogyāṯā for the feasts. Directly below it
        stands the note{" "}
        <Syr className="!text-2xl">ܫܠܸܡ ܣܘܿܓ݂ܝ̈ܵܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</Syr>, &ldquo;ended
        are the sogyāṯā of the Economy&rdquo;, and then the songs on wine begin.
        A manuscript of the Daughters of the Sacred Heart in Mosul has the same
        order.
      </p>
      <p>
        In 1719 another priest called Khamis copied the poem into a book of 276
        pages, which is now in the archives of the Metropolitan of the Church of
        the East in Baghdad. Fr. Emmanuel Youkhana printed it from this book in
        2012, in all seven volumes of his prayer books for the feasts. By the
        time of this copy the Turkic seems no longer to have been well
        understood. Endings are written apart from their words, other words are
        run together, and some lines give no clear sense. I have <a href="#text-youkhana">compared it</a> with
        the edition below.
      </p>
      <p>
        I know of twelve copies, which are <a href="#manuscripts">listed</a>{" "}
        after this account. As far as can be seen, all of them have both
        languages. This is unexpected, because in the printed books and in Kerala
        the hymn is in Syriac alone.
      </p>

      <Heading>In print at Urmia and Paris</Heading>
      <p>
        The earliest print known to me is a{" "}
        <Ext href="https://books.google.com/books?id=RuhdZ9cIn7kC">
          manual of prayers
        </Ext>{" "}
        that Fr. Salomon of the Lazarist mission published in 1876 at Urmia, in
        the north-west of Persia. Ten years later Paul Bedjan, a Lazarist who
        came from Persia himself, published the hymn in Paris in his{" "}
        <Ext href="https://archive.org/details/bx4714.372.k731886">
          <em>Manuel de piété</em>
        </Ext>
        .
      </p>
      <p>
        In these books the Turkic is gone and no author is named. Instead of one
        poem for the whole year there are two hymns. The first,{" "}
        <Link href="/hymns/ethiled-lan-bar-maryam">
          <em>Eṯīled Lan Bar Maryam</em>
        </Link>
        , is for Yaldā and has six stanzas. It is marked <em>rēsh qālā</em>{" "}
        <InSyriac>ܪܹܫ ܩܵܠܵܐ</InSyriac>, which means that its melody is a{" "}
        <Link href="/articles/resh-qale">model for other texts</Link>. The
        second,{" "}
        <Link href="/hymns/amar-wa-byordnan-bar-maryam">
          <em>ʿMad Wā Byordnān Bar Maryam</em>
        </Link>
        , is for Denḥā and has twelve stanzas, and it is sung to the tune of the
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
          The beginning of the sōgīṯā of Yaldā in Bedjan&rsquo;s{" "}
          <em>Manuel de piété</em>, 1886, page 459. The refrain is in red. Scan
          from the{" "}
          <Ext href="https://archive.org/details/bx4714.372.k731886">
            Internet Archive
          </Ext>
          .
        </figcaption>
      </figure>

      <p>
        Nine of the eleven Syriac stanzas of the old poem are here, almost word
        for word. The other nine stanzas are new, and they tell the story of the
        two feasts at greater length. The Son of Mary brings down the angels to
        praise his birth and calls the shepherds to the manger. He shows his star
        to the Magi, troubles the king who wants to kill him, and is carried off
        to Egypt. At the Jordan the Father speaks from heaven, and Christ asks
        his own servant for baptism.
      </p>
      <p>
        I think that the shorter poem is the older of the two. Bedjan&rsquo;s
        hymn for Denḥā does not stop at the baptism. It goes on to the Fast, the
        Passion and Pentecost, which have no place on that day. This is best
        explained if a poem on the whole year was divided between the two feasts,
        and new stanzas were then added to each part. In the first stanza for
        Yaldā the Magi have already come to worship, and only afterwards do we
        hear of the angels, the shepherds and the star. A manuscript may still
        show that I am wrong.
      </p>
      <p>
        Bedjan&rsquo;s text ends with Pentecost and has nothing on the Cross or
        the Church. The same is true of the Syriac in one of the old manuscripts,
        Mingana 51 in Birmingham, which differs from the others in many places.
        The printed hymn may go back to a copy of this kind.
      </p>

      <Heading>The text sung in Malabar</Heading>
      <p>
        In Kerala the hymn has come down in Lukas&rsquo;s book, which contains
        the old songs of the Knanaya. It stands in the appendix of the later
        editions, with the Syriac written in Malayalam letters, which is the
        reverse of Garshuni.
      </p>
      <p>
        This text is by far the most complete of the three. The old poem has eleven stanzas and Bedjan&rsquo;s two hymns have
        eighteen. The Malabar text has twenty-three and a short ending, and every
        event of the other two is in it. It joins the two hymns of Bedjan into
        one, and goes on to the Cross, the Church and a closing praise.
      </p>
      <p>
        All eighteen stanzas of Bedjan are there, in the same order, and Fr.
        Joseph Palackal has suggested that Lukas relied on him. But where Bedjan stops, after
        Pentecost, the Malabar text goes on to the finding of the Cross:
      </p>
      <Stanza lines={MALABAR[20].syriac} english={MALABAR[20].english} />
      <p>
        The stanza has been put back into Syriac letters here. It is not in
        Bedjan, but it is in the old poem, where the Syriac stanza for the feast
        of the Cross reads:
      </p>
      <Stanza lines={POEM[9].syriac} english={POEM[9].english} />
      <p>
        Apart from a letter or two it is the same stanza, with the same date.
        Īlōl is September, and the thirteenth is the day on which the Church of
        the East keeps the feast. Whoever sang or wrote this in Malabar did not
        have it from Bedjan&rsquo;s book. A part of the old poem must have come
        there by some other way.
      </p>
      <p>
        After the Cross both texts have a stanza on the Church, but in different
        words. In the old poem Christ chooses the Church from among all the
        peoples and gives her his body and his blood. In Malabar he takes her as
        his bride through Simon Kēpā, the son of Jonah. Three more stanzas are
        found only in Malabar. One is on Mount Tabor, where Christ shows his
        glory to Moses and Elijah, one is on the Resurrection, and the last is
        the closing praise. I do not know where they come from.
      </p>
      <p>
        Fr. Jacob Vellian, in a note to the tenth edition of the book, had already
        noticed that the last seven lines of the text are not in Bedjan. I have seen these stanzas in the same edition, and Fr. Placid Podipara translated them from the third, of
        1954. I have not been able to consult the first edition, and it has to be
        checked whether they were already there in 1910.
      </p>
      <p>
        One line was changed on the way. In the short form recorded on the CD{" "}
        <Link href="/articles/qambel-maran-cd">
          <em>Qambel Maran</em>
        </Link>
        , as it is given in the{" "}
        <Ext href="https://thecmsindia.org/encyclopedia-of-syriac-chants/b/bar-maryam-son-of-mary">
          Encyclopedia of Syriac Chants
        </Ext>
        , the Son of Mary &ldquo;brought forth branches&rdquo;{" "}
        <InSyriac>ܐܵܘܥܝܼ ܣܵܘܟܹܐ</InSyriac>, according to the prophecy. The prints of
        1876 and 1886 have &ldquo;he showed his star&rdquo;{" "}
        <InSyriac>ܚܵܘܝܼ ܟܵܘܟ݁ܒ݂ܹܗ</InSyriac>, and the next line is about the Magi of
        Persia. Lukas and the short form on the{" "}
        <Ext href="https://www.knanayology.org/2022/01/01/barumariam-song-in-syriac-malayalam/">
          Knanayology website
        </Ext>{" "}
        also have the star, in Malayalam letters. Written in this way the two
        phrases look and sound much alike, and it was probably when they were
        turned back into Syriac that the star became branches.
      </p>

      <Heading>When the hymn is sung</Heading>
      <p>
        In the manuscripts and the early prints <em>Bar Maryam</em> is a hymn for
        the feasts of the year, and in Iraq it has remained one. In some churches
        near Mosul, Vellian writes, it is sung at communion and in processions.
        On a{" "}
        <Ext href="http://www.thecmsindia.org/interviews-and-performances-part-3/ap3-01-to-10/bar-maryam-chaldean-version-from-iraq-fr-stefan-rabban-cor-episcopa">
          recording from Kirkuk
        </Ext>{" "}
        Fr. Stefan Rabban sings three of its verses, and the refrain comes back
        after each of them, as it does in Kerala.
      </p>
      <p>
        In Kerala too it was sung at a feast. Fr. Joseph Kurmankan writes in 1944
        that in former times it was heard at Kuravilangad and elsewhere on the
        day of Denḥā, in the procession around the cross before the noon Qurbānā.
        Denḥā is the feast of the Lord&rsquo;s baptism. Vellian recalls that in
        Kerala, as in Mesopotamia, people used to bathe in the river on the night
        before it in memory of this baptism, and that the feast has its Malayalam
        name <em>rākkuḷi</em>, &ldquo;night bathing&rdquo;, from this custom. The
        second of the hymns in Bedjan, which opens with Christ in the Jordan, was
        made for this day. Lukas himself, according to Podipara, noted that the
        hymn was part of the Chaldean office of Christmas and Epiphany.
      </p>
      <p>
        The Knanaya sing the hymn at weddings, after the Qurbānā. Vellian
        explains it as a blessing on the couple, because it tells the story of
        the Lord who raised marriage to a sacrament. I have found no record of
        how this custom began. Whether the hymn belongs to the Knanaya alone has
        been argued over for a long time. Kurmankan, whose book was directed
        against their claims, wrote that it had nothing to do with weddings, and
        what he says of Kuravilangad has to be read with this in mind. Palackal
        took up the question again in the video of 2022 with which Wilson
        Muriyadan&rsquo;s article was published.
      </p>

      <Heading>The Book of Khamis in Malabar</Heading>
      <p>
        If there was ever a manuscript of the hymn in Kerala, the place to look
        for it is the Book of Khamis. The book was known there. In 1599 the Synod
        of Diamper drew up a list of the Syriac books that the St. Thomas
        Christians were no longer to keep or to read. In the English of Michael
        Geddes, who published the decrees in 1694, one of the entries is this:
      </p>
      <blockquote className="not-prose border-l-4 border-primary/30 pl-4 my-6 text-slate-600 text-sm leading-relaxed text-left">
        Also the Book intituled <em>Camiz</em>; wherein it is said, That the
        Divine Word, and the Son of the Virgin are not the same; and that our
        Lady brought forth with Pain.
      </blockquote>
      <p>
        The synod does not mention our hymn, whose refrain says that the Son of
        Mary is the Son of God. But all Syriac books had to be handed over within
        two months, to be corrected or destroyed, and the offices of Advent and
        the Nativity were to be torn out of the breviaries and burnt. This may be
        one reason why no old copy of a hymn for Yaldā has been found in Kerala.
      </p>
      <p>
        Two manuscripts with poems of Khamis that are now
        in the Vatican, Vat. sir. 186 and 188, may also have been in Malabar.
        Giorgio Levi della Vida was almost certain that they had belonged to Mar
        Joseph, the Chaldean metropolitan, who would have brought them to Italy
        in the sixteenth century. J. P. M. van der Ploeg, who reports this, did
        not consider it proved.
      </p>
      <p>
        The poems of Khamis did not disappear from Kerala after the synod. In the
        library of the Malankara Catholic Archbishop in Trivandrum van der Ploeg
        saw a manuscript (MS 1, no. 278 of the library) that was put together
        from several texts. One of them was finished in 1734 in a church of St.
        Thomas in Malabar. On ff. 4v to 19v it has sogyāṯā for the feasts, from
        Palm Sunday to the Dedication of the Church. Then come three pages for
        &ldquo;some other days&rdquo;, and at the end of these, on f. 19v, the
        same note that stands below our poem in the Vatican manuscript: ended are
        the sogyāṯā of the Economy. After it the poems of Khamis begin.
      </p>
      <p>
        Van der Ploeg does not say what is on the three pages. They may have
        nothing to do with our hymn. Vat. sir. 188 has the feasts in much the
        same order, and the same note on f. 81v, but to judge by the first lines
        in Assemani&rsquo;s catalogue the note follows there at once on the songs
        for the Dedication, and our poem is missing. The Trivandrum manuscript
        has something more at this very point. Van der Ploeg also says that
        insects have left large holes in the text.
      </p>
      <p>
        I asked the Archbishop&rsquo;s house in Trivandrum whether I could
        consult the manuscript. I was told that it is probably not there, and
        that the manuscripts of the house had been moved to the St. Ephrem
        Ecumenical Research Institute (SEERI) in Kottayam. This agrees with what
        the{" "}
        <Ext href="https://hmml.org/collections/repositories/india/syro-malankara-catholic-church--major-archdiocese-of-trivandrum/">
          Hill Museum &amp; Manuscript Library
        </Ext>{" "}
        writes, that the collection had belonged to the family of Mar Ivanios and
        was split into two parts, one of which is in SEERI. But the manuscript is
        not in the catalogue of SEERI. Nor is it among the Trivandrum manuscripts
        on vHMML, the website of that library. These
        were photographed in 2009 and 2010, and their numbers begin with 2, so
        MS 1 may already have been missing at that time. Its present whereabouts
        are unknown.
      </p>

      <Heading>What is still missing</Heading>
      <p>
        The question that was asked in 2022 can therefore not be answered yet.
        The hymn is centuries older than Lukas&rsquo;s book, and it was made for
        the feasts. But no text of it from Kerala is known that is older
        than his, and so we cannot say how long the fullest form of the hymn has
        been sung there, or where its additional stanzas were made.
      </p>
      <p>
        The hymn is not in the collection of Khamis&rsquo;s poems at Thrissur
        (THRI 25), nor in the Book of Khamis at Mannanam (MANN 108), which in any
        case was written at Alqosh in 1701. More than twenty collections from
        other libraries were looked through on vHMML, several of them only in
        part. Wilson Muriyadan&rsquo;s article also mentions a manuscript of the
        sixteenth century that has the hymn. It gives no shelf mark, and the
        manuscript may be one of those listed below.
      </p>
      <p>
        A copy without the Turkic would show how old the form printed by Bedjan
        is, and one from Malabar might explain the stanzas that are sung only
        there. If you know of such a manuscript, of a book with the hymn that was
        printed before 1876, or of the place where the Trivandrum manuscript is
        now, please write to me in the comments below.
      </p>

      <Heading id="manuscripts">The known manuscripts</Heading>
      <p>
        The edition uses seven manuscripts, which are listed here with the dates
        and folios given by the editors. For the first of them Alessandro
        Mengozzi has suggested the fifteenth century. Below them are five copies
        that are not in the edition.
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Manuscript</th>
              <th scope="col" className={TH}>Date</th>
              <th scope="col" className={TH}>Place in the book</th>
            </tr>
          </thead>
          <ManuscriptRows title="In the edition of Pritula and Zieme" rows={EDITION} />
          <ManuscriptRows title="Further copies" rows={FURTHER} />
        </table>
      </div>
      <p>
        The two manuscripts of Mosul can be read on vHMML after signing in. In
        CAM 74 the hymn is easily missed, because the description of the
        manuscript does not mention it. For the two in Birmingham I have only
        Mingana&rsquo;s catalogue, which records in each a sōgīṯā in Syriac and
        Turkish, by Khamis in the first and probably by him in the second. It is
        likely, but not certain, that they are the same poem. The book in Baghdad
        is known to me only through Youkhana&rsquo;s print.
      </p>

      <Heading id="stanzas">The stanzas of the three texts</Heading>
      <p>
        The table shows which stanzas the three texts have. For Malabar I have
        used the tenth edition of <em>Purātanappāṭṭukaḷ</em> (2002) and
        Podipara&rsquo;s translation from the third.
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Content</th>
              <th scope="col" className={TH}>Syriac and Turkic</th>
              <th scope="col" className={TH}>Bedjan</th>
              <th scope="col" className={TH}>Malabar</th>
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
              <td className={TD}>Number of stanzas</td>
              <td className={TD}>11</td>
              <td className={TD}>18</td>
              <td className={TD}>23 and an ending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Heading id="texts">The full texts</Heading>
      <p>
        The refrain is given once at the head of each text. It is repeated after
        every stanza. Syriac words in the article are written as they are read,
        with a line above the long vowels and a line below the soft <em>t</em>.
      </p>
      <p>
        Below the Syriac stands a transliteration in Malayalam letters, which
        follows the pronunciation of the Malabar tradition. It was made for this
        article by the same rules for all the texts. The line under{" "}
        <Mal>
          <MalReading text={"ക\u0331"} />
        </Mal>{" "}
        marks the soft <em>Kāp</em>.
      </p>
      <p>
        The English translation was made from the Syriac, with Fr. Podipara&rsquo;s
        version of the Malabar text as its model. It has one line for each part
        of the stanza and is not meant for singing. The translation of the Turkic
        stanzas is that of Pritula and Zieme.
      </p>
      <ul className="list-disc pl-5 space-y-1 text-left marker:text-slate-400">
        <li>
          <a href="#text-poem">The poem in Syriac and Turkic</a>
        </li>
        <li>
          <a href="#text-youkhana">The same poem in Youkhana&rsquo;s books</a>
        </li>
        <li>
          <a href="#text-yalda">The hymn of Yaldā in Bedjan</a>
        </li>
        <li>
          <a href="#text-denha">The hymn of Denḥā in Bedjan</a>
        </li>
        <li>
          <a href="#text-malabar">The text of Malabar</a>
        </li>
        <li>
          <a href="#text-short">The short form of the CD Qambel Maran</a>
        </li>
      </ul>

      <Subheading id="text-poem">The poem in Syriac and Turkic</Subheading>
      <p>
        The text follows the edition of Pritula and Zieme, pages 306 to 313. In
        the edition the vowel signs are not complete. In the Syriac they have
        been filled in here from the prints of Youkhana and Bedjan. In the Turkic
        they are left as they are, except in the Syriac words that occur there.
        Below the Turkic stand the transcription and the English translation of
        the editors, quoted from pages 316 to 321. In the transcription{" "}
        <em>x</em> is kh, <em>č</em> is ch, <em>ǧ</em> is j and <em>š</em> is sh.
      </p>
      <p>
        The Turkic often goes its own way, but its fourth line is the same in all
        eleven stanzas.
      </p>
      <HymnText stanzas={POEM}>
        <Refrain
          syriac={["ܒܲܪ ܡܲܪܝܲܡ. ܒܲܪ ܡܲܪܝܲܡ. ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ."]}
          turkic={TURKIC_REFRAIN}
        />
      </HymnText>

      <Subheading id="text-youkhana">
        The same poem in Youkhana&rsquo;s books
      </Subheading>
      <p>
        Youkhana prints the poem with the vowel signs. The text is the same in
        volume 1, pages 321 to 324, and in volume 6, pages 172 to 175. In the
        heading the language of the second stanzas is called Turkish and not
        Mongol, and the sōgīṯā is said to be suited to the feasts of the
        Economy and to the commemoration of Mart Maryam.
      </p>
      <p>
        The Syriac is almost the same as in the edition. These are the
        differences:
      </p>
      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-xs sm:text-sm text-slate-700 text-left">
          <thead>
            <tr>
              <th scope="col" className={TH}>Stanza</th>
              <th scope="col" className={TH}>Edition</th>
              <th scope="col" className={TH}>Youkhana</th>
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
        In the stanza for Hosanna Sunday Youkhana agrees with Bedjan, and in the
        stanza for the Ascension Bedjan agrees with the edition.
      </p>
      <p>
        The Turkic differs much more. Like Mingana 51, it has{" "}
        <em>xānmēs</em>, &ldquo;our Lord&rdquo;, with an <em>s</em> at the end,
        in the refrain the word for pearl without a <em>d</em>, and in the stanza
        for the Passion the verb &ldquo;took&rdquo;. In most other places it goes
        with the other manuscripts against Mingana 51. In the stanza for Denḥā,
        for example, it has the word for the Christians, where Mingana 51 has
        &ldquo;for us&rdquo;. In seven of the eleven stanzas there are also
        readings that the edition does not record from any of its manuscripts.
        Youkhana&rsquo;s manuscript thus seems to be a further witness to the
        poem, and not a copy of one of the seven.
      </p>
      <p>
        The copyist, or an earlier one, seems not to have understood the
        language well. The plural ending <em>lar</em> is often written apart from
        its noun, other words are run together, and some lines give no clear
        sense. For this reason the stanzas are not translated here.
      </p>
      <p>
        One line may help with a difficulty in the edition. In the stanza for the
        Cross, Helena gives out <em>tümänlär mal</em>, which the editors
        understand as tens of thousands of relics, although <em>mal</em> usually
        means goods or cattle. They also find the next word, <em>ögindä</em>,
        hard to explain. Youkhana has{" "}
        <em>mīn tumān larmāl undā</em>. This could be read as &ldquo;a thousand
        tumans&rdquo;, &ldquo;goods&rdquo; and &ldquo;there&rdquo;. The tuman is
        ten thousand, and it is also a sum of money. The line would then be about
        the wealth that Helena gave away, and Eusebius writes in his life of
        Constantine (III, 44) that on her journey she gave money and clothes to
        the poor. This is only a suggestion, which someone who knows the older
        Turkic texts would have to judge.
      </p>
      <p>
        Below each stanza the first three lines are written in Latin letters,
        with the transcription of the edition beside them. The words{" "}
        <em>bar maryam</em> are left out there. Youkhana&rsquo;s text is
        transliterated letter by letter as it is printed, with the signs of the
        edition. In addition <em>ğ</em> stands for the soft Gāmal.
      </p>
      <YoukhanaText />

      <Subheading id="text-yalda">The hymn of Yaldā in Bedjan</Subheading>
      <p>
        <em>Manuel de piété</em>, 1886, pages 459 and 460.
      </p>
      <HymnText stanzas={YALDA}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-denha">The hymn of Denḥā in Bedjan</Subheading>
      <p>
        <em>Manuel de piété</em>, 1886, pages 461 to 463. According to the
        heading it is sung to the tune of the hymn of Yaldā.
      </p>
      <HymnText stanzas={DENHA}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-malabar">The text of Malabar</Subheading>
      <p>
        The text is that of the tenth edition of <em>Purātanappāṭṭukaḷ</em>,
        pages 235 and 236. The print has the Syriac in Malayalam letters only,
        and it often divides the words wrongly. Here the hymn has been put back
        into Syriac letters, and the transliteration has been made anew from
        these.
      </p>
      <p>
        Where the text agrees with Bedjan, the Syriac is taken from him. There
        are two small differences. In
        stanza 7 the Malabar text has <em>nḥeṯ</em>, &ldquo;came down&rdquo;,
        in the masculine, as in the manuscript Mingana 51, and in stanza 16 it
        says that Christ &ldquo;suffered&rdquo; on the Cross, where Bedjan has
        &ldquo;went up&rdquo;. The five additional stanzas and the ending had to
        be restored from the Malayalam letters alone. Podipara&rsquo;s
        translation and, for the Cross, the older poem were of help, but single
        words remain uncertain.
      </p>
      <HymnText stanzas={MALABAR}>
        <Refrain syriac={REFRAIN} />
      </HymnText>

      <Subheading id="text-short">
        The short form of the CD Qambel Maran
      </Subheading>
      <p>
        This is the form recorded on the CD <em>Qambel Maran</em>, after the
        Encyclopedia of Syriac Chants. It has the refrain, the first lines of
        stanzas 4, 9, 20, 15 and 23 of the Malabar text, and the ending. The
        form on the Knanayology website leaves out stanza 23 and has stanza 15
        before stanza 20. In the second couplet the line on the branches is kept
        as it is sung, although the older texts have the star in this place.
      </p>
      <HymnText stanzas={SHORT_FORM} />

      <Heading>Acknowledgements</Heading>
      <p>
        The text of the poem, the transcription and translation of its Turkic
        stanzas and much of what is said here about its time and its manuscripts
        are owed to the edition of Anton Pritula and Peter Zieme, and I thank them
        for their work. I am also
        indebted to the prayer books of Emmanuel Youkhana, to the collection of
        P. U. Lukas, to the research of Wilson Muriyadan, and to Fr. Placid
        Podipara, whose translation of the Malabar
        text was the model for the one given here. Any mistakes in the
        translation from the Syriac, in the vowel signs that have been added and in the
        transliteration are mine.
      </p>

      <Heading>Sources</Heading>
      <ul className="list-disc pl-5 space-y-2 text-left marker:text-slate-400">
        <li>
          Anton Pritula and Peter Zieme, &ldquo;A Syro-Turkic Poem on Divine
          Economy Ascribed to Khāmīs: Critical Edition&rdquo;,{" "}
          <em>Intellectual History of the Islamicate World</em> 7 (2019),
          299–324. The Turkic text, its transcription and its translation are
          taken from this edition. The observations of Alessandro Mengozzi are
          cited from page 301, and the account of the chapel of Doquz Khatun
          follows page 303. Pritula&rsquo;s edition of the poem on wine is in
          German, in <em>Geschichte, Theologie und Kultur des syrischen
          Christentums</em> (Wiesbaden, 2014), 315–328.
        </li>
        <li>
          István Perczel,{" "}
          <Ext href="https://hugoye.bethmardutho.org/pdf/vol17/HV17N2Perczel.pdf">
            &ldquo;Garshuni Malayalam: A Witness to an Early Stage of Indian
            Christian Literature&rdquo;
          </Ext>
          , <em>Hugoye</em> 17.2 (2014), 263–323, especially pages 266–273 and
          305–319.
        </li>
        <li>
          Alphonse Mingana,{" "}
          <Ext href="https://archive.org/details/MinganaCatalogueOfTheMinganaCollection.I">
            <em>Catalogue of the Mingana Collection of Manuscripts</em>
          </Ext>
          , vol. 1 (1933), nos. 129 and 494.
        </li>
        <li>
          S. E. and J. S. Assemani,{" "}
          <Ext href="https://archive.org/details/AssemaniBAVI3">
            catalogue of the Vatican manuscripts
          </Ext>
          , vol. 3 (1759), pages 406–408, on Vat. sir. 188.
        </li>
        <li>
          J. P. M. van der Ploeg,{" "}
          <Ext href="https://archive.org/details/syriacmanuscript0000vand">
            <em>The Syriac Manuscripts of St. Thomas Christians</em>
          </Ext>{" "}
          (Bangalore, 1983), pages 87–88 and 202.
        </li>
        <li>
          Emmanuel Youkhana, prayer books for the feasts, seven volumes (2012):{" "}
          <Ext href="https://archive.org/details/vol10001anon">volume 1</Ext>,
          for Christmas, pages 321–324, and volume 6, for the Transfiguration,
          pages 172–175.
        </li>
        <li>
          Michael Geddes,{" "}
          <Ext href="https://archive.org/details/historyofchurcho00gedd">
            <em>The History of the Church of Malabar</em>
          </Ext>{" "}
          (London, 1694), pages 154–172: Synod of Diamper, Action III, Decrees 14
          to 16.
        </li>
        <li>
          P. U. Lukas, <em>Purātanappāṭṭukaḷ</em>, tenth edition (Kottayam,
          2002), pages 234–237, with a note by J. Vellian.
        </li>
        <li>
          Joseph Kurmankan,{" "}
          <Ext href="https://archive.org/details/ThekkumbhagarumVadakkumbhagarum">
            <em>Thekkumbhagarum Vadakkumbhagarum</em>
          </Ext>{" "}
          (1944), page 447.
        </li>
        <li>
          Placid J. Podipara,{" "}
          <Ext href="https://archive.org/details/mariologyofeast0000plac">
            <em>Mariology of the East</em>
          </Ext>{" "}
          (1980), pages 38–42.
        </li>
        <li>
          Joseph J. Palackal, Aramaic Project no. 278, with the article by Wilson
          Muriyadan (in Malayalam) and the comment of the Knanaya Cultural
          Foundation, and no. 280, on the recording of Fr. Stefan Rabban from
          Kirkuk (both 2022).
        </li>
      </ul>
    </>
  );
}
