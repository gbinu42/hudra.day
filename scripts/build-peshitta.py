"""Builds data/peshitta/<book>.json, the text of hudra.day/peshitta, from the transcriptions. Run it again after correcting them:

    ../../claude/es-ocr/.venv/bin/python scripts/build-peshitta.py

Sources (next to this repository, not part of it):
  claude/es-ocr               Mosul Peshitta, vol. 3 (1891): the proofreader's text of a line where there is one, else the readers' text
  claude/andumalil-peshitta   Fr. Emmanuel Andumalil (Mani Kathanar), New Testament, Mannanam 1935-1940
  claude/mani-kathanar-modern The same in modern Malayalam, the four Gospels only
  claude/nasrani-mark         Fr. Thomas Koonammakkal, Gospel of Mark, Kuravilangad 2017
  claude/uppani-peshitta      Fr. Mathew Uppani CMI, the whole Bible from the Syriac, Deepika Book House, Kottayam: its New Testament
  claude/learn-east-syriac    the Malabar reading of the Syriac (Malayalam and Latin letters), for the chapters in READINGS, proofread

One line of a file is one row of the page: {"s": [...], "a": [...], "m": [...], "k": [...], "u": [...], "r": [...]}, each a list of [first verse, last verse, text].
In "r" (the Malabar reading) the text is the Malayalam reading, a line break, and the Latin reading.
Verses stand in one row when a translation joins them in one paragraph.
"""

import gzip
import json
import re
import subprocess
import sys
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
TORN = {("john", 20): [11, 11, "[…]"]}      # lost with the foot of the leaf
ONE = {"Philemon", "2 John", "3 John", "Jude"}
READINGS = {"matthew": range(1, 11)}       # chapters of the Malabar reading that the user has proofread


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
                L.append([min(v), max(v), reading(x["text"], references=False)])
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
nt = list(BOOKS)[list(BOOKS).index("matthew"):]
json.dump({k: build(range(BOOKS[k][1], BOOKS[k][2] + 1), len(LAST[k]) == 1)["chapters"] for k in nt}, sys.stdout)
"""
    d = WORK / "uppani-peshitta"
    raw = json.loads(subprocess.run([d / ".venv/bin/python", "-c", code], cwd=d, capture_output=True, text=True, check=True).stdout)
    out = {}
    for book, chapters in raw.items():
        out[book] = {}
        for c in chapters:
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


def rows(parts):
    """Rows of one chapter: verses a translation joins go together"""
    first, last = min(x[0] for L in parts.values() for x in L), max(x[1] for L in parts.values() for x in L)
    inside = {v for L in parts.values() for a, b, _ in L for v in range(a + 1, b + 1)}      # no new row before these
    starts = [v for v in range(first, last + 1) if v not in inside] + [last + 1]
    R = [{k: [x for x in L if a <= x[0] < b] for k, L in parts.items()} for a, b in zip(starts, starts[1:])]
    return [{k: L for k, L in r.items() if L} for r in R]


def readings():
    """{(slug, chapter): [[verse, verse, "Malayalam\nLatin"]]} from claude/learn-east-syriac/scripts/docs_pages.py"""
    sys.path.insert(0, str(WORK / "learn-east-syriac/scripts"))
    import docs_pages
    return {(slug, n): [[v, v, f"{ml}\n{tr}"] for v, ml, tr in docs_pages.readings(slug, n)]
            for slug, chapters in READINGS.items() for n in chapters}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    A, M, K, U, R, size = andumalil(), modern(), koonammakkal(), uppani(), readings(), dict(s=0, a=0, m=0, k=0, u=0, r=0)
    every, packed = "", 0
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
        body = "[\n" + ",\n".join("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in c) + "\n]" for c in chapters) + "\n]\n"
        (OUT / f"{slug}.json").write_text(body, encoding="utf-8")
        every += body
        packed += sum(len(gzip.compress(json.dumps(c, ensure_ascii=False).encode())) for c in chapters)
    print("text in bytes:", size, sum(size.values()), "| files:", len(every.encode()), "| gzip, chapter by chapter:", packed)


main()
