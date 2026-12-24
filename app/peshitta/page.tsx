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
  "Read the complete Mosul Peshitta (1887-1891) online, Old and New Testaments, in East Syriac script with all its vowels, with Malayalam translations made from the Peshitta beside it.";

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
        <p>These Malayalam translations can be shown beside it:</p>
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
              Koonammakkal.
            </strong>{" "}
            The Gospel of Mark, translated by Malpan Koonammakkal Thoma Kathanar
            and published by Beth Aprem Nazrani Dayra, Kuravilangad, in 2017.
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
        <p>
          The texts were transcribed from scans of the books with Claude: the
          Old Testament in Syriac by Opus 5.6, the New Testament and the
          Malayalam translations by Opus 5.5. The transcription is followed by manual
          proofreading. It is still going on in the New Testament, and has not
          begun in the Old Testament. If you find a mistake, select the words, or
          tap the number of the verse, and send us a report. You do not need an
          account. You can read more about{" "}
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
