/**
 * Draws the preview pictures for social media (1200 x 630): public/images/peshitta.png for the list of books and
 * public/images/peshitta/<book>.png for the chapters of each book. Run it again when a name or the font changes:
 *
 *     node scripts/peshitta-previews.mjs
 *
 * It needs Google Chrome, because the Syriac has to be shaped by a browser.
 */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = join(import.meta.dirname, "..");
const CHROME =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// "@/lib/x" as in the site
registerHooks({
  resolve: (name, context, next) =>
    next(
      name.startsWith("@/")
        ? pathToFileURL(join(ROOT, name.slice(2) + ".ts")).href
        : name,
      context,
    ),
});
const { peshittaBooks } = await import("@/lib/peshitta");

const PESHITTA = "ܦܫܝܼܛܬܵܐ";
const pictures = [
  { file: "peshitta.png", syriac: PESHITTA, name: "Peshitta" },
  ...peshittaBooks.map((book) => ({
    file: `peshitta/${book.slug}.png`,
    syriac: book.syr,
    name: book.translit ?? book.en,
    usual: book.translit && `(${book.en})`,
    foot: [PESHITTA, "Mosul Peshitta"],
  })),
];

const font = readFileSync(
  join(ROOT, "public/fonts/EastSyriacMosul-Regular.woff2"),
).toString("base64");
const html = `<!DOCTYPE html><meta charset="utf-8"><style>
@font-face { font-family: Mosul; src: url(data:font/woff2;base64,${font}) }
body { margin: 0; background: #fff; font-family: "Helvetica Neue", Arial, sans-serif; color: #0a0a0a }
main { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center }
main::before { content: ""; position: absolute; inset: 28px; border: 2px solid #dfc0c8; border-radius: 14px }
div { white-space: nowrap }
#syriac { font-family: Mosul; color: #7b0021; line-height: 1.4 }
#name { line-height: 1.25 }
#name span, #foot { color: #737373 }
#foot { position: absolute; bottom: 44px; display: flex; align-items: baseline; gap: 22px; font-size: 34px }
#foot :first-child { font-family: Mosul; font-size: 64px; line-height: 1.4; color: #7b0021 }
</style><main><div id="syriac" lang="syc" dir="rtl"></div><div id="name"></div><div id="foot"><span lang="syc" dir="rtl"></span><span></span></div></main>`;

// runs in the page: fills in the words, as large as they fit
const draw = ({ syriac, name, usual, foot }) => {
  const el = (id) => document.getElementById(id);
  const fit = (e, size, width) => {
    e.style.fontSize = `${size}px`;
    if (e.offsetWidth > width)
      e.style.fontSize = `${Math.floor((size * width) / e.offsetWidth)}px`;
  };
  el("syriac").textContent = syriac;
  el("name").textContent = name;
  if (usual) {
    const span = document.createElement("span");
    span.textContent = ` ${usual}`;
    el("name").append(span);
  }
  [...el("foot").children].forEach((e, i) => (e.textContent = foot?.[i] ?? ""));
  document.querySelector("main").style.paddingBottom = foot ? "84px" : 0;
  fit(el("syriac"), foot ? 170 : 198, 1040);
  fit(el("name"), foot ? 80 : 104, 1040);
};

const profile = mkdtempSync(join(tmpdir(), "previews-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
try {
  const port = await new Promise((resolve, reject) => {
    let out = "";
    chrome.on("error", reject);
    chrome.stderr.on("data", (d) => {
      out += d;
      const found = /DevTools listening on ws:\/\/[^:]+:(\d+)/.exec(out);
      if (found) resolve(found[1]);
    });
  });
  const pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket = new WebSocket(
    pages.find((p) => p.type === "page").webSocketDebuggerUrl,
  );
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const { id, result, error } = JSON.parse(data);
    if (!waiting.has(id)) return;
    const { resolve, reject } = waiting.get(id);
    waiting.delete(id);
    if (error ?? result.exceptionDetails)
      reject(new Error(JSON.stringify(error ?? result.exceptionDetails)));
    else resolve(result);
  };
  let last = 0;
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      waiting.set(++last, { resolve, reject });
      socket.send(JSON.stringify({ id: last, method, params }));
    });
  const run = (expression) =>
    send("Runtime.evaluate", { expression, awaitPromise: true });

  await send("Emulation.setDeviceMetricsOverride", {
    width: 1200,
    height: 630,
    deviceScaleFactor: 1,
    mobile: false,
  });
  const { frameTree } = await send("Page.getFrameTree");
  await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html });
  await run(`document.fonts.load("100px Mosul", "ܐ").then((f) => {
    if (!f.length) throw new Error("the font was not loaded");
  })`);

  mkdirSync(join(ROOT, "public/images/peshitta"), { recursive: true });
  for (const picture of pictures) {
    await run(`(${draw})(${JSON.stringify(picture)})`);
    const { data } = await send("Page.captureScreenshot");
    await sharp(Buffer.from(data, "base64"))
      .png({ palette: true, colours: 64, dither: 0, effort: 10 })
      .toFile(join(ROOT, "public/images", picture.file));
  }
  console.log(`${pictures.length} pictures`);
} finally {
  chrome.kill();
  await new Promise((resolve) => chrome.once("exit", resolve));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
