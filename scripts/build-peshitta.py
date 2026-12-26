"""Builds data/peshitta/<book>.json, the text of hudra.day/peshitta, from the transcriptions. Run it again after correcting them:

    ../../claude/es-ocr/.venv/bin/python scripts/build-peshitta.py

Sources (next to this repository, not part of it):
  claude/es-ocr               Mosul Peshitta, vols. 1-2 (1887, 1888: Old Testament) and 3 (1891: New Testament): the proofreader's text of a line
                              where there is one, else the readers' text
  claude/andumalil-peshitta   Fr. Emmanuel Andumalil (Mani Kathanar), New Testament, Mannanam 1935-1940
  claude/mani-kathanar-modern The same in modern Malayalam, the four Gospels only
  claude/nasrani-mark         Fr. Thomas Koonammakkal, Gospel of Mark, Kuravilangad 2017
  claude/uppani-peshitta      Fr. Mathew Uppani CMI, the whole Bible from the Syriac, Deepika Book House, Kottayam
  claude/mannanam-old-testament  books of the Old Testament from the Peshitta, printed at Mannanam (OLD_MALAYALAM): Fr. Charles T.O.C.D., Psalms, 1940; the translators
                              of the T.O.C.D., Joshua, 1942, and Obadiah, Jonah, Nahum, Habakkuk and Malachi, 1950; Mani Kathanar, proverbs in verse, 1921
                              (only those that follow the Peshitta and not the Vulgate)
  claude/learn-east-syriac    the Malabar reading of the Syriac (Malayalam and Latin letters), for the chapters in READINGS, proofread
  claude/english-peshitta     English translations of the Peshitta (ENGLISH), with the verse numbers of the Mosul print: Lamsa, the whole Bible (used by permission);
                              Murdock and Etheridge, New Testament; Norton, letters of Paul, James, 1 Peter, 1 John; Oliver, Psalms; Charles, Letter of Baruch
                              (these in the public domain); Younan, the Gospels and Acts 1-16 (free to use)

One line of a file is one row of the page: {"s": [...], "a": [...], ...}, the letters as in lib/peshitta-texts.ts, each a list of [first verse, last verse, text].
In "r" (the Malabar reading) the text is the Malayalam reading, a line break, and the Latin reading.
Verses stand in one row when a translation joins them in one paragraph.
In the Old Testament there are only "s", "u" and "l", with "f" and "o" in the Psalms, "v" in the Proverbs, "t" in Joshua and five of the prophets, and "c" in the Letter of Baruch.
In "v" the text is one poem of four lines or more, with an empty line between them. A verse that the Mosul print lacks is a row without "s". A row may have "h", what the Mosul print has above the verse: the title of a psalm, a stanza letter.
Uppani's verses carry the numbers of the Mosul print there, also where his own differ (RENUMBER).
"""

import gzip
import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
WORK = SITE.parent.parent / "claude"
OUT = SITE / "data/peshitta"
sys.path[:0] = [str(WORK / "es-ocr/review"), str(WORK / "es-ocr/src")]
import proof  # noqa: E402
from doubts import number  # noqa: E402
from syriac import skeleton, syriac_number  # noqa: E402

VALUE = {skeleton(syriac_number(n)): n for n in range(1, 100)} | {"ܢܢ": 50, "ܟܟ": 20}
PRINTED = {("Mark", 14, 71): 62, ("Acts", 8, 36): 38}      # (book, chapter, verse before): the number printed next
MISPRINT = {("Mark", 14, 71): 72}                          # what it should be (Acts 8:37 is not in the Peshitta)
JOINED = {("romans", 9, 1): [1, 2]}        # the paragraph has no number; the next one is 3, 4
# misprints of 1940 that readers reported, corrected on the site only: the transcription keeps what is printed
MISPRINTS = {("matthew", 1, 1): ("പുത്രാനയ", "പുത്രനായ")}
TORN = {("john", 20): [11, 11, "[…]"]}      # lost with the foot of the leaf
ONE = {"Philemon", "2 John", "3 John", "Jude"}
ENGLISH = dict(l="lamsa", d="murdock", e="etheridge", n="norton", o="oliver", c="charles", y="younan")
OLD_MALAYALAM = dict(f=["psalms"], t=["joshua", "obadiah", "jonah", "nahum", "habakkuk", "malachi"], v=["proverbs"])
READINGS = {"matthew": range(1, 11)}       # chapters of the Malabar reading that the user has proofread


# ------------------------------------------------------------------ Old Testament (volumes 1 and 2)
OLD = dict(zip([b for b in proof.BOOKS if proof.VOL[b] != "3"], """genesis exodus leviticus numbers deuteronomy joshua judges ruth 1samuel 2samuel
    1kings 2kings 1chronicles 2chronicles ezra nehemiah tobit judith esther job psalms proverbs ecclesiastes song wisdom sirach isaiah jeremiah
    lamentations letter-of-jeremiah letter-of-baruch 2letter-of-baruch ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah
    haggai zechariah malachi 1maccabees 2maccabees""".split(), strict=True))
UPPANI = {"letter-of-jeremiah": "letter-jeremiah", "letter-of-baruch": "baruch", "2letter-of-baruch": "2baruch"}      # its names in claude/uppani-peshitta
NUMBERS = {skeleton(syriac_number(n)): n for n in range(1, 200)} | {"ܢܢ": 50, "ܟܟ": 20}
# (book, chapter, verse before, printed number): the right number. Only where the printed one breaks the order
WRONG = {("2 Kings", 17, 26, 26): 27, ("2 Chronicles", 29, 23, 23): 24, ("Esther", 5, 5, 5): 6, ("Esther", 6, 4, 6): 5, ("Esther", 6, 5, 5): 6,
         ("Psalms", 118, 129, None): 130, ("Wisdom", 9, 5, 4): 6, ("Sirach", 40, 3, 3): 4, ("Jeremiah", 43, 9, 8): 10,
         ("Second Letter of Baruch", 1, 12, 33): 13}
# numbers with a stray point, which are not taken for numbers otherwise
POINTED = {("Genesis", 43, 24), ("Genesis", 48, 11), ("Exodus", 6, 2), ("1 Samuel", 22, 6), ("Judith", 13, 20), ("Psalms", 89, 31), ("Psalms", 107, 31),
           ("Psalms", 118, 151), ("Psalms", 118, 171), ("Jeremiah", 32, 19), ("Jeremiah", 50, 22), ("Jeremiah", 51, 31)}
# slips of the typesetter: line -> (as printed, as it is given). Proverbs 25:2 begins once more at the foot of a page, after 15:12; in 2 Samuel 7:2 the colon stands two letters late
SLIPS = {"Proverbs 0160_c2_31": ("ܒ : ܬܸܫܒ݁ܘܿܚܬܹ݁ܗ ܕܐܲܠܵܗܵܐ ܡ̇ܢ ܕܲܡܛܲܫܸܐ", ""), "2 Samuel 0435_c1_04": ("ܒ ܐܸ : ܡ̣ܲܪ ", "ܒ : ܐܸܡ̣ܲܪ ")}
ORDER = {("2 Chronicles", 28), ("Sirach", 39)}      # verses printed after later ones: 28:16-21 after 25, 39:22-25 after 26
LETTERS = "ܐܒܓܕܗܘܙܚܛܝܟܠܡܢܣܥܦܨܩܪܫܬ"


def stanzas():
    """{(book, chapter, verse): the large letter printed above it}"""
    out = {("Psalms", 118, 8 * k + 1): x for k, x in enumerate(LETTERS)}
    for ch in 1, 2, 3, 4:
        step = 3 if ch == 3 else 1
        out |= {("Lamentations", ch, step * k + 1): x for k, x in enumerate(LETTERS)}
    return out


def leaves():
    """{book: its lines [(id, box, text)] in reading order}. A leaf where one book ends and the next begins is with the book that begins: the lines above its title go to the other"""
    shared = {b for v in "12" for b, x in json.loads((WORK / f"es-ocr/data/books/vol{v}.json").read_text())["books"].items() if "shared_leaf" in x} | {"Jonah"}
    title = r"(ܣܦܪܐ?|ܟܬܒܐ|ܐܓܪܬܐ|ܐܘܠܝܬܐ)( |$)"
    out, before = {}, None
    for book in OLD:
        have, rank = proof.agents(book), {leaf: k for k, leaf in enumerate(proof.BOOKS[book])}
        L = [(i, m["bbox"], proof.current(book, i)) for i, m in proof.lines(book).items() if have.get(i, {}).get("text")]
        L.sort(key=lambda x: rank[int(x[0][:4])])
        if book in shared:
            leaf = L[0][0][:4]
            y = next(b[1] for i, b, t in L if "_c1" in i and b[1] > 600 and re.match(title, skeleton(t)) and not re.match(r"\S+ :", t))
            up = [x for x in L if x[0][:4] == leaf and x[1][3] <= y + 40]
            out[before] += up
            L = [x for x in L if x not in up]
        if book == "Lamentations":      # leaf 420: chapter 5 begins below both columns of chapter 4, with a title of its own across the page
            k = [i for i, *_ in L].index("0420_c1_01")
            page = [x for x in L if x[0][:4] == "0420"]
            L[k:k + len(page)] = sorted(page, key=lambda x: x[1][1] > 1700)
        out[book], before = L, book
    return out


def old(book, L):
    """{(chapter, verse): text} and {(chapter, verse): what stands above it}"""
    V, H, above, ch, last = {}, {}, [], 0, 0
    big = {k: x for k, x in stanzas().items() if k[0] == book}
    for i, _, t in L:
        if slip := SLIPS.get(f"{book} {i}"):
            assert slip[0] in t, (book, i, t)
            t = t.replace(*slip)
            if not t:
                continue
        w, s = t.split(), skeleton(t).split()
        if s and s[0] in ("ܩܦܠܐܘܢ", "ܡܙܡܘܪܐ") and len(w) <= 6 and (w[1:2] == [":"] or len(w) <= 3):
            c = NUMBERS.get(skeleton(w[-2] if w[-1] == "." else w[-1]))
            assert c == ch + 1, (book, i, t)
            ch, last = c, 0
            continue
        if big and len(w[0]) == 1 and (len(w) == 1 or w[2:3] == [":"] and w[1] in NUMBERS):      # a stanza letter
            w = w[1:]
            if not w:
                continue
        if s == ["ܨܠܘܬܗ"] or s == ["ܕܐܪܡܝܐ"] and book == "Lamentations":      # The prayer of Jeremiah, title of Lamentations 5
            H[5, 1] = H.get((5, 1), "") + " " + t
            continue
        t = " ".join(w)
        stop = len(w) > 1 and w[1] in ".:"
        n = NUMBERS.get(skeleton(number(t) or "") if stop else w[0]) if len(w) > 1 else None
        if len(w) > 1 and (book, ch, last, n) in WRONG:
            n = WRONG[book, ch, last, n]
        elif not (n and (n == last + 1 or stop and (last < n <= last + 30 or n == 73 and book == "Letter of Baruch" and not last or (book, ch) in ORDER and (ch, n) not in V))):
            n = None
        if n:
            ch = ch or 1
            if above:
                H[ch, n], above = " ".join(above), []
            V[ch, n], last, w = [], n, w[1 + stop:]
        if last:
            V[ch, last] += w
        elif ch:
            above.append(t)      # the title of a psalm; the title of the book itself is left out
    for b, c, n in POINTED:
        if b == book:
            T = V[c, n - 1]
            k = next(k for k in range(len(T) - 1) if T[k + 1] in ":." and NUMBERS.get(skeleton(T[k])) == n)
            V[c, n - 1], V[c, n] = T[:k], T[k + 2:]
    if book == "Psalms":      # 118:91 has no text; its line begins with the number 92
        assert V[118, 91][:2] == ["ܨܒ", ":"], V[118, 91][:4]
        V[118, 92], V[118, 91] = V[118, 91][2:], []
    for (_, c, n), x in big.items():
        T = V.get((c, n - 1), [])
        if T and skeleton(T[-1]) == x:      # the letter stands at the end of the line before
            T.pop()
        H[c, n] = "\n".join(filter(None, [H.get((c, n)), x]))
    text = {k: re.sub(r" (?=[.:܀])", "\u00a0", " ".join(V[k])) for k in sorted(V)}
    return {k: t for k, t in text.items() if t}, H      # a number without text (2 Samuel 13:18, 24:6, Psalm 89:31, 118:91) is left out


def spread(*pairs):
    """{verse: (first, last)} from "3>4", "3-5>4", "8>8-9" """
    out = {}
    for p in " ".join(pairs).split():
        a, b = ([*map(int, x.split("-"))] for x in p.split(">"))
        out |= {n: (b[0], b[-1]) for n in range(a[0], a[-1] + 1)}
    return out


# Uppani's numbers -> those of the Mosul print, where they differ. Not listed: a verse the Mosul print does not number goes with the one before it
RENUMBER = {
    ("2samuel", 17): "28>28-29", ("1chronicles", 2): "46>45", ("1chronicles", 4): "13-14>15",
    ("1chronicles", 12): " ".join(f"{n}>{n + 1}" for n in range(23, 34)) + " 34>35-36 35>37 37>38 38>39 39>40",
    ("2chronicles", 9): "26>25", ("2chronicles", 20): "8>8-9", ("2chronicles", 22): "3>3-4",
    ("nehemiah", 7): "68>69", ("nehemiah", 9): "18>18-19 19>20 20>21 21>22", ("tobit", 7): "5>5-6 17>16 18>17",
    ("judith", 1): "2-3>2-3 12>12-13 13>14-15 14-15>16 16>17 17>18",
    ("judith", 2): "2>2-3 3-4>4 5-10>5 11-13>6 14-16>7 17>8-9 18>10 19-20>11 21-22>12 23>13 24-26>14-16 27>17",
    ("judith", 3): "3>3-4 4>5-6 5-6>7-8 7>10 8>12-13 9-10>14-15", ("judith", 4): "2-3>2 4-5>3-4 6-7>5-6 8>7 9-11>8-9 12-13>10 14>11 15>12",
    ("judith", 9): "8>8-9", ("judith", 11): "2>2-3", ("judith", 13): "8>8-9", ("judith", 16): "25>25-26",
    ("esther", 6): "7>7-8", ("esther", 11): "10>10-11", ("esther", 16): "8>8-9",
    ("job", 27): "22>22-23", ("job", 29): "7>6", ("job", 30): "6>6-8", ("job", 33): "32>32-33",
    ("psalms", 104): "34>34-35", ("psalms", 113): "7>7-8", ("psalms", 115): "18>18-19", ("proverbs", 4): "24>25",
    ("wisdom", 8): "17>17-18", ("wisdom", 12): "7>6-7", ("wisdom", 19): "18>18-19",
    ("sirach", 3): "1>2", ("sirach", 10): "4>4-5", ("sirach", 14): "20>20-22", ("sirach", 15): "4>4-5", ("sirach", 29): "4>4-5", ("sirach", 33): "13>13-14",
    ("sirach", 34): " ".join(f"{n}>{n + 1}" for n in range(22, 31)), ("sirach", 35): "19>20", ("sirach", 42): "13>12 14>13", ("sirach", 45): "29>29-30",
    ("isaiah", 22): "25>25-26", ("isaiah", 54): "17>18", ("jeremiah", 50): "44>43 45>44 46>45",
    ("1maccabees", 5): "28>28-29 32>32-33",
}


def renumber(slug, ch, L, printed):
    """Uppani's verses with the numbers of the Mosul print; those that come to the same numbers in one"""
    to, out = spread(RENUMBER.get((slug, ch), "")), []
    for a, b, t in sorted(L, key=lambda x: x[0]):
        a, b = to.get(a, (a, a))[0], to.get(b, (b, b))[1]
        while a not in printed and a > min(printed):
            a -= 1
        b = max(a, max(v for v in printed if v <= max(a, b)))
        if out and out[-1][:2] == [a, b] or out and a <= out[-1][1]:
            out[-1][1], out[-1][2] = max(b, out[-1][1]), out[-1][2] + " " + t
        else:
            out.append([a, b, t])
    return out


# ------------------------------------------------------------------ New Testament
def syriac(book):
    """{(chapter, verse): text}, with a no-break space before each stop"""
    out, ch, last = {}, int(book in ONE), 0
    for i in proof.lines(book):
        if not proof.agents(book).get(i, {}).get("text"):
            continue
        t = proof.current(book, i)
        w = t.split()
        # the book's title, in large type without vowels; on Matthew's first leaf it is cut in two, and ܕܡܬܝ stands in column 2
        if re.fullmatch(r"[ܐ-ܯ ]+", t):
            continue
        if skeleton(t).startswith("ܩܦܠܐܘܢ") and len(w) <= 5:
            ch, last = ch + (book not in ONE), 0
            continue
        # a verse number is bare letters (or one of a few with a stray point) with a colon or stop after it, and the next in order; a few lack the colon
        stop = len(w) > 1 and w[1] in ".:"
        n = VALUE.get(skeleton(number(t) or "") if stop else w[0])
        if len(w) > 1 and n and n == PRINTED.get((book, ch, last), last + 1):
            last, w = MISPRINT.get((book, ch, last), n), w[1 + stop:]
            out[ch, last] = []
        if last:
            out[ch, last] += w
    return {k: re.sub(r" (?=[.:܀])", " ", " ".join(w)) for k, w in out.items()}


# A reference to other passages, [മത്താ. അ. ൩. വ. ൫.]: nothing but abbreviations and numbers, with അ. (chapter) or വ. (verse). The last
# bracket may be missing or the first one misprinted; on torn leaves parts are […].
PIECE = r"(?:\[…\]|[^\s\[\]().:;,]{1,12}(?:\s?[.:;,]|(?=\s(?:അ|വ|[൦-൯])|\[…\]))|[൦-൯\d]+(?:-[൦-൯\d]+)?|അ|വ|ടി|[—.:;,-])"
# (൩), (൨൦, ൨൧): the verse where the sentence goes on
POINTER = re.compile(r"\s*\([൦-൯\d]+\.?(?:\s?[,-]\s?[൦-൯\d]+\.?)*\)")
REFERENCE = re.compile(
    rf"\s*(?:[\[(]|(?<=\[…\]\.) (?=\[…\] അ\.))\s*(?=(?:\[…\]|[^\])])*?(?:അ|വ)[. \[])(?:{PIECE}\s*)+(?:[\])](?:\s(?:{PIECE}\s*)+\])?|$)"
)


def reading(t, references=True):
    """Text to read: without the marks for unsure words; lost text is […]. Andumalil: without the references and the numbers in brackets, and with the digits 0-9"""
    t = re.sub(r"\s+", " ", t.replace("{?}", "").replace("[?]", "[…]")).strip()
    t = re.sub(r"\[…\](?: ?\[…\])+", "[…]", t)
    if not references:
        t = REFERENCE.sub("", t)
        t = re.sub(rf",{POINTER.pattern}(?=[:;])", "", t)
        t = POINTER.sub("", t)
        t = re.sub(r"([.,;:?!])\.$", r"\1", t.strip())
        t = t.translate(str.maketrans("൦൧൨൩൪൫൬൭൮൯", "0123456789"))
    return "[" + t if t.endswith("]") and t.count("]") == t.count("[") + 1 else t


def andumalil():
    code = """
import json, sys
from andumalil.book import build
from andumalil.books import BOOKS, LAST, SKIP
json.dump({k: build([n for n in range(a, b + 1) if n not in SKIP], len(LAST[k]) == 1)["chapters"] for k, (_, a, b) in BOOKS.items() if k != "front"}, sys.stdout)
"""
    d = WORK / "andumalil-peshitta"
    raw = json.loads(subprocess.run([d / ".venv/bin/python", "-c", code], cwd=d, capture_output=True, text=True, check=True).stdout)
    out = {}
    for book, chapters in raw.items():
        out[book] = {}
        for c in chapters:
            V, L = c["verses"], []
            for k, x in enumerate(V):
                v = JOINED.get((book, c["n"], x["v"][0]), x["v"]) if x["v"] else []
                if not v:                      # on the torn leaves the numbers are lost: what is missing between the neighbours
                    run = [j for j in range(len(V)) if not V[j]["v"] and all(not y["v"] for y in V[min(j, k):max(j, k) + 1])]
                    a, b = max(V[run[0] - 1]["v"]) + 1, min(V[run[-1] + 1]["v"]) - 1
                    v = [a, b] if len(run) == 1 else [a + run.index(k)]
                    assert len(run) in (1, b - a + 1), (book, c["n"], a, b)
                    # what is left of the torn number ("[…]൨{?}." in John 21:10) is not part of the verse
                    x = x | {"text": re.sub(r"^\s*\[…\][൦-൯]+(?:\{\?\})?\.\s*", "", x["text"])}
                text = reading(x["text"], references=False)
                if fix := MISPRINTS.get((book, c["n"], min(v))):
                    assert text.count(fix[0]) == 1, (book, c["n"], v)
                    text = text.replace(*fix)
                L.append([min(v), max(v), text])
            out[book][c["n"]] = sorted(L + [TORN[k] for k in [(book, c["n"])] if k in TORN])
    return out


def koonammakkal():
    """{chapter: [[verse, verse, text]]} from the pages; nothing while the pages are not all there"""
    d, out, ch, carry = WORK / "nasrani-mark/pages", {}, 0, False
    files = [d / f"p{n:02d}_{k}.txt" for n in range(3, 45) for k in (1, 2)][1:-1]
    if any(not f.exists() for f in files):
        print("Koonammakkal: pages missing", [f.stem for f in files if not f.exists()])
        return {}
    for f in files:
        for t in filter(None, map(str.strip, f.read_text().splitlines())):
            if t.startswith("# "):
                ch = int(t[2:])
                out[ch] = []
            elif t.startswith("* "):
                print("note left out:", f.stem, t)
            else:
                m = re.match(r"(\d+)\s*(?:\{\?\})?\s*[.,]?\s*(.*)", t)
                if t.startswith("+ "):
                    x = out[ch][-1]
                    x[2] += ("" if carry else " ") + t[2:]
                else:
                    assert m, (f.stem, t)
                    x = [int(m[1]), int(m[1]), m[2]]
                    out[ch].append(x)
                carry = x[2].endswith("=")
                x[2] = x[2].rstrip("=") if carry else x[2]
    return {c: [[a, b, reading(t)] for a, b, t in L] for c, L in out.items()}


def uppani():
    """{book: {chapter: [[verse, verse, text]]}}: verses as the book numbers them; a paragraph without a number goes with the verse before it.
    Without the footnotes and the references to other passages ([ഏശ. 7:14])"""
    code = """
import json, sys
from uppani.book import build
from uppani.books import BOOKS, LAST
json.dump({k: build(range(a, b + 1), len(LAST.get(k, [0, 0])) == 1) for k, (_, a, b) in BOOKS.items() if k not in ("front", "nt-front")}, sys.stdout)
"""
    d = WORK / "uppani-peshitta"
    raw = json.loads(subprocess.run([d / ".venv/bin/python", "-c", code], cwd=d, capture_output=True, text=True, check=True).stdout)
    out = {}
    for book, b in raw.items():
        out[book] = {}
        if not b["chapters"]:      # the letters of Jeremiah and Baruch: one chapter without a heading, after the last heading and with "2." before its verses
            k = max(i for i, x in enumerate(b["intro"]) if x.get("heading"))
            first = {"letter-jeremiah": 1, "baruch": 73}[book]
            V = [(re.match(r"(\d+)\. ", x["text"]), x["text"]) for x in b["intro"][k + 1:]]
            b["chapters"] = [dict(n=1, verses=[dict(v=[int(m[1])] if m else [first] if not i else [], text=t[m.end():] if m else t) for i, (m, t) in enumerate(V)])]
        for c in b["chapters"]:
            L = []
            for x in c["verses"]:
                t = re.sub(r"\s*\[[^\]]*\d+\s*:\s*\d+[^\]]*\]", "", x["text"])
                if x["v"]:
                    L.append([min(x["v"]), max(x["v"]), t])
                else:
                    assert L, (book, c["n"], t)
                    L[-1][2] += " " + t
            out[book][c["n"]] = [[a, b, reading(t)] for a, b, t in L]
    return out


def mannanam():
    """{(slug, chapter): {letter: [[verse, verse, text]]}} of the books printed at Mannanam, with the verse numbers of the Mosul print"""
    code = "import json, sys; from mannanam.book import verses; json.dump({b: verses(b) for b in sys.argv[1:]}, sys.stdout)"
    d = WORK / "mannanam-old-testament"
    books = [b for L in OLD_MALAYALAM.values() for b in L]
    raw = json.loads(subprocess.run([d / ".venv/bin/python", "-c", code, *books], cwd=d, capture_output=True, text=True, check=True).stdout)
    digits = str.maketrans("൦൧൨൩൪൫൬൭൮൯", "0123456789")
    return {(b, int(n)): {k: [[a, z, t.translate(digits)] for a, z, t in L]} for k, B in OLD_MALAYALAM.items() for b in B for n, L in raw[b].items()}


def modern():
    """{(book, chapter): [[verse, verse, text]]} of the modernised Mani Kathanar"""
    out = {}
    for t in (WORK / "mani-kathanar-modern/gospels.txt").read_text(encoding="utf-8").splitlines():
        if t.startswith("# "):
            _, book, ch = t.split()
            L = out[book, int(ch)] = []
        elif t.strip():
            n, t = t.split(" ", 1)
            v = list(map(int, n.split("-")))
            L.append([v[0], v[-1], t.strip()])
    return out


def rows(parts, above={}):
    """Rows of one chapter: verses a translation joins go together. above: {verse: what stands above it}"""
    first, last = min(x[0] for L in parts.values() for x in L), max(x[1] for L in parts.values() for x in L)
    inside = {v for L in parts.values() for a, b, _ in L for v in range(a + 1, b + 1)}      # no new row before these
    starts = [v for v in range(first, last + 1) if v not in inside] + [last + 1]
    R = [{k: [x for x in L if a <= x[0] < b] for k, L in parts.items()} for a, b in zip(starts, starts[1:])]
    R = [(a, b, {k: L for k, L in r.items() if L}) for (a, b), r in zip(zip(starts, starts[1:]), R)]
    out = []
    for a, b, r in R:
        h = [above.pop(v) for v in range(a, b) if v in above]
        if r:
            out.append(({"h": " ".join(h)} if h else {}) | r)
    assert not above, above
    return out


def readings():
    """{(slug, chapter): [[verse, verse, "Malayalam\nLatin"]]} from claude/learn-east-syriac/scripts/docs_pages.py"""
    sys.path.insert(0, str(WORK / "learn-east-syriac/scripts"))
    import docs_pages
    return {(slug, n): [[v, v, f"{ml}\n{tr}"] for v, ml, tr in docs_pages.readings(slug, n)]
            for slug, chapters in READINGS.items() for n in chapters}


def english():
    """{(slug, chapter): {letter: [[verse, verse, text]]}}"""
    out = {}
    for k, name in ENGLISH.items():
        for slug, chapters in json.loads((WORK / f"english-peshitta/data/mosul/{name}.json").read_text(encoding="utf-8")).items():
            for n, L in chapters.items():
                out.setdefault((slug, int(n)), {})[k] = [[v, v, t] for v, t in L]
    return out


def write(slug, chapters):
    body = "[\n" + ",\n".join("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in c) + "\n]" for c in chapters) + "\n]\n"
    (OUT / f"{slug}.json").write_text(body, encoding="utf-8")
    return len(body.encode()), sum(len(gzip.compress(json.dumps(c, ensure_ascii=False).encode())) for c in chapters)


def old_testament(U, E, N):
    total = Counter()
    for book, L in leaves().items():
        slug, (S, H) = OLD[book], old(book, L)
        chapters = []
        for n in range(1, max(c for c, _ in S) + 1):
            s = [[v, v, t] for (c, v), t in S.items() if c == n]
            u = renumber(slug, n, U[UPPANI.get(slug, slug)].get(n, []), [v for v, *_ in s])
            have = [v for a, b, _ in u for v in range(a, b + 1)]
            if have != sorted(set(have)):
                print(f"{slug} {n}, u: out of order", have)
            if lack := sorted({v for v, *_ in s} - set(have)):
                print(f"{slug} {n}: not in u {lack}")
            mannanam_books = N.get((slug, n), {})
            for k, verses in mannanam_books.items():
                have = [v for a, b, _ in verses for v in range(a, b + 1)]
                if have != sorted(set(have)):
                    print(f"{slug} {n}, {k}: out of order", have)
                if k != "v" and (lack := sorted({v for v, *_ in s} ^ set(have))):
                    print(f"{slug} {n}: only in the Syriac or only in {k} {lack}")
            chapters.append(rows(dict(s=s, u=u) | mannanam_books | E.get((slug, n), {}), {v: h.strip() for (c, v), h in H.items() if c == n}))
            total.update(verses=len(s), s=sum(len(t.encode()) for *_, t in s), u=sum(len(t.encode()) for *_, t in u))
        size, packed = write(slug, chapters)
        total.update(chapters=len(chapters), files=size, gzip=packed)
    print("Old Testament:", dict(total))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    A, M, K, U, N, R, E, size = andumalil(), modern(), koonammakkal(), uppani(), mannanam(), readings(), english(), Counter()
    every, packed = 0, 0
    old_testament(U, E, N)
    new = [b for b in proof.BOOKS if proof.VOL[b] == "3"]        # volumes 1 and 2 are the Old Testament
    for book, slug in zip(new, A, strict=True):
        S, chapters = syriac(book), []
        for n in sorted({c for c, _ in S}):
            parts = dict(s=[[v, v, t] for (c, v), t in S.items() if c == n], a=A[slug].get(n, []))
            if (slug, n) in M:
                parts["m"] = M[slug, n]
            if slug == "mark" and K:
                parts["k"] = K[n]
            parts["u"] = U[slug].get(n, [])
            if (slug, n) in R:
                parts["r"] = R[slug, n]
            parts |= E.get((slug, n), {})
            for k, L in parts.items():
                size[k] += sum(len(t.encode()) for *_, t in L)
                have = [v for a, b, _ in L for v in range(a, b + 1)]
                gap = sorted(set(range(1, max(have) + 1)) - set(have))
                if gap or have != sorted(set(have)):
                    print(f"{slug} {n}, {k}: missing {gap}" + ("" if have == sorted(set(have)) else ", out of order"))
            ends = {k: L[-1][1] for k, L in parts.items()}
            if len(set(ends.values())) > 1:
                print(f"{slug} {n}: last verses {ends}")
            chapters.append(rows(parts))
        a, b = write(slug, chapters)
        every, packed = every + a, packed + b
    print("New Testament, text in bytes:", dict(size), sum(size.values()), "| files:", every, "| gzip, chapter by chapter:", packed)


main()
