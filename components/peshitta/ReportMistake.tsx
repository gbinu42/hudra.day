"use client";

import { useEffect, useRef, useState } from "react";
import { Flag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Column } from "@/lib/peshitta-fonts";
import { cn } from "@/lib/utils";

/** What is reported: the verse in one of the texts, and its words or some of them */
export type Mistake = {
  path: string;
  place: string;
  column: Column;
  words: string;
  className: string;
};

/**
 * The button that comes up when words of a verse are selected, with the mouse or by a long press.
 * A verse is an element with data-verse; `find` says what it is.
 */
export function ReportSelection({
  find,
  onReport,
}: {
  find: (verse: HTMLElement) => Omit<Mistake, "words"> | undefined;
  onReport: (mistake: Mistake) => void;
}) {
  const [at, setAt] = useState<{
    mistake: Mistake;
    x: number;
    y: number;
    touch: boolean;
  }>();
  const latest = useRef(find);
  useEffect(() => {
    latest.current = find;
  });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const read = () => {
      const selection = window.getSelection();
      if (!selection?.rangeCount || selection.isCollapsed)
        return setAt(undefined);
      const range = selection.getRangeAt(0).cloneRange();
      const start = range.startContainer;
      const verse = (
        start instanceof Element ? start : start.parentElement
      )?.closest<HTMLElement>("[data-verse]");
      // only the words of the verse in which the selection begins
      if (verse && !verse.contains(range.endContainer))
        range.setEnd(verse, verse.childNodes.length);
      // whole words: a selection easily leaves out a vowel
      const { startContainer: first, endContainer: last } = range;
      if (first instanceof Text) {
        let i = range.startOffset;
        while (i > 0 && /\S/.test(first.data[i - 1])) i--;
        range.setStart(first, i);
      }
      if (last instanceof Text && verse?.contains(last)) {
        let i = range.endOffset;
        while (
          i > 0 &&
          i < last.length &&
          /\S/.test(last.data[i - 1]) &&
          /\S/.test(last.data[i])
        )
          i++;
        range.setEnd(last, i);
      }
      const words = range.toString().replace(/\s+/g, " ").trim();
      const found = verse && words && latest.current(verse);
      if (!found) return setAt(undefined);
      const box = range.getBoundingClientRect();
      setAt({
        mistake: { ...found, words },
        x: Math.min(Math.max(box.left + box.width / 2, 90), innerWidth - 90),
        // below the words, or above them at the foot of the window
        y:
          box.bottom + 48 < innerHeight
            ? box.bottom + 8
            : Math.max(box.top - 40, innerHeight / 2),
        touch: matchMedia("(pointer: coarse)").matches,
      });
    };
    // A touch on the button ends the selection before the click comes, so the button stays a moment longer
    const later = () => {
      clearTimeout(timer);
      timer = setTimeout(read, 300);
    };
    document.addEventListener("selectionchange", later);
    window.addEventListener("scroll", later, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("selectionchange", later);
      window.removeEventListener("scroll", later);
    };
  }, []);

  if (!at) return null;
  return (
    <Button
      type="button"
      size="sm"
      // on phones at the foot of the window, clear of the device's own menu and handles
      className={cn(
        "fixed z-40 -translate-x-1/2 select-none shadow-lg",
        at.touch &&
          "bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 h-11 px-5",
      )}
      style={at.touch ? undefined : { left: at.x, top: at.y }}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => {
        onReport(at.mistake);
        window.getSelection()?.removeAllRanges();
        setAt(undefined);
      }}
    >
      <Flag aria-hidden />
      Report a mistake
    </Button>
  );
}

/** The form; `mistake` opens it */
export function ReportDialog({
  mistake,
  onClose,
}: {
  mistake?: Mistake;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!mistake} onOpenChange={(open) => !open && onClose()}>
      {mistake && (
        <DialogContent
          className="max-h-[90dvh] overflow-y-auto outline-none"
          // no keyboard over the form before the reader wants to write
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
        >
          <ReportForm mistake={mistake} onClose={onClose} />
        </DialogContent>
      )}
    </Dialog>
  );
}

function ReportForm({
  mistake,
  onClose,
}: {
  mistake: Mistake;
  onClose: () => void;
}) {
  const [id] = useState(() =>
    Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join(""),
  );
  const syriac = mistake.column === "s";
  const [correction, setCorrection] = useState(mistake.words);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"" | "sending" | "failed">("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      // Firebase is large and is loaded only now
      const { reportService } = await import("@/lib/report-services");
      await reportService.send(id, {
        path: mistake.path,
        place: mistake.place,
        column: mistake.column,
        text: mistake.words,
        correction,
        note,
        name,
      });
      toast.success("Thank you. The mistake has been reported.");
      onClose();
    } catch (error) {
      console.error("Report not sent:", error);
      setState("failed");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <DialogHeader className="text-left">
        <DialogTitle>Report a mistake</DialogTitle>
        <DialogDescription>{mistake.place}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="report-correction">
          Correct the text here, if you can
        </Label>
        <Textarea
          id="report-correction"
          value={correction}
          onChange={(e) => setCorrection(e.target.value)}
          maxLength={3000}
          lang={syriac ? "syc" : "ml"}
          dir={syriac ? "rtl" : "ltr"}
          spellCheck={false}
          className={cn(
            mistake.className,
            "max-h-60",
            syriac
              ? "text-2xl leading-relaxed md:text-2xl"
              : "text-base leading-relaxed md:text-base",
          )}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="report-note">What is wrong? (optional)</Label>
        <Textarea
          id="report-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={1000}
          className="min-h-12 text-base md:text-base"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="report-name">Your name or email (optional)</Label>
        <Input
          id="report-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          className="text-base md:text-base"
        />
      </div>
      {state === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          The report could not be sent. Please check your connection and try
          again.
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Send"}
        </Button>
      </div>
    </form>
  );
}
