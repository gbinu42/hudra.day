import type { CSSProperties } from "react";
import { Charis_SIL, EB_Garamond, Gentium_Book_Plus, Lora } from "next/font/google";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

/** Lora has no ṯ, ḏ, ḵ or ʿ, which the Syriac names need. Charis is close to it, and is used only for such letters. */
const charis = Charis_SIL({
  weight: "400",
  subsets: ["latin-ext"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const [loraName, ...loraFallback] = lora.style.fontFamily.split(",");
const loraWithSyriacLetters = {
  "--font-lora": [loraName, charis.style.fontFamily, ...loraFallback].join(","),
} as CSSProperties;

const gentium = Gentium_Book_Plus({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-gentium",
  display: "swap",
});

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${ebGaramond.variable} ${lora.variable} ${gentium.variable}`}
      style={loraWithSyriacLetters}
    >
      {children}
    </div>
  );
}
