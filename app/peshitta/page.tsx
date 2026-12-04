import type { Metadata } from "next";
import Link from "next/link";
import BookList from "@/components/peshitta/BookList";
import { bareSyriac, peshittaTitle } from "@/lib/peshitta";

const title = `${peshittaTitle.en} | ${bareSyriac(peshittaTitle.syr)} | ${peshittaTitle.ml}`;
const description =
  "The New Testament in Syriac from the Mosul edition of the Peshitta (1891), with the Malayalam translation of Mani Kathanar (Fr. Emmanuel Andumalil) beside it.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Peshitta",
    "Mosul Peshitta",
    "Syriac New Testament",
    "East Syriac Bible",
    "Malayalam Peshitta",
    "Mani Kathanar",
    "Andumalil",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://hudra.day/peshitta",
    images: ["https://hudra.day/images/sliwa.png"],
  },
  alternates: { canonical: "https://hudra.day/peshitta" },
};

export const dynamic = "force-static";

const link = "text-primary hover:underline";

export default function PeshittaPage() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-8">
      <BookList />
      <section className="mx-auto mt-14 max-w-3xl space-y-4 border-t border-gray-200 pt-8 leading-relaxed text-gray-700">
        <h2 className="text-xl text-foreground">About</h2>
        <p>
          This is the New Testament of the Mosul Peshitta, the East Syriac Bible
          that the Dominican Fathers printed in Mosul in three volumes
          (1887-1891). The New Testament is the third volume, from 1891. Where
          the Beirut reprint of 1951 corrected a misprint, the corrected text is
          given. The Syriac is shown in{" "}
          <Link href="/articles/east-syriac-mosul" className={link}>
            East Syriac Mosul
          </Link>
          , a font based on the type of that edition.
        </p>
        <p>These Malayalam translations can be shown beside it:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-medium text-foreground">
              Mani Kathanar.
            </strong>{" "}
            Fr. Emmanuel Andumalil TOCD (died 1941), known as Mani Kathanar,
            translated the New Testament from the Peshitta. It was printed at
            St. Joseph&apos;s Press, Mannanam, between 1935 and 1940. His
            commentary and his references to other passages are not included.
            The text is from the{" "}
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
            with Syriac words such as ആലാഹാ and മറ്‌യാ.
          </li>
          <li>
            <strong className="font-medium text-foreground">
              Koonammakkal.
            </strong>{" "}
            The Gospel of Mark, translated by Fr. Thomas Koonammakkal and
            published by Beth Aprem Nazrani Dayra, Kuravilangad, in 2017.
          </li>
        </ul>
        <p>
          The Syriac text, Mani Kathanar&apos;s translation and
          Koonammakkal&apos;s Mark were transcribed from scans of the books by
          Claude Opus 5.5. The transcription is followed by manual proofreading,
          which is still going on. If you find a mistake, select the words, or
          tap the number of the verse, and send us a report. You do not need an
          account.
        </p>
      </section>
    </main>
  );
}
