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
  REFRAIN_LETTERS,
  TURKIC_REFRAIN,
  WEDDING,
  YALDA,
} from "@/components/articles/barMaryamTexts";
import { InSyriac, Syr } from "@/components/articles/SyriacMalayalam";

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

const REFRAIN = ["ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** A stanza in Syriac with its translation below. */
function Stanza({ lines, children }: { lines: string[]; children: ReactNode }) {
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
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{children}</p>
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
];

interface Reading {
  syriac: string;
  english: string;
}

/** Where the Syriac of Youkhana's books differs from the edition. */
const SYRIAC_DIFFERENCES: { stanza: string; edition: Reading; youkhana: Reading }[] = [
  {
    stanza: "2. Denḥā",
    edition: { syriac: "ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ", english: "of Christ the King, whom Mary bore" },
    youkhana: { syriac: "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ", english: "Christ the King, Mary bore" },
  },
  {
    stanza: "3. The Fast",
    edition: { syriac: "ܨܵܡ ܗ݇ܘܵܐ", english: "he fasted" },
    youkhana: { syriac: "ܘܨܵܡ ܗ݇ܘܵܐ", english: "and he fasted" },
  },
  {
    stanza: "4. Hosanna Sunday",
    edition: { syriac: "ܒܐܘܿܫܲܥܢܲܝ̈ܗܝ ܠܡܲܠܟܵܐ", english: "with his Hosannas, (to) the King" },
    youkhana: { syriac: "ܒܐܘܿܫܲܥܢܲܝ̈ܗܘܿܢ ܡܲܠܟܵܐ", english: "with their Hosannas, the King" },
  },
  {
    stanza: "8. The Ascension",
    edition: { syriac: "ܘܝܼܬܸܒ݂ ܬܲܡܵܢ ܡ̣ܢ ܝܲܡܝܼܢܵܐ", english: "and sat there on the right" },
    youkhana: { syriac: "ܘܝܼܬܸܒ݂ ܡ̣ܢ ܝܲܡܝܼܢܵܐ ܕܐܲܒ݂ܘܼܗܝ", english: "and sat on the right of his Father" },
  },
  {
    stanza: "10. The Cross",
    edition: { syriac: "ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ", english: "of Christ the King" },
    youkhana: { syriac: "ܡܲܠܟܵܐ ܡܫܝܼܚܵܐ", english: "Christ the King" },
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
        <em>Bar Maryam</em>, &ldquo;Son of Mary&rdquo;, is a Syriac hymn that
        follows the life of Christ from his birth to the sending of the Spirit,
        and calls him by this name in every stanza. In Kerala it is known above
        all from the weddings of the Knanaya community, where priests and people
        sing it at the end of the ceremony.
      </p>
      <p>
        According to the{" "}
        <Ext href="https://en.wikipedia.org/wiki/Bar_Mariam">
          Wikipedia article
        </Ext>{" "}
        on the hymn, it was written down for the first time in 1910, when P. U.
        Lukas included it in <em>Purātanappāṭṭukaḷ</em>, his collection of
        ancient songs. It is in fact much older. It was printed in Syriac at
        Urmia in 1876, and again by Paul Bedjan in 1886, and about half of its
        stanzas are already found in a poem that was copied in the Middle East
        from about the sixteenth century onwards, with a Turkic translation beside
        the Syriac.
      </p>
      <p>
        Three texts have therefore to be kept apart: the poem in Syriac and
        Turkic, the two hymns printed by Bedjan, and the text sung in Malabar. I
        describe them here in this order and compare their stanzas. After this I
        turn to the question whether the hymn was copied in Malabar before it was
        printed. The <a href="#texts">full texts</a> are given at the end, in
        Syriac and, for the poem, also in Turkic, with translations into
        Malayalam and English.
      </p>

      <Heading>The poem in Syriac and Turkic</Heading>
      <p>
        In the manuscripts this poem is called a sōgīṯā of the Economy{" "}
        <InSyriac>ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</InSyriac>. A sōgīṯā is a kind of sung
        poem, and the Economy is the usual Syriac term for all that God did for
        our salvation in Christ. The poem has eleven stanzas, one for each of
        the great feasts in the order of the year: Yaldā, Denḥā, the Fast,
        Hosanna Sunday, the Pasch, the Passion, the Resurrection, the Ascension,
        Pentecost, the Cross and the Church. Each stanza is given first in
        Syriac and then in Turkic, and the Syriac ones are followed by the
        refrain that gave the hymn its name. Syriac words are written here as
        they are read, with a line above the long vowels and a line below the
        soft <em>t</em>.
      </p>
      <Stanza lines={["ܒܲܪ ܡܲܪܝܲܡ: ܒܲܪ ܡܲܪܝܲܡ:", "ܒܲܪ ܐܲܠܵܗܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀"]}>
        Son of Mary, Son of Mary, Son of God whom Mary bore.
      </Stanza>
      <p>
        Anton Pritula and Peter Zieme published a{" "}
        <Ext href="https://doi.org/10.1163/2212943X-00702005">
          critical edition
        </Ext>{" "}
        of it in 2019. The manuscripts ascribe it to Khamis bar Qardahe, a priest
        and poet who lived at or near Arbela in the late thirteenth and the
        early fourteenth century. The editors leave the question of the author
        open, since the poem is missing from the oldest surviving copy of his
        works, which was written in 1394. They nevertheless place it close to
        his lifetime, because most manuscripts call the language of the Turkic
        stanzas &ldquo;Mongol&rdquo;, a name that points to the period of Mongol
        rule. They regard the Syriac as the original and the Turkic as a
        translation, made so that the worshippers could follow the text. In it
        Jesus is called ʿĪsā, as among Muslims.
      </p>
      <p>
        The full title stands in the heading of the Vatican manuscript Borg. sir.
        33, on which the edition is based:
      </p>
      <Stanza
        lines={[
          "ܒܫܸܡ ܡܵܪܲܢ ܟܵܬ݂ܒܝܼܢܲܢ ܣܘܿܓ݂ܝܼܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ܀",
          "ܕܲܥܒ݂ܝܼܕ݂ܵܐ ܠܡܲܠܦܵܢܵܐ ܟܵܡܝܼܣ ܡܢܵܚܵܐ܀",
          "ܬܲܪܥܵܐ ܒܣܘܼܪܝܵܝܵܐ ܘܬܲܪܥܵܐ ܒܡܘܼܓ݂ܠܵܝܵܐ.",
        ]}
      >
        In the name of our Lord we write the sōgīṯā of the Economy, made by the
        late teacher Khamis, a stanza in Syriac and a stanza in Mongol.
      </Stanza>

      <Heading>The manuscripts</Heading>
      <p>
        The edition uses seven manuscripts, which are listed here with the dates
        and folios given by the editors. For the first of them Alessandro
        Mengozzi has suggested the fifteenth century. Below them are four copies that are
        not in the edition.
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
        The two manuscripts of Mosul can be read on vHMML, the website of the
        Hill Museum &amp; Manuscript Library, after signing in. In CAM 74 the
        hymn is easily missed, because the description of the manuscript does
        not mention it. For the two in Birmingham I have only Mingana&rsquo;s
        catalogue, which records in each a sōgīṯā in Syriac and Turkish, by
        Khamis in the first and probably by him in the second. It is likely, but
        not certain, that they are the same poem.
      </p>
      <p>
        One more manuscript is known through a printed book. Fr. Emmanuel
        Youkhana has the poem in all seven volumes of his prayer books for the
        feasts, published in 2012, and names as his source a book of sogyāṯā
        of the Economy that is kept in the archives of the Metropolitan of the
        Church of the East in Baghdad. It has 276 pages and was copied in 1719
        by a priest who was himself called Khamis. His text is{" "}
        <a href="#text-youkhana">compared with the edition</a> below.
      </p>
      <p>
        As far as they are known, all these copies have both languages. No
        manuscript with the Syriac stanzas alone has come to light so far.
      </p>
      <p>
        It is also worth noting where the poem stands. Most manuscripts, as
        Mengozzi observed, have it among the sogyāṯā in the Book of Khamis. In
        Borg. sir. 33 it is the last of these. It comes after the songs for the
        Consecration of the Church, and directly below it the scribe wrote{" "}
        <Syr className="!text-2xl">ܫܠܸܡ ܣܘܿܓ݂ܝ̈ܵܬ݂ܵܐ ܕܲܡܕܲܒܪܵܢܘܼܬ݂ܵܐ</Syr>, &ldquo;ended
        are the sogyāṯā of the Economy&rdquo;, and then went on to the songs
        on wine. The manuscript of the sisters in Mosul has the same order:
        songs for the Sundays and feasts, our poem, and a song on wine.
      </p>

      <Heading>The two hymns in Bedjan</Heading>
      <p>
        The earliest print known to me is in the{" "}
        <Ext href="https://books.google.com/books?id=RuhdZ9cIn7kC">
          manual of prayers
        </Ext>{" "}
        that Fr. Salomon of the Lazarist mission published at Urmia in 1876,
        where the hymn begins on page 254. Ten years later Paul Bedjan, a
        Lazarist from Persia, printed it in his{" "}
        <Ext href="https://archive.org/details/bx4714.372.k731886">
          <em>Manuel de piété</em>
        </Ext>
        , from page 459, and it is also in the second edition of 1893. There is
        no Turkic here, and Bedjan does not name an author.
      </p>
      <p>
        What he prints is a pair of hymns. The first is the sōgīṯā of Yaldā,{" "}
        <Link href="/hymns/ethiled-lan-bar-maryam">
          <em>Eṯīled Lan Bar Maryam</em>
        </Link>
        , with six stanzas. It is marked <em>rēsh qālā</em>{" "}
        <InSyriac>ܪܹܫ ܩܵܠܵܐ</InSyriac>, which means that its melody is a{" "}
        <Link href="/articles/resh-qale">model for other texts</Link>. The
        second is the sōgīṯā of Denḥā,{" "}
        <Link href="/hymns/amar-wa-byordnan-bar-maryam">
          <em>ʿMad Wā Byordnān Bar Maryam</em>
        </Link>
        , with twelve stanzas, and it is to be sung to the tune of the first.
        The two belong to a series of sogyāṯā that runs through the year from
        Yaldā to the Consecration of the Church, on pages 459 to 480, so that
        here too the hymn is found in a collection of this kind.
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

      <Heading>The three texts compared</Heading>
      <p>
        The table shows which stanzas the three texts have. For Malabar I have
        used the text in the tenth edition of <em>Purātanappāṭṭukaḷ</em> (2002),
        which gives the Syriac in Malayalam letters, and the English translation
        that Fr. Placid Podipara made from the third edition of 1954.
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
          </tbody>
        </table>
      </div>
      <p>
        The nine Syriac stanzas that the poem has from Yaldā to Pentecost are all
        in Bedjan, and almost word for word. The differences are no greater than
        those usually found between two copies of one text. This is the first
        stanza, which is the same in both:
      </p>
      <Stanza
        lines={[
          "ܐܸܬ݂ܝܼܠܸܕ ܠܲܢ ܒܲܪ ܡܲܪܝܲܡ: ܒܓ݂ܵܘ ܒܹܝܬ݂ܠܚܸܡ ܒܲܪ ܡܲܪܝܲܡ.",
          "ܘܐܸܬܵܘ ܡܓ݂ܘܼܫܹ̈ܐ ܠܐܝܼܩܵܪ ܣܸܓ݂ܕܬܹܗ: ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ܀",
        ]}
      >
        Born to us is the Son of Mary, in Bethlehem, the Son of Mary; and the
        Magi came to honour and worship Christ the King, whom Mary bore.
      </Stanza>
      <p>
        What Bedjan has beyond these nine stanzas belongs to the two feasts to
        which his hymns are assigned: five stanzas on the Nativity and four on
        the Baptism.
      </p>
      <p>
        I would conclude from this that the shorter text is the older one. A hymn
        for Denḥā has no need to go on to the Fast, the Passion and Pentecost.
        That Bedjan&rsquo;s does so is best explained if a poem on the whole year
        was divided in two, and new stanzas were added for the two feasts. The
        Yaldā hymn points in the same direction. In its first stanza the Magi
        have already come to worship, while the angels, the shepherds and the
        star appear only in the stanzas that follow. This is an argument from the
        text alone, and a manuscript may still show that it is wrong.
      </p>
      <p>
        The end of the text is also of interest. Bedjan&rsquo;s hymn stops at
        Pentecost and has nothing on the Cross or the Church. One of the
        manuscripts of the poem, Mingana 51, likewise ends with the Syriac stanza
        for Pentecost, and the editors regard it as a separate recension. It is
        possible that Bedjan&rsquo;s text goes back to a copy of this type.
      </p>

      <Heading>The text sung in Malabar</Heading>
      <p>
        The Malabar text is the longest of the three. It has all eighteen stanzas
        of Bedjan in the same order, and five more. For the stanza on Mount
        Tabor, the second stanza on the Resurrection and the closing praise I
        know of no parallel in the other two texts. The remaining two are on the
        finding of the Cross and on the Church, and they stand in the same place
        as the last two stanzas of the Syriac and Turkic poem. In the poem, the
        stanza on the Cross reads:
      </p>
      <Stanza
        lines={[
          "ܐܸܫܬ݁ܟܲܚ ܩܲܝܣܵܐ ܒܲܪ ܡܲܪܝܲܡ. ܕܲܨܠܝܼܒ݂ܘܼܬ݂ܵܐ ܒܲܪ ܡܲܪܝܲܡ.",
          "ܒܲܬ݂ܠܵܬܲܥܣܲܪ ܒܐܝܼܠܘܿܠ ܝܲܪܚܵܐ. ܕܡܲܠܟܵܐ ܡܫܝܼܚܵܐ ܕܝܸܠܕܲܬ݀ ܡܲܪܝܲܡ.",
        ]}
      >
        The wood was found, Son of Mary, of the crucifixion, Son of Mary, on the
        thirteenth of the month of Īlōl, of Christ the King, whom Mary bore.
      </Stanza>
      <p>
        In Podipara&rsquo;s translation of the Malabar text, &ldquo;the wood of
        your crucifixion was found&rdquo; on the thirteenth of September. Īlōl is
        September, and the thirteenth is the day on which the Church of the East
        keeps the feast. The two are evidently one and the same stanza. The
        stanza on the Church, on the other hand, is worded differently. In the
        poem Christ chooses the Church from among all the peoples, and in the
        Malabar text he takes her as his spouse through Simon Kēpā.
      </p>
      <p>
        Fr. Joseph Palackal has suggested that Lukas relied on Bedjan&rsquo;s
        book. For most of the text this is possible. The stanza on the Cross,
        however, is not in Bedjan, and it must have reached Malabar in some other
        way. Fr. Jacob Vellian had already noticed a difference between the two
        books. In his note on the hymn in the tenth edition he writes that its
        last seven lines are not found in Bedjan. These are the stanzas on the
        Cross and on the Church and the closing praise.
      </p>
      <p>
        A reservation is needed here. The five additional stanzas are in the
        third edition and in the tenth, but in the later editions the hymn stands
        in the appendix, and I have not been able to consult the first edition.
        It has to be checked whether these stanzas were already there in 1910.
      </p>
      <p>
        One line can be corrected with the help of the old prints. In the short
        form recorded on the CD{" "}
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
        Persia. Podipara also has the star, as do the tenth edition of Lukas and
        the short form on the{" "}
        <Ext href="https://www.knanayology.org/2022/01/01/barumariam-song-in-syriac-malayalam/">
          Knanayology website
        </Ext>
        , both of them in Malayalam letters. The two phrases look and sound much alike in Malayalam letters, and it
        was probably in going back from these to Syriac that one was taken for
        the other.
      </p>
      <p>
        The hymn has not always been tied to weddings in Kerala. In 1944 Fr.
        Joseph Kurmankan described it as a song of praise belonging to the feast
        of Denḥā. He added that in former times it was sung on that day at
        Kuravilangad and elsewhere, in the procession around the cross before the
        noon Qurbānā. His book was directed against the claims of the Southists,
        as the Knanaya are also called, and the remark is part of that dispute.
        It agrees, however, with the heading in Bedjan, and Lukas himself,
        according to Podipara, noted that the hymn belonged to the Chaldean
        office of Christmas and Epiphany. Vellian adds in his note that in some
        churches near Mosul the hymn is sung on feast days, at communion and in
        procession. For its use in Kerala outside the
        Knanaya weddings, Kurmankan is the only old witness I know.
      </p>

      <Heading>The Book of Khamis in Malabar</Heading>
      <p>
        If the hymn was copied in Malabar, the place to look for it is the Book
        of Khamis, and this book was known there. In 1599 the Synod of Diamper
        included it among the books that were forbidden. In the English
        translation of the decrees that Michael Geddes published in 1694, the
        entry reads:
      </p>
      <blockquote className="not-prose border-l-4 border-primary/30 pl-4 my-6 text-slate-600 text-sm leading-relaxed text-left">
        Also the Book intituled <em>Camiz</em>; wherein it is said, That the
        Divine Word, and the Son of the Virgin are not the same; and that our
        Lady brought forth with Pain.
      </blockquote>
      <p>
        The decree does not mention our hymn, whose refrain calls the Son of Mary
        the Son of God. But the synod would hardly have named the book if it had
        not been in use. Two Vatican manuscripts with poems of Khamis, Vat. sir.
        186 and 188, may also have come from Malabar. Giorgio Levi della Vida
        was almost certain that they had belonged to Mar Joseph, the Chaldean
        metropolitan, who would have brought them to Italy in the sixteenth
        century. J. P. M. van der Ploeg, who reports this, did not consider it
        proved. The first was copied in 1477 by a priest from Tel Keppe.
      </p>
      <p>
        Poems of Khamis were still copied after the synod. In the library of the
        Malankara Catholic Archbishop in Trivandrum, van der Ploeg saw a
        manuscript (MS 1, no. 278 of the library) with several texts, one of
        which has a colophon of 1734 from a church of St. Thomas in Malabar. On
        ff. 4v to 19v it has sogyāṯā from Palm Sunday to the Dedication of the
        Church, then three pages for &ldquo;some other days&rdquo;, and at the
        end, on f. 19v, the note that the sogyāṯā of the Economy are ended.
        After this come the poems of Khamis. It is the same note that in Borg.
        sir. 33 stands directly below our poem.
      </p>
      <p>
        This does not prove that the poem is there. Vat. sir. 188 has the feasts
        in much the same order, the same note on f. 81v, and after it the poems
        of Khamis, among them one on a deacon who became a Muslim, which is also
        in the Trivandrum manuscript. Van der Ploeg thought that the copies of
        this last poem in Kerala may go back to Vat. sir. 188. In that
        manuscript, to judge by the first lines in Assemani&rsquo;s catalogue,
        the note follows at once on the songs for the Dedication, and our poem is
        missing. The Trivandrum manuscript has three more pages at this very
        point, and van der Ploeg does not say what is on them. He does say that
        insects have left large holes in the text. The manuscript is not on
        vHMML, so the pages have to be read in Trivandrum.
      </p>

      <Heading>What is still missing</Heading>
      <p>
        Other books have been searched without result. The hymn was not
        found in the collection of Khamis&rsquo;s poems at Thrissur (THRI 25),
        nor in the Book of Khamis at Mannanam (MANN 108), which in any case was
        written at Alqosh in 1701. More than twenty collections of sogyāṯā and
        poems from other libraries were looked through on vHMML, several of them
        only in part. Three songs in one of them, CDSHJM 36, also have the
        heading &ldquo;of the Economy&rdquo; and are in Syriac alone, but they
        are different songs. The{" "}
        <Ext href="http://www.thecmsindia.org/aramaic-project/interviews-and-performances/ap-271-to-280/is-bar-maryam-son-of-mary-knanaya">
          Christian Musicological Society of India
        </Ext>{" "}
        mentions a manuscript of the sixteenth century that has the hymn. It
        gives no shelf mark, and the manuscript may be one of those listed above.
      </p>
      <p>
        A copy of the hymn without the Turkic stanzas would show how old the form
        printed by Bedjan is, and one from Malabar might also explain the
        additional stanzas that are sung there. If you know of such a
        manuscript, or of a printed book with the hymn from before 1876, please
        write to me in the comments below.
      </p>

      <Heading id="texts">The full texts</Heading>
      <p>
        The refrain is given once at the head of each text. It is repeated after
        every stanza. The translations into Malayalam and English were made for
        this article. They follow the texts closely and are not meant for
        singing.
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
          <a href="#text-wedding">The short form sung at weddings</a>
        </li>
      </ul>

      <Subheading id="text-poem">The poem in Syriac and Turkic</Subheading>
      <p>
        The text follows the edition of Pritula and Zieme, pages 306 to 313. In
        the edition the vowel signs are not complete. In the Syriac they have
        been filled in here from the prints of Youkhana and Bedjan. In the Turkic
        they are left as they are, except in the Syriac words that occur there.
        Below the Turkic stands the transcription of the editors, pages 316 to
        321, in which{" "}
        <em>x</em> is kh, <em>č</em> is ch, <em>ǧ</em> is j and <em>š</em> is sh.
        The English and the Malayalam of the Turkic stanzas also keep to the
        editors&rsquo; understanding of the text.
      </p>
      <p>
        The Turkic does not always translate the Syriac word for word. In the
        stanza for Yaldā the Magi have become khans, lords and chiefs, and in
        the stanza for the Cross only the Turkic speaks of Helena. The fourth
        line, on the other hand, is the same in all eleven Turkic stanzas.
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
        In <em>Purātanappāṭṭukaḷ</em> the Syriac is written in Malayalam letters.
        It is given here as it stands in the tenth edition, pages 235 and 236,
        below each stanza in Syriac letters. Only the division into lines has
        been changed. The print often divides the words wrongly, and this has
        been left as it is.
      </p>
      <p>
        The Syriac letters are not in the print. Where the text agrees with
        Bedjan, they are taken from him. There are two small differences. In
        stanza 7 the Malabar text has <em>nḥeṯ</em>, &ldquo;came down&rdquo;,
        in the masculine, as in the manuscript Mingana 51, and in stanza 16 it
        says that Christ &ldquo;suffered&rdquo; on the Cross, where Bedjan has
        &ldquo;went up&rdquo;. The five additional stanzas and the ending had to
        be put back into Syriac from the Malayalam letters. Podipara&rsquo;s
        translation and, for the Cross, the older poem were of help, but single
        words remain uncertain.
      </p>
      <HymnText stanzas={MALABAR}>
        <Refrain syriac={REFRAIN} letters={REFRAIN_LETTERS} />
      </HymnText>

      <Subheading id="text-wedding">The short form sung at weddings</Subheading>
      <p>
        This is the form recorded on the CD <em>Qambel Maran</em>, after the
        Encyclopedia of Syriac Chants. It has the refrain, the first lines of
        stanzas 4, 9, 20, 15 and 23 of the Malabar text, and the ending. The
        form on the Knanayology website leaves out stanza 23 and has stanza 15
        before stanza 20. In the second couplet the line on the branches is kept
        as it is sung, although the older texts have the star in this place.
      </p>
      <HymnText stanzas={WEDDING} />

      <Heading>Sources</Heading>
      <ul className="list-disc pl-5 space-y-2 text-left marker:text-slate-400">
        <li>
          Anton Pritula and Peter Zieme, &ldquo;A Syro-Turkic Poem on Divine
          Economy Ascribed to Khāmīs: Critical Edition&rdquo;,{" "}
          <em>Intellectual History of the Islamicate World</em> 7 (2019),
          299–324. The Turkic text and its transcription are taken from this
          edition. The observations of Alessandro Mengozzi are cited from page
          301.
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
          (London, 1694), page 160: Synod of Diamper, Action III, Decree 14.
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
          Joseph J. Palackal, notes on the recording of Fr. Stefan Rabban from
          Kirkuk, Aramaic Project no. 280 (2022).
        </li>
      </ul>
    </>
  );
}
