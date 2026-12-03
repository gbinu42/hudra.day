/**
 * East Syriac Mosul: a font based on the type of the Mosul Peshitta
 * (Dominican Press, 1887-1891).
 */

import Image from "next/image";
import type { ReactNode } from "react";
import MosulPlayground from "@/components/articles/MosulPlayground";

const DOWNLOADS = [
  {
    name: "East Syriac Mosul",
    note: "with the white lines between the letters",
    href: "/fonts/EastSyriacMosul-Regular.ttf",
  },
  {
    name: "East Syriac Mosul Joined",
    note: "without the lines",
    href: "/fonts/EastSyriacMosulJoined-Regular.ttf",
  },
];

const SAMPLES = [
  { name: "East Syriac Mosul", className: "font-east-syriac-mosul" },
  {
    name: "East Syriac Mosul Joined",
    className: "font-east-syriac-mosul-joined",
  },
];

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="not-prose text-xl font-semibold font-[family-name:var(--font-lora)] text-slate-700 mt-10 mb-6">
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
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`not-prose my-10 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="rounded-lg border border-slate-200 w-full h-auto"
      />
      <figcaption className="mt-3 text-xs leading-relaxed text-left text-muted-foreground font-sans">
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

export default function EastSyriacMosul() {
  return (
    <>
      <p>
        If you have ever opened the Peshitta that the Dominican Fathers printed
        at Mosul between 1887 and 1891, you will remember its letters. They were
        made specially for that Bible, and now, 135 years later, you can type
        with them on your own computer.
      </p>
      <p>
        The font is called East Syriac Mosul, and it is free. This article
        explains how it was made. You can try it and download it at the end of
        the page.
      </p>

      <Figure
        src="/images/mosul/john-1891.jpg"
        alt="First page of the Gospel of John in the Syriac New Testament printed at Mosul in 1891"
        width={1288}
        height={2000}
        className="max-w-md mx-auto"
        priority
      >
        The first page of the Gospel of John in the Mosul New Testament, 1891.
        Copy of Princeton Theological Seminary, from the{" "}
        <a
          href="https://archive.org/details/bibliasacrajuxta03unse"
          target="_blank"
          rel="noopener noreferrer"
        >
          Internet Archive
        </a>
        .
      </Figure>

      <Heading>The Mosul type</Heading>
      <p>
        The Dominicans already had a Syriac type when they started work on the
        Bible, but according to Sebastian Brock it was “not considered beautiful
        enough”. A new one was made, based on the calligraphy of Abraham
        Shekwana, a priest from Alqosh. The press was confiscated by the Ottoman
        government in 1914 and was never given back to the Dominicans.
      </p>
      <p>
        According to the guide to the Meltho fonts, most East Syriac computer
        fonts go back to a different type, made by the Drugulin firm in Leipzig
        around 1880. East Syriac Adiabene, the font used on this website, is one
        of them. It is a good font, but it looks quite different from the Mosul
        books, and I wanted one that looks like them.
      </p>

      <Heading>How the font was made</Heading>
      <p>
        The font is based on scans of the New Testament, the volume printed in
        1891. The first step was to find each letter on the pages, about 470,000
        letters in total. The printing is uneven, with too much ink in some
        places and too little in others, so the same letter looks slightly
        different each time. To get the actual shape, the clearest examples of
        each letter, up to 160 of them, were combined into an average.
      </p>

      <Figure
        src="/images/mosul/semkath.jpg"
        alt="Semkath three times: a single print, the average of many prints, and the outline drawn over it"
        width={1608}
        height={520}
      >
        The letter Semkath as printed in one place, the average of 160 prints,
        and the outline used in the font.
      </Figure>

      <p>
        The first version of the font was made from these averages. It was close
        to the print, but I was not happy with how it looked. I tried sharp
        corners, then rounded corners, and then letters drawn as strokes, but it
        still did not look right. So I went through all the letters myself, with
        each one laid over the print, and corrected the outlines by hand. There
        were 97 shapes to do, since most letters change their form depending on
        their place in the word, and the vowels and dots have to be drawn as
        well.
      </p>

      <Figure
        src="/images/mosul/print-and-font.png"
        alt="Three lines from the first chapter of John, each shown in the print of 1891 and in the new font"
        width={1600}
        height={997}
      >
        Parts of John 1:1-3 in the 1891 print (black) and in the font (red).
      </Figure>

      <Heading>Vowels and other details</Heading>
      <p>
        When I compared the font with the book again, I noticed that the zqapha
        (the long a) is not the same on every letter. On Yodh it is slanted and
        low, while on Lamadh it is almost upright. The reason is that the
        letters were cast together with their vowels, so each letter has its own
        zqapha. I had the vowels and dots measured on all the pages, and the
        font now places them the way the book does.
      </p>

      <Figure
        src="/images/mosul/long-a.png"
        alt="Yodh, Dalath, Mim, He, Semkath and Lamadh with the long a, in print and in the font"
        width={1600}
        height={635}
      >
        Zqapha on Yodh, Dalath, Mim, He, Semkath and Lamadh, in the print (above)
        and in the font (below).
      </Figure>

      <p>
        There is also a second form of Taw, which appears only now and then: 343
        times in the whole New Testament, out of about 24,000. I could not find
        any rule for when it is used. Two examples are in the Lord’s Prayer, in
        the words for “kingdom” and “glory”. The font includes this form, but it
        has to be turned on (it is stylistic set 1).
      </p>

      <Figure
        src="/images/mosul/second-taw.png"
        alt="The Syriac words for kingdom and glory with the second form of Taw, in print and in the font"
        width={1600}
        height={455}
      >
        The words for “kingdom” (right) and “and glory” (left) in Matthew 6:13,
        in the print (above) and in the font (below). The Taw before the last
        Alap is the second form.
      </Figure>

      <p>
        In the print, there is a thin white line between letters that are joined,
        because each letter was a separate piece of metal. I kept these lines in
        the font to give it the same feel as the print, and made a second version
        without them. Many of the square dots look round in the book, but that is
        only because of the printing, so they are square in the font.
      </p>

      <div className="not-prose my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SAMPLES.map((sample) => (
          <div
            key={sample.name}
            className="rounded-lg border border-slate-200 bg-[#faf7f0] px-4 pt-6 pb-4 text-center"
          >
            <div
              dir="rtl"
              lang="syc"
              className={`${sample.className} text-[5.5rem] leading-[1.5] text-slate-800`}
              style={{ fontWeight: 400, fontSynthesis: "none" }}
            >
              ܡܸܠܬ݂ܵܐ
            </div>
            <p className="mt-2 text-xs text-muted-foreground font-sans">
              {sample.name}
            </p>
          </div>
        ))}
      </div>

      <p>
        At the end, all the words of the New Testament were tested in the font to
        find places where the vowels touch each other or the next letter, and the
        spacing was adjusted there.
      </p>
      <p>
        The font was made with the help of Claude Opus 5.5, an AI model.
      </p>

      <Heading>Try the font</Heading>
      <p>
        You can type or paste your own text here. If you do not have a Syriac
        keyboard, use the keys below the text. East Syriac Adiabene is also in
        the list, so that you can compare the two.
      </p>
      <MosulPlayground />

      <Heading>Download</Heading>
      <ul className="list-disc pl-6 space-y-1 text-left">
        {DOWNLOADS.map((font) => (
          <li key={font.href}>
            <a href={font.href} download>
              {font.name}
            </a>{" "}
            (TTF), {font.note}
          </li>
        ))}
      </ul>
      <p>
        The fonts are free to use, share and modify under the{" "}
        <a href="/fonts/EastSyriacMosul-OFL.txt">SIL Open Font License</a>. They
        cannot be sold on their own, and copies and modified versions must keep
        the same licence. I have not tested them on Windows yet.
      </p>

      <Heading>Sources</Heading>
      <ul className="list-disc pl-6 space-y-1 text-left hyphens-none">
        <li>
          Sebastian P. Brock, introduction to{" "}
          <Ext href="https://api.pageplace.de/preview/DT0400.9781463223915_A38591878/preview-9781463223915_A38591878.pdf">
            <em>The Syriac Bible According to the Mosul Edition</em>
          </Ext>{" "}
          (Gorgias Press, 2010)
        </li>
        <li>
          Tijmen C. Baarda,{" "}
          <Ext href="https://books.openedition.org/efr/46547?lang=en">
            “Dominican-Iraqi scholarship and the Syro-Chaldean seminary of
            Mosul”
          </Ext>{" "}
          (École française de Rome, 2022)
        </li>
        <li>
          <Ext href="https://help.keyman.com/keyboard/syriac_arabic/1.2/melthoguide.pdf">
            Guide to the Meltho fonts
          </Ext>{" "}
          (Beth Mardutho)
        </li>
      </ul>
    </>
  );
}
