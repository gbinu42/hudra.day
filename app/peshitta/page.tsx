import Link from "next/link";
import BookList from "@/components/peshitta/BookList";
import { bareSyriac, peshittaTitle } from "@/lib/peshitta";
import {
  bibleJsonLd,
  biblePreview,
  peshittaMetadata,
} from "@/lib/peshitta-seo";

const title = `${peshittaTitle.en} | ${bareSyriac(peshittaTitle.syr)} | ${peshittaTitle.ml}`;
const description =
  "Read the complete Mosul Peshitta (1887-1891) online, Old and New Testaments, in East Syriac script with all its vowels, with Malayalam and English translations made from the Peshitta.";

export const metadata = peshittaMetadata({
  title,
  description,
  path: "/peshitta",
  image: biblePreview,
  keywords: ["Mosul Bible", "Andumalil"],
});

export const dynamic = "force-static";

const link = "text-primary hover:underline";

export default function PeshittaPage() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: bibleJsonLd(description) }}
      />
      <BookList />
      <section className="mx-auto mt-14 max-w-3xl space-y-4 border-t border-gray-200 pt-8 leading-relaxed text-gray-700">
        <h2 className="text-xl text-foreground">About</h2>
        <p>
          This is the complete Mosul Peshitta, the East Syriac Bible that the
          Dominican Fathers printed in Mosul in three volumes. The first two
          have the Old Testament (Genesis to Esther, 1887, and Job to Maccabees,
          1888), the third has the New Testament (1891). The books stand in the
          order of that edition. Where the Beirut reprint of 1951 corrected a
          misprint, the corrected text is given. The Syriac is shown in{" "}
          <Link href="/articles/east-syriac-mosul" className={link}>
            East Syriac Mosul
          </Link>
          , a font based on the type of that edition.
        </p>
        <h3 className="pt-2 text-lg text-foreground">Malayalam translations</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-medium text-foreground">
              Mani Kathanar (1940).
            </strong>{" "}
            <span lang="ml">ക. നി. മൂ. സ.</span> Mani Kathanar (Fr. Emmanuel
            Andumalil T.O.C.D, died 1941) translated the New Testament from the
            Peshitta. It was printed at St. Joseph&apos;s Press, Mannanam,
            between 1935 and 1940. His commentary and his references to other
            passages are not included. The text is from the{" "}
            <a
              href="https://archive.org/details/1939-pshitha-malayalam-manikathanar"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              scan by Shiju Alex
            </a>
            . The last pages of John are torn, and the words lost there are
            marked with […].
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Mani Kathanar, modern.
            </strong>{" "}
            The same translation of the four Gospels in today&apos;s Malayalam,
            with the proper nouns corrected to reflect the Syriac.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Koonammakkal (2017).
            </strong>{" "}
            The Gospel of Mark, translated by Malpan Koonammakkal Thoma Kathanar
            and published by Beth Aprem Nazrani Dayra, Kuravilangad, in 2017.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Fr. Charles (1940).
            </strong>{" "}
            The Psalms, <span lang="ml">ദാവീദിൻറെ സങ്കീൎത്തനങ്ങൾ</span>, translated
            from the Peshitta by Fr. Charles T.O.C.D. and printed at Mannanam.
            This is the third edition, from the{" "}
            <a
              href="https://gpura.org/items/1940-davidinte-samgeerthanangal"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              scan at Granthappura
            </a>
            . The words in round brackets are the translator&apos;s own. In
            Psalm 14:3 he added some lines from the Latin Bible, and these are
            left out here. A few leaves are torn, and the words lost there are
            marked with […].
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Mannanam translators (1942-1950).
            </strong>{" "}
            A group of Syriac Carmelites (T.O.C.D.) began to publish the Old
            Testament from the Peshitta with a commentary. Given here are{" "}
            <a
              href="https://gpura.org/items/1942-visudha-grandham-pazhaya-niyamam-eshobarnon"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Joshua
            </a>{" "}
            (1942) and, from the volume of{" "}
            <a
              href="https://gpura.org/items/1950-vishudhagrandham-pazhaya-niyamam-pravachakanmar"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Prophets
            </a>{" "}
            (1950), Obadiah, Jonah, Nahum, Habakkuk and Malachi. In Joshua, the
            words between the marks « » are not in the Syriac; the translators
            added them and marked them so. The commentary is not included.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Mani Kathanar, in verse (1921).
            </strong>{" "}
            Mani Kathanar put about 300{" "}
            <a
              href="https://gpura.org/items/1921-proverbs-of-solomon-mani-kathanar"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              proverbs of Solomon
            </a>{" "}
            into short Malayalam poems. Where the Peshitta and the Latin Vulgate
            differ, he followed sometimes the one and sometimes the other, and
            often marked which. Only the poems that agree with the Peshitta are
            given here, about 200 of them. They are free poems and not a
            translation word for word.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Fr. Uppani (1997).
            </strong>{" "}
            Fr. Mathew Uppani CMI translated the whole Bible from the Peshitta,
            and Deepika Book House, Kottayam, published it in 1997. It is given
            here for the Old and the New Testament, without its footnotes. The
            verse numbers of the New Testament are the book&apos;s own. In the
            Old Testament, where they differ from the Mosul print, the numbers
            of the Mosul print are used, so that the two texts stand side by
            side.
          </li>
        </ul>
        <h3 className="pt-2 text-lg text-foreground">English translations</h3>
        <p>
          These were all made from the Syriac. Lamsa is shown at first, and the
          others can be chosen in the menu English above a chapter.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-medium text-foreground">
              Lamsa (1957).
            </strong>{" "}
            George M. Lamsa, the whole Bible, published in Philadelphia by A. J.
            Holman. It is given here by permission. The books of the Old
            Testament that are not in the Hebrew Bible are not in it, nor are
            Esther 10:4-16 and Daniel 3:25-90, 13 and 14. Some verses, most of
            them in Chronicles, are in Lamsa but not in the Mosul print. They
            stand in a row without Syriac.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Murdock (1851).
            </strong>{" "}
            James Murdock, the New Testament, printed in New York.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Etheridge (1846-1849).
            </strong>{" "}
            John Wesley Etheridge, the New Testament, printed in London: the
            Gospels in 1846, Acts to Revelation in 1849. It keeps many names and
            words as they are in Syriac, such as Jeshu, Meshiha and Aloha. John
            7:53-8:11, Luke 7:20 and 1 John 5:7 are not in it.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Norton (1889-1890).
            </strong>{" "}
            William Norton, the letters of Paul, Hebrews, James, 1 Peter and 1
            John. The pages with 2 Timothy 2:24-4:8 are missing in the scan.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Oliver (1861).
            </strong>{" "}
            Andrew Oliver, the Psalms, published in Boston.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Charles (1918).
            </strong>{" "}
            R. H. Charles, the Letter of Baruch, from his translation of the
            Syriac Apocalypse of Baruch.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Younan (2000).
            </strong>{" "}
            Paul Younan, the Gospels and Acts 1-16, from his{" "}
            <a
              href="https://www.atour.com/religion/docs/peshitta.html"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              interlinear New Testament
            </a>
            . It gives the Syriac word for word, in the order of the Syriac, so
            it is a help for reading the Syriac more than a text to read alone.
          </li>
        </ul>
        <p>
          The Syriac text behind them is not the same in all. The eastern and
          the western Peshitta are nearly alike, but differ in a few places. In
          Acts 20:28 the Mosul Peshitta has &ldquo;the church of Christ&rdquo;,
          as in the East, and western copies have &ldquo;the church of
          God&rdquo;. In Hebrews 2:9 it has &ldquo;apart from God&rdquo;, and
          western copies have &ldquo;God, by his grace&rdquo;. Lamsa has the
          eastern reading in both. Younan, whose translation does not reach
          these two places, leaves out Luke 22:17-18 and John 7:53-8:11, which
          the old eastern manuscripts do not have. Murdock has the western
          reading in both. He used the editions of the Bible Society in London
          (1816 and 1826). Etheridge has the eastern reading in Acts and the
          western one in Hebrews. Norton compared six editions, one of them the
          East Syriac edition of Urmia, but has the western reading in Hebrews.
          Oliver used a London edition of the Psalms close to the western text
          of Walton, and Charles used old manuscripts, chiefly one in Milan.
        </p>
        <p>
          The words in square brackets were supplied by the translators. Their
          footnotes are not included. The verses have the numbers of the Mosul
          print. Norton and Oliver were read from scans by computer and
          corrected, and Lamsa is from a digital copy in which slips were
          corrected. None of the three was proofread by hand, so small slips may
          remain.
        </p>
        <h3 className="pt-2 text-lg text-foreground">The transcription</h3>
        <p>
          The Syriac and the Malayalam were transcribed from scans of the books
          with Claude: the Old Testament in Syriac, and the Malayalam Psalms,
          Proverbs, Joshua and Prophets printed at Mannanam, by Opus 5.6, the
          New Testament and the other Malayalam translations by Opus 5.5. The
          transcription is followed by manual proofreading. It is still going on
          in the New Testament, and has not begun in the Old Testament. If you
          find a mistake, select the words, or tap the number of the verse, and
          send us a report. You do not need an account. You can read more about{" "}
          <Link
            href="/articles/mosul-peshitta-digital-edition"
            className={link}
          >
            how this digital edition was made
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
