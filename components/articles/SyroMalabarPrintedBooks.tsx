/** List of printed Syriac books of the Syro-Malabar Church, by press and year. */

import Link from "next/link";
import { syroMalabarPresses } from "./printed-books/syroMalabar";
import {
  Ext,
  Heading,
  PressIndex,
  PressList,
  TitlePages,
} from "./printed-books/PressList";

export default function SyroMalabarPrintedBooks() {
  return (
    <>
      <p>
        This is a list of the Syriac books printed for the Syro-Malabar Church,
        from the Ṭaḵsā of 1774 up to our own time. The first were printed in
        Rome, and most of the others at Mannanam, Puthenpally and Alwaye.
        Wherever I found a free scan, there is a link to it.
      </p>
      <p>
        The books are arranged by press. The presses are in the order of their
        first book in this list, and the books of each press go from the oldest
        to the newest. Books of the{" "}
        <Link href="/articles/chaldean-syriac-printed-books">
          Chaldean Church
        </Link>{" "}
        are in another list. Those of the Mar Narsai Press in Trichur, which is
        also in Kerala, are with the{" "}
        <Link href="/articles/assyrian-syriac-printed-books#mar-narsai">
          books of the Assyrian Church of the East
        </Link>
        .
      </p>
      <p>
        Syriac may have been printed in Kerala long before the first book of
        this list. Pope Clement VIII sent a press with Syriac types, and Fr.
        Albert Laerzio brought it to the Jesuit college at Vaippicotta in 1602.
        The Roman Ritual is said to have been printed there in Syriac, and after
        it the missal and the breviary that Bishop Francis Ros had corrected,
        with notes in Malayalam in Syriac letters. No copy of these books is
        known, and Giuseppe Beltrami, who wrote on the Chaldean Church of that
        time, thought that they could not have been printed. Fr. Domenico
        Ferroli gives both opinions in{" "}
        <Ext href="https://archive.org/details/JesuitsInMalabarVolI">
          The Jesuits in Malabar
        </Ext>
        .
      </p>

      <TitlePages
        src="/images/printed-books/syro-malabar.jpg"
        alt="Title pages of three Syro-Malabar books: Mannanam 1882, Puthenpally 1906 and Mannanam 1961"
      >
        From the left: the Office of the Dead, Mannanam 1882; Fr. Kalappura’s
        lectionary, Puthenpally 1906; and the Ṭaḵsā of the Rāzā, Mannanam 1961.
        Scans: Bonn University Library and Beth Mardutho.
      </TitlePages>

      <PressIndex presses={syroMalabarPresses} />

      <p>
        A green “Scan” mark means that the whole book can be read online. “CMSI”
        is the page of the book on the site of the Christian Musicological
        Society of India, usually with a few sample pages. Where a book has
        neither a scan nor a catalogue record online, the small line gives the
        source of the details. “Dharmaram”, “DVK” and “Vadavathoor” are records
        in the catalogues of three seminary libraries, and “Oriental Institute”,
        “Biblical Institute”, “Urbaniana”, “Teresianum” and “Vatican Library”
        are records of libraries in Rome. “WorldCat” is a common catalogue of
        libraries all over the world. I have not seen the books that have only
        such a record, so their Syriac names are not given in Syriac letters,
        and I read them from the spelling of the catalogue. At Vadavathoor the
        number is the shelf mark. Many of the scans on archive.org have only a
        Syriac title and do not mention Kerala, so they are hard to find by
        searching. The Syriac names are also given in English letters, as they
        are pronounced in Malabar. A line under a letter means that it is soft:
        ḇ is said as v, ṯ as the th of “thin”, and ḵ is close to an h. A line
        over a vowel makes it long, and a dot is for Ḥēṯ, Ṭēṯ and Ṣāḏē. The
        names of people and places have their usual spelling.
      </p>

      <PressList presses={syroMalabarPresses} />

      <Heading id="sources">Sources</Heading>
      <p>
        Many of the details are from the title pages of the scans, and from the
        catalogues of{" "}
        <Ext href="https://digitale-sammlungen.ulb.uni-bonn.de/">Bonn</Ext>,{" "}
        <Ext href="https://archive.org/details/bethmardutho">Beth Mardutho</Ext>
        , Harvard, Princeton, HathiTrust and the French National Library, and
        from the{" "}
        <Ext href="https://www.thecmsindia.org/resources/resources-for-researchers">
          catalogue of the Christian Musicological Society of India
        </Ext>
        , <Ext href="https://gpura.org">Granthappura</Ext>, the{" "}
        <Ext href="https://www.malankaralibrary.com/">Malankara Library</Ext>{" "}
        and <Ext href="https://www.knanayology.org/">Knanayology</Ext>. Many of
        the Kerala books are in the catalogues of{" "}
        <Ext href="https://dharmaramlibrary.in/">Dharmaram College</Ext> and the{" "}
        <Ext href="http://195.201.234.174:8001/">Dharmaram Vidya Kshetram</Ext>{" "}
        in Bangalore, and of the{" "}
        <Ext href="https://lib.pvpkottayam.in/book.php">Santhom Library</Ext> at
        Vadavathoor, Kottayam, and the{" "}
        <Ext href="https://www.mangalapuzha.org/library.php">
          Mangalapuzha seminary
        </Ext>{" "}
        at Alwaye. The libraries of the pontifical universities in Rome have
        many of them too, and{" "}
        <Ext href="https://parsifal.urbe.it/parsifal/">Parsifal</Ext> searches
        these libraries together. The{" "}
        <Ext href="https://opac.vatlib.it/stp">Vatican Library</Ext> has a
        catalogue of its own.
      </p>
      <p>
        For the early books I used Fr. Paul Pallath’s{" "}
        <Ext href="https://archive.org/details/TheLiturgicalHeritage">
          book on the liturgical heritage of the Syro-Malabar Church
        </Ext>{" "}
        and Fr. Francis Kanichikattil’s{" "}
        <Ext href="https://chavaralibrary.in/UploadedFiles/Books/Book_PDF_KURIAKOSE%20ELIAS%20CHAVARA%20-%20The%20Wise%20Liturgical%20Reformer12_25_2019_10_54_14_PM.pdf">
          book on St. Chavara as a liturgical reformer
        </Ext>
        . Many books of Mannanam and Puthenpally that are not in the catalogues
        are from the lists of Fr. Jacob Moolan, Gabriel Oussani and the
        Carmelite fathers, from a{" "}
        <Ext href="https://en.everybodywiki.com/Malpan_Andrew_Kapalura">
          list of Fr. Kalappura’s books
        </Ext>{" "}
        and from Fr. Zacharias Thekkekandom’s{" "}
        <Ext href="https://www.degruyterbrill.com/document/doi/10.31826/9781463233020-004/html">
          article in The Harp
        </Ext>{" "}
        on the Syriac writers of Kerala. The printings of the Rāzā are from Fr.
        George Appassery’s{" "}
        <Ext href="http://suriyanisabha.blogspot.com/2010/07/holy-raza-study.html">
          study
        </Ext>
        . Others are named by Fr. Placid Podipara in{" "}
        <Ext href="https://gpura.org/items/1997-nammude-reeth-placid-podipara/">
          Nammude Reeth
        </Ext>{" "}
        and by Cyril Korolevskij in a{" "}
        <Ext href="https://archive.org/details/RomanPontificalIntoSyriac">
          report to Rome of about 1933
        </Ext>
        . I have not seen these books. The editions of the burial service are
        from Fr. Pauly Maniyattu’s{" "}
        <Ext href="https://zenodo.org/records/4284898">
          study of the funeral rites
        </Ext>{" "}
        and from the{" "}
        <Ext href="http://hdl.handle.net/10603/448963">
          thesis of Mathew Joseph
        </Ext>
        , who has collected fifteen of them. The first books of Koonammavu are
        from the{" "}
        <Ext href="https://gpura.org/items/1908-kanimusa-charithra-samkshepam/">
          history of the Carmelites
        </Ext>{" "}
        that Fr. Bernard Thoma wrote in 1908. A few books are known to me only
        from printed copies.
      </p>
      <p>
        The government of Travancore printed lists of new books in its gazette.
        From these are the dates on which many books of Puthenpally came out,
        with the pages and the number of copies. Some prices and dates are from{" "}
        <Ext href="https://gpura.org/items/1906-03-karmalakusumam-book-004-issue-01/">
          Karmela Kusumam
        </Ext>
        , the magazine of the press at Mannanam.
      </p>
      <p>
        There must be many more, in seminary and monastery libraries and in old
        churches. If you have one that is not in this list, please leave a
        comment below.
      </p>
    </>
  );
}
