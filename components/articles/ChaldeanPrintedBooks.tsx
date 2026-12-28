/** List of printed Chaldean Syriac books, by press and year. */

import Link from "next/link";
import { chaldeanPresses } from "./printed-books/chaldean";
import {
  Ext,
  Heading,
  PressIndex,
  PressList,
  TitlePages,
} from "./printed-books/PressList";

export default function ChaldeanPrintedBooks() {
  return (
    <>
      <p>
        This is a list of the Syriac books printed for the Chaldean Church, or
        by Chaldean authors and editors, from the seventeenth century up to our
        own time. It has service books, Bibles, grammars, dictionaries and
        catechisms. The Codex liturgicus of Assemani (Rome, 1749–50) is here
        too, because it has the first printed text of the baptism service.
        Wherever I found a free scan, there is a link to it.
      </p>
      <p>
        The books are arranged by press. The presses are in the order of their
        first book in this list, and the books of each press go from the oldest
        to the newest. Books of the{" "}
        <Link href="/articles/assyrian-syriac-printed-books">
          Assyrian Church of the East
        </Link>{" "}
        and the{" "}
        <Link href="/articles/syro-malabar-syriac-printed-books">
          Syro-Malabar Church
        </Link>{" "}
        are in two other lists.
      </p>

      <TitlePages
        src="/images/printed-books/chaldean.jpg"
        alt="Title pages of three Chaldean books: Rome 1865, Mosul 1866 and Mosul 1907"
      >
        From the left: the prayers of the priests, Rome 1865; the psalter of the
        Press of the Chaldeans, Mosul 1866; and the burial service of the
        Dominican Press, Mosul 1907. Scans: Bonn University Library.
      </TitlePages>

      <PressIndex presses={chaldeanPresses} />

      <p>
        A green “Scan” mark means that the whole book can be read online. Most
        of these scans are at Bonn University Library, which has the collection
        of Heinrich Goussen, and on archive.org, where many were put up by Beth
        Mardutho and by the Ashurbanipal Library of Chicago. Where there is no
        scan, I have given a library catalogue or a Google Books record if I
        found one. “CMSI” is the Christian Musicological Society of India, which
        usually has a few sample pages. Where a book has neither a scan nor a
        catalogue record online, the small line gives the source of the details.
      </p>

      <PressList presses={chaldeanPresses} />

      <Heading id="sources">Sources</Heading>
      <p>
        The Dominican section and the one on the Press of the Chaldeans follow
        the catalogue of J. F. Coakley and David G. K. Taylor,{" "}
        <em>Syriac Books Printed at the Dominican Press, Mosul</em> (Gorgias
        Press, 2009), and the section on the Lazarist Press follows Coakley’s{" "}
        <Ext href="https://archive.org/details/ocp-62-1996-fasc.-i/OCP-79.1%20%282013%29/">
          bibliography of the Vincentian mission press
        </Ext>{" "}
        (2013). The rest comes from the title pages of the scans and from the
        catalogues of{" "}
        <Ext href="https://digitale-sammlungen.ulb.uni-bonn.de/">Bonn</Ext>,{" "}
        <Ext href="https://archive.org/details/bethmardutho">Beth Mardutho</Ext>
        , Harvard, Princeton, the French National Library, the British Library,
        the <Ext href="https://biblio.ebaf.edu/">École Biblique</Ext> in
        Jerusalem, Le Saulchoir in Paris, HathiTrust, Google Books, the{" "}
        <Ext href="https://opac.vatlib.it/stp">Vatican Library</Ext>, the
        Oriental Institute in Rome and the{" "}
        <Ext href="https://opac.sbn.it/">Italian union catalogue</Ext>. The
        details of the books from Tbilisi are from{" "}
        <Ext href="https://subaran.com/en/books">
          the site of the Chaldean mission in Georgia
        </Ext>
        , and some of the later books from Iraq are from{" "}
        <Ext href="https://www.ishtartv.com/viewarticle,42052.html">
          a list by Nuri Isho Mando
        </Ext>{" "}
        and from the catalogue of the{" "}
        <Ext href="https://16209.rmwebopac.com/">
          Ashurbanipal Library in Chicago
        </Ext>
        . English titles are mine where the book has only a Syriac or a French
        one. The Syriac names are also given in English letters, as they are
        pronounced. A line with a consonant means that it is soft: ḇ is said as
        w, ṯ as the th of “thin”, ḏ as the th of “this”, ḵ as the ch of “loch”,
        and ḡ is a soft g. A line over a vowel makes it long, and a dot is for
        Ḥēṯ, Ṭēṯ and Ṣāḏē. The names of people and places have their usual
        spelling.
      </p>
      <p>
        The list is not complete, especially for Baghdad and Mosul after 1914.
        If you know of a book or a scan that is missing here, please leave a
        comment below.
      </p>
    </>
  );
}
