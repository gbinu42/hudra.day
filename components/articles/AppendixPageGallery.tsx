"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const appendixPages = [
  {
    src: "/images/mannanam-festal-breviary-appendix.jpg",
    width: 652,
    height: 1024,
    ordinal: "first",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-2.jpg",
    width: 630,
    height: 1024,
    ordinal: "second",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-3.jpg",
    width: 640,
    height: 1024,
    ordinal: "third",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-4.jpg",
    width: 628,
    height: 1024,
    ordinal: "fourth",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-5.jpg",
    width: 626,
    height: 1024,
    ordinal: "fifth",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-6.jpg",
    width: 630,
    height: 1024,
    ordinal: "sixth",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-7.jpg",
    width: 637,
    height: 1024,
    ordinal: "seventh",
  },
  {
    src: "/images/mannanam-festal-breviary-appendix-8.jpg",
    width: 593,
    height: 1024,
    ordinal: "eighth",
  },
] as const;

function PageThumbnails({
  pageIndex,
  onSelect,
  className,
}: {
  pageIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      {appendixPages.map((item, index) => {
        const selected = index === pageIndex;
        return (
          <button
            key={item.src}
            type="button"
            onClick={() => onSelect(index)}
            aria-current={selected ? "true" : undefined}
            aria-label={`Show the ${item.ordinal} page`}
            className={`flex w-16 shrink-0 flex-col items-center gap-1 rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              selected
                ? "bg-white shadow-sm ring-1 ring-primary"
                : "hover:bg-white/70"
            }`}
          >
            <Image
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
              className="h-auto w-full rounded-sm border border-slate-200"
            />
            <span className="text-[11px] leading-none text-slate-500 font-sans">
              {index + 1}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function AppendixPageGallery() {
  const [pageIndex, setPageIndex] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const didChangePage = useRef(false);
  const page = appendixPages[pageIndex];

  useEffect(() => {
    if (!didChangePage.current) {
      didChangePage.current = true;
      return;
    }
    pageRef.current?.scrollIntoView({ block: "start" });
  }, [pageIndex]);

  const showPrevious = () => setPageIndex((index) => Math.max(0, index - 1));
  const showNext = () =>
    setPageIndex((index) => Math.min(appendixPages.length - 1, index + 1));

  const sideButtonClass =
    "sticky top-24 flex size-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-md hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-30";

  return (
    <figure
      dir="rtl"
      className="not-prose my-8 rounded-lg border border-slate-200 bg-slate-100 shadow-sm max-sm:-mx-8"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showNext();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showPrevious();
        }
      }}
    >
      <div className="rounded-t-lg border-b border-slate-200 bg-white px-3 py-1.5 text-center font-sans text-sm text-slate-600">
        <p dir="ltr" className="m-0">
          The {page.ordinal} page ({pageIndex + 1} of {appendixPages.length})
        </p>
      </div>
      <div
        ref={pageRef}
        className="relative scroll-mt-20 bg-slate-200/60 px-12 py-3"
      >
        <Image
          src={page.src}
          alt={`The ${page.ordinal} page of the appendix to the Mannanam festal breviary, listing the qale`}
          width={page.width}
          height={page.height}
          className="mx-auto h-auto w-full rounded-sm border border-slate-300 bg-white shadow-sm"
          priority={pageIndex === 0}
        />
        <div className="absolute inset-y-0 right-1.5 flex w-10 justify-center">
          <button
            type="button"
            onClick={showPrevious}
            disabled={pageIndex === 0}
            className={sideButtonClass}
            aria-label="Previous page"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="absolute inset-y-0 left-1.5 flex w-10 justify-center">
          <button
            type="button"
            onClick={showNext}
            disabled={pageIndex === appendixPages.length - 1}
            className={sideButtonClass}
            aria-label="Next page"
          >
            <ChevronLeft className="size-5" />
          </button>
        </div>
      </div>
      <PageThumbnails
        pageIndex={pageIndex}
        onSelect={setPageIndex}
        className="flex justify-start gap-2 overflow-x-auto border-t border-slate-200 bg-slate-50 p-2"
      />
      <figcaption
        dir="ltr"
        className="rounded-b-lg border-t border-slate-200 bg-white px-3 py-2 text-center text-sm text-slate-500 font-sans"
      >
        The appendix to the Mannanam breviary for the feasts, from the copy at
        Bonn.
      </figcaption>
    </figure>
  );
}
