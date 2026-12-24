/**
 * The transcription and digital edition of the Mosul Peshitta on
 * hudra.day/peshitta: the New Testament of 1891, and since 24 December 2026
 * the Old Testament of 1887-1888 as well.
 */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function Heading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 not-prose text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-800 mt-12 mb-5 pb-2 border-b border-slate-200"
    >
      {children}
    </h2>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
  children,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`not-prose my-9 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="rounded-lg border border-slate-200 w-full h-auto"
      />
      <figcaption className="mt-2.5 text-xs leading-relaxed text-left text-muted-foreground font-sans">
        {children}
      </figcaption>
    </figure>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Syr({ children }: { children: ReactNode }) {
  return (
    <span
      dir="rtl"
      lang="syc"
      className="font-east-syriac-mosul text-[1.25em] text-slate-800 inline-block px-0.5"
      style={{ fontWeight: 400, fontSynthesis: "none" }}
    >
      {children}
    </span>
  );
}

export default function MosulPeshittaEdition() {
  return (
    <>
      <p>
        Between 1887 and 1891, the Dominican Fathers in Mosul printed the Syriac
        Bible in three large volumes. The first two hold the Old Testament, and
        the third, dated 1891, holds the New Testament. For generations of East Syriac Christians across Iraq,
        India and the diaspora, this Mosul Peshitta has been the standard
        printed text of Scripture. Until now, anyone looking for it online had
        to turn the pages of scanned PDFs: digital Syriac Bibles on the web
        either strip out the vowels or follow a different edition.
      </p>
      <p>
        The complete text of that Bible, Old and New Testaments, is now online
        as searchable text at <Link href="/peshitta">hudra.day/peshitta</Link>,
        with all of its East Syriac vowels and dots intact, set in{" "}
        <Link href="/articles/east-syriac-mosul">East Syriac Mosul</Link>, a
        typeface drawn directly from the book. Alongside the Syriac sit
        Malayalam translations made from the Peshitta, four for the New
        Testament and one for the Old, and a growing set of
        audio recordings read in the East Syriac tradition. What follows is the
        account of how those pages were transcribed and assembled into a working
        online edition.
      </p>

      <div className="not-prose my-8 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>Update, 24 December 2026:</strong> the Old Testament has also
          been added, with Fr. Uppani’s Malayalam translation beside it. The
          Mosul Peshitta is now complete on this site. This article was written
          when only the New Testament was online, and most of it describes how
          that volume was done. The Old Testament was read in the same way, but
          with Claude Opus 5.6, which can read Syriac well now. There is{" "}
          <a href="#old-testament" className="text-primary hover:underline">
            a section on it
          </a>{" "}
          below.
        </p>
      </div>

      <div className="not-prose my-9 rounded-xl border border-slate-200 bg-[#faf7f0] px-6 py-5">
        <p
          dir="rtl"
          lang="syc"
          className="font-east-syriac-mosul text-2xl sm:text-[1.75rem] leading-[1.85] text-slate-900"
          style={{ fontWeight: 400, fontSynthesis: "none" }}
        >
          ܒܪܵܫܝܼܬ݂ ܐܝܼܬ݂ܵܘܗܝ ܗ݇ܘ̣ܵܐ ܡܸܠܬ݂ܵܐ . ܘܗܘ̤ ܡܸܠܬ݂ܵܐ ܐܝܼܬ݂ܵܘܗܝ ܗ݇ܘ̣ܵܐ
          ܠܘܵܬ݂ ܐܲܠܵܗܵܐ . ܘܐܲܠܵܗܵܐ ܐܝܼܬ݂ܵܘܗܝ ܗ݇ܘ̣ܵܐ ܗܘ̤ ܡܸܠܬ݂ܵܐ .
        </p>
        <p
          lang="ml"
          className="mt-3 pt-3 border-t border-slate-200/80 font-['Rachana'] text-base leading-relaxed text-slate-700"
        >
          ആദിയിൽ വചനം ഉണ്ടായിരുന്നു; ഈ വചനം ദൈവത്തോടു കൂടിയായിരുന്നു;
          ദൈവമായിരുന്നു ഈ വചനം.
        </p>
        <p className="mt-2 text-xs text-muted-foreground font-sans">
          <Link href="/peshitta/john/1" className="text-primary hover:underline">
            John 1:1
          </Link>{" "}
          as shown in the digital edition: the 1891 Mosul text above, Mani
          Kathanar’s 1940 Malayalam translation below.
        </p>
      </div>

      <Heading>The problem with old East Syriac print</Heading>
      <p>
        Look closely at that single verse from John and the difficulty of
        digitizing East Syriac becomes plain. The consonants themselves are only
        part of the line. Above and below them sit thin slanted wedges for the
        vowels and for hard and soft consonants, horizontal strokes marking
        silent letters, double dots for plurals and pronouns, and single square
        dots that distinguish a past-tense verb from a participle or one pronoun
        from another.
      </p>
      <p>
        Those single square dots appear on roughly one word in seven. In a
        nineteenth-century printing press, ink bleeds, metal pieces chip at the
        edges, and specks sit in the paper grain. On a scanned page from 1891, a
        stray speck and a meaningful dot can look almost identical.
      </p>

      <Heading>When standard OCR hits a wall</Heading>
      <p>
        Work began along the conventional path: optical character recognition.
        Beth Mardutho’s open East Syriac reading model, Qoruyo, was run over the
        Gospel of Matthew, and newer versions were trained on pages of Matthew
        that had been proofread by hand.
      </p>
      <p>
        Days went into trying to push that approach far enough to trust it. We
        generated synthetic practice lines in Syriac fonts, built word lists to
        catch bad readings, tried having software restore dropped vowels, and
        combined outputs from different models by vote. None of it closed the
        gap. Out of the box, the base model missed nearly half the words in the
        first five chapters of Matthew when every vowel and dot had to match the
        print. Even after fine-tuning on proofread lines from Matthew itself,
        more than one word in ten still came out wrong across the rest of the
        book, usually with a dropped wedge or a misplaced dot. Extending that
        across all 27 books would have meant manually fixing thousands of lines.
      </p>

      <Heading>Two copies, two blind readers</Heading>
      <p>
        In early December 2026, the trained recognisers were set aside in favour
        of a different setup. Enlarged images of the printed lines were given
        directly to an AI model, Claude Opus 5.5, to transcribe from scratch. It
        received no draft text and was not allowed to consult another edition of
        the Bible; its only task was to copy what stood in ink on the page,
        misprints included.
      </p>
      <p>
        To keep a single damaged print or a passing slip from going unnoticed,
        every line was read twice from two separate Internet Archive scans of
        the same Bible: the original{" "}
        <Ext href="https://archive.org/details/bibliasacrajuxta03unse">
          1891 Mosul printing
        </Ext>{" "}
        held by Princeton Theological Seminary, and the{" "}
        <Ext href="https://archive.org/details/bibliasacrajuxta0003anon">
          1951 Beirut photographic reprint
        </Ext>{" "}
        scanned by Beth Mardutho. One reader worked through 1891, another worked
        independently through 1951, and wherever their lines disagreed, a third
        reader was shown both prints together to decide.
      </p>
      <p>
        Even pairing the two books brought a snag: in the scanned 1951 volume,
        more than sixty leaves across Luke and John had been bound out of order.
        Pages could not be lined up by number and had to be matched by what was
        printed on them.
      </p>
      <p>
        Before committing the whole New Testament to this method, it was tested
        against the first five chapters of Matthew, 255 lines that had already
        been proofread and saved. The two blind readers matched nearly 97% of
        the confirmed words, ahead of the 89% achieved by the best fine-tuned
        OCR model, without ever having been trained on the book. When the 85
        places where the readers differed from the saved text were checked
        against the original scans, 67 turned out to be vowels, dots or stops
        that the saved text itself had wrong or had missed. Only four were
        actual slips by the readers, all the same misread vowel in the larger
        type used for chapter headings.
      </p>
      <p>
        A short written guide was added to cover the habits of the Mosul press:
        how to tell a slanted wedge from a square dot, which letter owns a dot
        sitting in the gap between two letters, and specific quirks of the type
        (such as never printing a soft-consonant wedge together with a{" "}
        <em>pthaha</em>). The rest of Matthew followed, then Mark, and then the
        other 25 books. Over two days, all 27 books of the New Testament were
        transcribed: 24,961 lines and roughly 116,000 words, with every chapter
        and verse accounted for.
      </p>

      <Heading>What a pen changed in 1951</Heading>
      <p>
        Because the 1951 Beirut edition was photographed from the 1891 pages,
        both copies carry the same metal type. Yet as the two independent
        readers worked through the New Testament, places kept turning up where
        the 1951 reader saw a mark, a letter or even a word that was simply not
        there in 1891.
      </p>
      <p>
        Checking every line where 1951 appeared to have something extra showed
        what had happened: before reprinting the plates in 1951, someone had
        retouched them by hand to fix errors from the original press run. Across
        the New Testament, 99 deliberate hand-corrections came to light: 11 in
        letters or words, and 88 in vowels and dots.
      </p>
      <p>
        In John 16:17, where the disciples echo Jesus’s words{" "}
        <em>“and because I am going to my Father”</em>, the 1891 compositor had
        omitted the word for “I” (<Syr>ܐ݇ܢܵܐ</Syr>). In 1951, the left half of
        the line was erased and rewritten by hand so the missing word could fit.
      </p>

      <Figure
        src="/images/mosul-peshitta/reprint-john-16-17.png"
        alt="John 16:17 in the 1891 Mosul print above and the 1951 Beirut reprint below, showing the missing word written in by hand"
        width={1200}
        height={547}
        className="max-w-lg mx-auto"
      >
        John 16:17 in 1891 (above) and 1951 (below). The first word on the right
        is untouched type; the rest of the 1951 line was drawn by hand to
        restore <Syr>ܐ݇ܢܵܐ</Syr> (“I”).
      </Figure>

      <p>
        A few pages later, in John 19:23, the seamless tunic of Jesus is
        described as <em>“woven from the top throughout”</em>. The 1891 edition
        misprinted <Syr>ܙܩܝܼܪܬܵܐ</Syr> (“woven”) as <Syr>ܙܩܝܼܦܬܵܐ</Syr>{" "}
        (“crucified”), likely carried over from <em>“when they had crucified
        him”</em> at the opening of the same verse. In 1951, the curved loop of{" "}
        <em>Pē</em> was pared back and a dot added above it to make{" "}
        <em>Rēsh</em>. Similar handwork tucked a missing <em>Dālaṯ</em> into
        Matthew 5:40 and restored the dropped first letter of “idols” (
        <Syr>ܦܬܲܟ݂ܪܹ̈ܐ</Syr>) in the closing verse of 1 John.
      </p>

      <Figure
        src="/images/mosul-peshitta/reprint-john-19-23.png"
        alt="John 19:23 in the 1891 Mosul print above and the 1951 Beirut reprint below, showing Pē retouched by hand into Rēsh"
        width={1600}
        height={418}
      >
        John 19:23 in 1891 (above) and 1951 (below). In the second word from the
        left, <Syr>ܙܩܝܼܦܬܵܐ</Syr> was altered by hand in 1951 to{" "}
        <Syr>ܙܩܝܼܪܬܵܐ</Syr> (“woven”).
      </Figure>

      <p>
        The online edition adopts these 99 corrections while preserving a record
        of the 1891 readings. Misprints that the 1951 reprint left untouched
        remain as printed, such as Mark 14:72, which stands in the Mosul text
        with the verse number 62 (<Syr>ܣܒ</Syr>).
      </p>

      <Heading>Cross-checking 116,000 words</Heading>
      <p>
        Once all 27 books had been transcribed, two separate checks were run
        across the whole New Testament to catch slips that both readers might
        have shared.
      </p>
      <p>
        First, the bare consonants of our text were compared against an
        independent digital edition of the Syriac New Testament. That turned up
        13 misread letters across the entire volume, every one of them an{" "}
        <em>ʿĒ</em> (<Syr>ܥ</Syr>) or a <em>Yōḏ</em> (<Syr>ܝ</Syr>) taken for a
        look-alike. Second, we pulled out 590 words (outside Matthew) whose
        vowels or dots differed from how the same word was pointed everywhere
        else in the New Testament, enlarged them, and had fresh readers inspect
        them without seeing our text. Of those, 527 were genuinely printed that
        way, 52 were misread marks that were corrected, and 11 could reasonably
        be read either way.
      </p>
      <p>
        For the manual proofreading that comes after, a local review page shows
        the scanned column and the transcribed text side by side in the Mosul
        font, saving each edit as it is made. Matthew and the doubtful lines of
        Mark have been checked first; the remaining books are still being read
        through.
      </p>

      <Heading id="old-testament">The Old Testament</Heading>
      <p>
        The first two volumes, dated 1887 and 1888, were read on 22 December
        2026: 48 books on 1,393 pages, about 84,600 lines and 401,000 words. The
        method was the same as for the New Testament. Two readers worked without
        seeing each other’s text, one from the Mosul print and one from the
        Beirut reprint, and a third looked at both prints wherever they
        disagreed. The reading was done by Claude Opus 5.6. Its two readers
        differed in less than 1% of the letters and signs, and in about one
        letter in 750.
      </p>
      <p>
        The 1951 reprint had been retouched by hand here as well, and 454 of its
        corrections were followed. The books stand in the order of the Mosul
        edition, which includes Tobit, Judith, Wisdom, Sirach, the letters of
        Jeremiah and Baruch, and two books of Maccabees. The titles of the
        psalms, and the letters that mark the stanzas in Psalm 118 and in
        Lamentations, are shown above the verses as in the print.
      </p>
      <p>
        Fr. Uppani’s translation often numbers the verses of the Old Testament
        differently. There his text was given the numbers of the Mosul print, so
        that each verse stands beside its Syriac.
      </p>

      <Heading>Four Malayalam translations</Heading>
      <p>
        In Kerala, the East Syriac Peshitta is inseparable from the Malayalam
        translations made directly from it. Rather than publish the Syriac in
        isolation, four Malayalam texts were prepared to sit beside it verse by
        verse:
      </p>
      <ul className="list-disc pl-6 space-y-2.5 text-left">
        <li>
          <strong>Mani Kathanar (1940).</strong> Fr. Emmanuel Andumalil
          T.O.C.D. (Mani Kathanar, d. 1941) translated the complete New
          Testament from the Peshitta with commentary, printed at St. Joseph’s
          Press, Mannanam, between 1935 and 1940. All 1,100 pages of text were
          transcribed from the{" "}
          <Ext href="https://archive.org/details/1939-pshitha-malayalam-manikathanar">
            scan by Shiju Alex
          </Ext>{" "}
          on the Internet Archive. Conventional Malayalam OCR missed between 12%
          and 18% of letters on that 1930s typography, so the pages were cut
          into columns and read directly by Claude Opus instead. Two independent
          scans of the same leaf that appeared twice in the PDF came back
          identical across all 69 lines. The book’s older letterforms were kept,
          including the crossed-tail <span lang="ml">ൿ</span> used for the soft
          Syriac <em>Kāp</em> and the dot <em>reph</em> (
          <span lang="ml">ൎ</span>), while the commentary and marginal
          references were left out so the verses could align with the Syriac.
          Where the closing leaves of John are torn in the scanned copy, missing
          text is marked with […].
        </li>
        <li>
          <strong>Mani Kathanar, modern.</strong> The four Gospels of Mani
          Kathanar’s translation updated to today’s Malayalam, with about 290
          spelling errors corrected and proper nouns adjusted to match the
          Syriac.
        </li>
        <li>
          <strong>Koonammakkal (2017).</strong> Malpan Koonammakkal Thoma
          Kathanar’s translation of the Gospel of Mark (Beth Aprem Nazrani
          Dayra, Kuravilangad, 2017), transcribed page by page from scans.
        </li>
        <li>
          <strong>Fr. Uppani (1997).</strong> Fr. Mathew Uppani CMI’s complete
          Malayalam Bible translated from the Peshitta (Deepika Book House,
          Kottayam, 1997), the only one of the four that has the Old Testament
          as well. It was transcribed from scans and
          checked across multiple passes for misprints, verse numbering and
          consistent spellings of names.
        </li>
      </ul>
      <p>
        Translations do not always break verses at the same spots. Wherever a
        Malayalam translation joins two or three verses into one paragraph, the
        edition groups the matching Syriac verses together so the five texts
        stay in step down the chapter.
      </p>

      <Heading>Bringing the book to the screen</Heading>
      <p>
        Each of the 75 books has a page for every chapter, 1,335 in all, at{" "}
        <Link href="/peshitta">hudra.day/peshitta</Link>. The Syriac opens in{" "}
        <Link href="/articles/east-syriac-mosul">East Syriac Mosul</Link>, with
        eight other Syriac typefaces available, including Adiabene, Malankara
        and Estrangela, along with controls for font size and line spacing. A
        switch hides the vowels for readers who prefer unpointed script, while a
        vowel-less copy of the Syriac remains on every chapter page so searches
        without vowels still find the passage.
      </p>
      <p>
        Any combination of the Malayalam translations can be turned on beneath
        each Syriac verse, sharing one font menu and size setting. Mani
        Kathanar’s 1940 text can be viewed either with its original dot{" "}
        <em>reph</em> or with modern <span lang="ml">ർ</span>. For uninterrupted
        Syriac reading, reading mode hides the site navigation and sets one
        verse to a line; tapping a verse opens its translations below it.
      </p>
      <p>
        Above the translations, a Malabar reading gives the sound of each
        verse: the Syriac written out in Malayalam script, with a Latin
        transliteration beneath it, as it is read according to the Malabar
        tradition. The soft <em>Kāp</em> is marked with a line under{" "}
        <span lang="ml">ക</span>. This is still a work in progress. So far
        Matthew 1–10 has been proofread and is online, and further chapters
        will be added as they are checked. It can be turned off with the same
        switches as the translations.
      </p>
      <p>
        Audio recordings have also begun to join the text on the chapter pages.
        The first set brought Matthew 1–8 read by Malpan Koonammakkal Thoma
        Kathanar (courtesy of Beth Aprem Nasrani Dayra), followed by liturgical
        Gospel and Epistle readings by Syro-Malabar clergy courtesy of the
        Aramaic Project and the Nasrani Foundation. More recordings are being
        added as they become available.
      </p>

      <Heading>An edition still under review</Heading>
      <p>
        Outside Matthew and the flagged lines of Mark, human proofreading of
        both the Syriac and the Malayalam translations is still in progress, and
        in the Old Testament it has not begun yet, so small errors remain.
        Anyone reading a chapter can help fix them: select
        the words in question, or tap a verse number, and send a short report
        with no account required. Corrections go back into the source files and
        flow out to the site.
      </p>
      <p>
        The whole Bible can be read at{" "}
        <Link href="/peshitta">hudra.day/peshitta</Link>. The companion piece on
        the typeface is at{" "}
        <Link href="/articles/east-syriac-mosul">
          East Syriac Mosul: A Font Based on the Mosul Peshitta
        </Link>
        .
      </p>

      <p className="not-prose mt-10 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-700">
        <strong>NB:</strong> an earlier version of this note said that Claude
        Opus 5.5 was no longer able to repeat this process. Opus 5.6 can read
        Syriac well now, and the whole Old Testament was read with it. Anyone
        who wants to try this workflow on another printed book should use that
        model.
      </p>
    </>
  );
}
