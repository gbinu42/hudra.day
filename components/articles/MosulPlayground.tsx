"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Check, Copy, Delete, Keyboard, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  ALPHABET,
  JOHN,
  LORDS_PRAYER,
} from "@/components/articles/eastSyriacMosulTexts";
import { cn } from "@/lib/utils";

const FONTS = [
  { key: "mosul", name: "Mosul", className: "font-east-syriac-mosul" },
  {
    key: "joined",
    name: "Mosul Joined",
    className: "font-east-syriac-mosul-joined",
  },
  {
    key: "adiabene",
    name: "Adiabene",
    className: "font-east-syriac-adiabene",
  },
] as const;

const TEXTS = [
  { name: "Lord’s Prayer", text: LORDS_PRAYER.join("\n") },
  { name: "John 1:1-5", text: JOHN.join("\n") },
  { name: "Alphabet", text: ALPHABET.join("\n") },
];

const LETTERS: [string, string][] = [
  ["ܐ", "Ālap"],
  ["ܒ", "Bēṯ"],
  ["ܓ", "Gāmal"],
  ["ܕ", "Dālaṯ"],
  ["ܗ", "Hē"],
  ["ܘ", "Wāw"],
  ["ܙ", "Zain"],
  ["ܚ", "Ḥēṯ"],
  ["ܛ", "Ṭēṯ"],
  ["ܝ", "Yōḏ"],
  ["ܟ", "Kāp"],
  ["ܠ", "Lāmaḏ"],
  ["ܡ", "Mīm"],
  ["ܢ", "Nūn"],
  ["ܣ", "Semkaṯ"],
  ["ܥ", "ʿĒ"],
  ["ܦ", "Pē"],
  ["ܨ", "Ṣāḏē"],
  ["ܩ", "Qōp"],
  ["ܪ", "Rēsh"],
  ["ܫ", "Shīn"],
  ["ܬ", "Tāw"],
];

const POINTS: [string, string][] = [
  ["ܲ", "Pthaha, short a"],
  ["ܵ", "Zqapa, long a"],
  ["ܸ", "Zlama pshiqa, short e"],
  ["ܹ", "Zlama qashya, long e"],
  ["ܼ", "Hbasa or Rwasa, i or u"],
  ["ܿ", "Rwaha, o"],
  ["݁", "Qushshaya, hard"],
  ["݂", "Rukkakha, soft"],
  ["̈", "Seyame, plural"],
  ["̇", "Dot above"],
  ["̣", "Dot below"],
  ["̤", "Two dots below"],
  ["݇", "Line above"],
  ["݈", "Line below"],
];

const SIGNS: [string, string][] = [
  [".", "Full stop"],
  [":", "Colon"],
  ["܀", "End of paragraph"],
  ["ـ", "Joining stroke"],
];

/** Adiabene is a smaller letter: at this factor its lines are as long */
const ADIABENE_SIZE = 1.44;

const BASE_FEATURES =
  '"liga" 1, "clig" 1, "calt" 1, "ccmp" 1, "locl" 1, "mark" 1, "mkmk" 1';

/** Keeps the cursor in the text when a button is pressed */
const keepFocus = (e: React.MouseEvent) => e.preventDefault();

function Key({
  label,
  onPress,
  className,
  children,
}: {
  label: string;
  onPress: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={keepFocus}
      onClick={onPress}
      className={cn(
        "flex h-11 cursor-pointer touch-manipulation select-none items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 transition-colors hover:border-primary/40 hover:bg-slate-50 active:bg-slate-100",
        className
      )}
    >
      {children}
    </button>
  );
}

export default function MosulPlayground() {
  const [text, setText] = useState(TEXTS[0].text);
  const [font, setFont] = useState<(typeof FONTS)[number]["key"]>("mosul");
  const [size, setSize] = useState(32);
  const [secondTaw, setSecondTaw] = useState(false);
  const [crossedLamadh, setCrossedLamadh] = useState(false);
  const [keysShown, setKeysShown] = useState(true);
  const [copied, setCopied] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  /** Until the text has had the cursor, keys write at its end */
  const visited = useRef(false);

  const isMosul = font !== "adiabene";
  const fontClass = FONTS.find((f) => f.key === font)!.className;
  const keyFont =
    font === "joined" ? "font-east-syriac-mosul-joined" : "font-east-syriac-mosul";

  const style: CSSProperties = {
    fontSize: isMosul ? size : Math.round(size * ADIABENE_SIZE),
    fontWeight: 400,
    fontSynthesis: "none",
    ...(isMosul && {
      fontFeatureSettings: `${BASE_FEATURES}, "ss01" ${secondTaw ? 1 : 0}, "dlig" ${crossedLamadh ? 1 : 0}`,
    }),
  };

  /** The field is always as high as its text */
  const fit = useCallback(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(fit, [fit, text, font, size, secondTaw, crossedLamadh]);

  useEffect(() => {
    if (window.innerWidth < 640) setSize(25);
  }, []);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      fit();
    });
    observer.observe(el);
    document.fonts.addEventListener("loadingdone", fit);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [fit]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  /** Replaces the selection, or the sign before the cursor when `back` is set */
  const edit = (insert: string, back = false) => {
    const el = area.current;
    if (!el) return;
    let start = visited.current ? el.selectionStart : el.value.length;
    const end = visited.current ? el.selectionEnd : el.value.length;
    if (back && start === end) start = Math.max(0, start - 1);
    el.focus({ preventScroll: true });
    el.setRangeText(insert, start, end, "end");
    setText(el.value);
  };

  const replaceText = (next: string) => {
    visited.current = false;
    setText(next);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text.replaceAll("\u00a0", " "));
      setCopied(true);
    } catch {
      area.current?.select();
    }
  };

  return (
    <div className="not-prose my-8 overflow-hidden rounded-lg border border-slate-200 text-left font-sans hyphens-none">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <ToggleGroup
          type="single"
          size="sm"
          value={font}
          onValueChange={(value) => value && setFont(value as typeof font)}
          aria-label="Font"
        >
          {FONTS.map((f) => (
            <ToggleGroupItem key={f.key} value={f.key} className="text-xs">
              {f.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="flex min-w-40 flex-1 items-center gap-3 text-xs text-muted-foreground">
          <span>Size</span>
          <Slider
            min={16}
            max={96}
            step={1}
            value={[size]}
            onValueChange={([value]) => setSize(value)}
            aria-label="Size"
          />
          <span className="w-6 text-right tabular-nums">{size}</span>
        </div>
      </div>

      <textarea
        ref={area}
        dir="rtl"
        lang="syc"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => {
          visited.current = true;
        }}
        inputMode={keysShown ? "none" : undefined}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        aria-label="Syriac text to try the font with"
        placeholder="ܟܬܘܒ"
        className={cn(
          fontClass,
          "block min-h-40 w-full resize-none overflow-hidden border-0 bg-[#faf7f0] px-5 py-5 leading-[1.6] text-slate-800 outline-none placeholder:text-slate-300 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30 sm:px-8"
        )}
        style={style}
      />

      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3">
        {TEXTS.map((sample) => (
          <Button
            key={sample.name}
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => replaceText(sample.text)}
          >
            {sample.name}
          </Button>
        ))}
        <span className="grow" />
        <Button
          variant="ghost"
          size="sm"
          className="text-xs"
          onClick={() => {
            replaceText("");
            area.current?.focus({ preventScroll: true });
          }}
        >
          <X /> Clear
        </Button>
        <Button variant="ghost" size="sm" className="text-xs" onClick={copy}>
          {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs"
          aria-expanded={keysShown}
          onClick={() => setKeysShown(!keysShown)}
        >
          <Keyboard /> {keysShown ? "Hide keys" : "Show keys"}
        </Button>
      </div>

      {keysShown && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
          <div
            dir="rtl"
            className={cn(
              keyFont,
              "grid grid-cols-8 gap-1 text-[1.5rem] leading-none sm:grid-cols-11 sm:text-[1.7rem]"
            )}
          >
            {LETTERS.map(([char, label]) => (
              <Key key={label} label={label} onPress={() => edit(char)}>
                {char}
              </Key>
            ))}
          </div>
          <div
            dir="rtl"
            className={cn(
              keyFont,
              "mt-2 grid grid-cols-7 gap-1 text-[1.5rem] leading-none sm:text-[1.7rem]"
            )}
          >
            {POINTS.map(([char, label]) => (
              <Key key={label} label={label} onPress={() => edit(char)}>
                {"◌" + char}
              </Key>
            ))}
          </div>
          <div dir="rtl" className="mt-2 grid grid-cols-4 gap-1 sm:grid-cols-11">
            {SIGNS.map(([char, label]) => (
              <Key
                key={label}
                label={label}
                onPress={() => edit(char)}
                className={cn(keyFont, "text-[1.7rem] leading-none")}
              >
                {char}
              </Key>
            ))}
            <Key
              label="Space"
              onPress={() => edit(" ")}
              className="col-span-2 text-xs sm:col-span-5"
            >
              Space
            </Key>
            <Key label="New line" onPress={() => edit("\n")}>
              ↵
            </Key>
            <Key label="Delete" onPress={() => edit("", true)}>
              <Delete className="size-4 rotate-180" />
            </Key>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-[var(--primary)]"
            checked={secondTaw}
            disabled={!isMosul}
            onChange={(e) => setSecondTaw(e.target.checked)}
          />
          Second form of Tāw
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-[var(--primary)]"
            checked={crossedLamadh}
            disabled={!isMosul}
            onChange={(e) => setCrossedLamadh(e.target.checked)}
          />
          Lāmaḏ and Ālap crossed
        </label>
      </div>
    </div>
  );
}
