/** List of printed Syriac books of the Assyrian Church of the East, by press and year. */

import Link from "next/link";
import { assyrianPresses } from "./printed-books/assyrian";
import {
  Ext,
  Heading,
  PressIndex,
  PressList,
  TitlePages,
} from "./printed-books/PressList";

export default function AssyrianPrintedBooks() {
  return (
    <>
      <p>
        This is a list of the Syriac books printed by and for the Assyrians,
        from the Gospels printed in London in 1829 and the first books of the
        American mission at Urmia in the 1840s to those printed in our own time
        in Duhok and Chicago. Between these come the presses of Mosul, Trichur,
        Baghdad and Tehran. The service books of the Church of the East are
        here, and also the school books, Bibles and hymnals of the missions,
        most of them in modern Syriac. Wherever I found a free scan, there is a
        link to it.
      </p>
      <p>
        The books are arranged by press. The presses are in the order of their
        first book in this list, and the books of each press go from the oldest
        to the newest. Books of the{" "}
        <Link href="/articles/chaldean-syriac-printed-books">
          Chaldean Church
        </Link>{" "}
        and the{" "}
        <Link href="/articles/syro-malabar-syriac-printed-books">
          Syro-Malabar Church
        </Link>{" "}
        are in two other lists.
      </p>
      <TitlePages
        src="/images/printed-books/assyrian.jpg"
        alt="Title pages of three Assyrian books: Urmia 1890, Mosul 1926 and Baghdad 1968"
      >
        From the left: the Ṭaḵsā of the Archbishop of Canterbury’s Mission,
        Urmia 1890; the Turgāmē printed by Qasha Yosip d-Beth Qelaita, Mosul
        1926; and the Turgāmē of the Nineveh Press, Baghdad 1968. Scans: Bonn
        University Library and Beth Mardutho.
      </TitlePages>
      <PressIndex presses={assyrianPresses} />
      <p>
        A green “Scan” mark means that the whole book can be read online. The
        other links go to library catalogues, to Google Books records without a
        scan, and to the Christian Musicological Society of India (CMSI), which
        usually has a few sample pages. Where a book has neither a scan nor a
        catalogue record online, the small line gives the source of the details.
      </p>
      <p>
        Most of the scans are on archive.org, where they were put up by Beth
        Mardutho and by the Ashurbanipal Library of Chicago. Many of them have
        only a Syriac title there, or a number, so they are hard to find by
        searching. The older books from Urmia are mostly at HathiTrust, which
        has scans from American libraries. The dioceses of the Assyrian Church
        in{" "}
        <Ext href="https://www.assyrianchurch.org.au/library/">Australia</Ext>,{" "}
        <Ext href="https://www.acoecanada.org/library">Canada</Ext> and{" "}
        <Ext href="https://acote.church/library">London</Ext> also have library
        pages with service books to download, among them the burial service, the
        Turgāmā and the lectionaries.
      </p>
      <PressList presses={assyrianPresses} />
      <Heading id="sources">Sources</Heading>
      <p>
        Most of the details are from the title pages of the scans and from the
        catalogues of{" "}
        <Ext href="https://digitale-sammlungen.ulb.uni-bonn.de/">Bonn</Ext>,{" "}
        <Ext href="https://archive.org/details/bethmardutho">Beth Mardutho</Ext>
        , Harvard, Princeton and the{" "}
        <Ext href="https://opac.vatlib.it/stp">Vatican Library</Ext>. The
        section on the American press at Urmia follows David G. Malick’s{" "}
        <Ext href="https://www.academia.edu/1575824/The_American_Mission_Press_A_Preliminary_Bibliography">
          The American Mission Press: A Preliminary Bibliography
        </Ext>{" "}
        (2008), with the records of Harvard,{" "}
        <Ext href="https://openlibrary.org/">Open Library</Ext> and{" "}
        <Ext href="https://www.hathitrust.org/">HathiTrust</Ext>. The Canterbury
        section follows J. F. Coakley’s{" "}
        <Ext href="https://www.academia.edu/26284620">
          bibliography of the Archbishop of Canterbury’s Mission Press
        </Ext>
        , and for Trichur I used the lists in Mar Aprem’s{" "}
        <em>Mar Thoma Darmo: A Biography</em> (Trichur, 1974) and in his{" "}
        <Ext href="https://www.manchesterhive.com/view/journals/bjrl/78/3/article-p171.xml">
          article on the Mar Narsai Press
        </Ext>{" "}
        (1996). The last section is from his{" "}
        <Ext href="https://www.degruyterbrill.com/document/doi/10.31826/9781463233129-015/html">
          list of the printed Syriac books at Trichur
        </Ext>{" "}
        (2008). English titles are mine where the book has only a Syriac one.
        The Syriac names are also given in English letters, as they are
        pronounced. A line with a consonant means that it is soft: ḇ is said as
        w, ṯ as the th of “thin”, ḏ as the th of “this”, ḵ as the ch of “loch”,
        and ḡ is a soft g. A line over a vowel makes it long, and a dot is for
        Ḥēṯ, Ṭēṯ and Ṣāḏē. The names of people and places have their usual
        spelling.
      </p>
      <p>
        Many of the later books are known to me from the catalogue of the{" "}
        <Ext href="https://16209.rmwebopac.com/">
          Ashurbanipal Library in Chicago
        </Ext>
        , which has many more Assyrian books than I could list here, and from
        the book list of{" "}
        <Ext href="https://bethmardutho.org/simtho/">Simtho</Ext>, the Syriac
        corpus of Beth Mardutho. The records of the Ashurbanipal Library do not
        have an address of their own, so the link goes to the search page, where
        the title or the author can be typed in.
      </p>
      <p>
        If you know of a book or a scan that is missing, please leave a comment
        below.
      </p>
    </>
  );
}
