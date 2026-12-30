/**
 * Server-side helpers for the local-only "grab this video" tool.
 *
 * Under WSL the Windows drive is a DrvFS mount that is far slower than the
 * Linux filesystem, so a download is staged in the Linux temp dir - where
 * yt-dlp writes its fragments and ffmpeg merges them - and only the finished
 * file crosses the boundary, as a single sequential copy.
 */

import { spawn } from "child_process";
import {
  createReadStream,
  createWriteStream,
  existsSync,
  readFileSync,
  statSync,
} from "fs";
import {
  chmod,
  copyFile,
  mkdir,
  mkdtemp,
  rename,
  rm,
  stat,
  statfs,
} from "fs/promises";
import os from "os";
import path from "path";
import { pipeline } from "stream/promises";
import type { DownloadLocationOption } from "@/lib/dev/video-download-types";

const DOWNLOADS_FOLDER_GUID = "{374DE290-123F-4565-9164-39C4925E467B}";

/** DrvFS throughput improves noticeably with chunks well above the 64K default. */
const COPY_CHUNK_BYTES = 4 * 1024 * 1024;

interface CaptureResult {
  code: number | null;
  stdout: string;
  stderr: string;
}

/** Runs a short-lived command and collects its output. */
function capture(
  command: string,
  args: string[],
  options: { cwd?: string; timeoutMs?: number } = {},
): Promise<CaptureResult> {
  const { cwd, timeoutMs = 15_000 } = options;

  return new Promise((resolve) => {
    let child;
    try {
      child = spawn(command, args, { cwd });
    } catch {
      resolve({ code: null, stdout: "", stderr: "" });
      return;
    }

    let stdout = "";
    let stderr = "";
    let settled = false;

    const done = (code: number | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code, stdout, stderr });
    };

    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      done(null);
    }, timeoutMs);

    child.stdout?.on("data", (d: Buffer) => (stdout += d.toString()));
    child.stderr?.on("data", (d: Buffer) => (stderr += d.toString()));
    child.on("error", () => done(null));
    child.on("close", (code) => done(code));
  });
}

let wslChecked = false;
let wslDetected = false;

export function isWsl(): boolean {
  if (wslChecked) return wslDetected;
  wslChecked = true;

  if (process.env.WSL_DISTRO_NAME) {
    wslDetected = true;
    return true;
  }
  try {
    wslDetected = readFileSync("/proc/version", "utf8")
      .toLowerCase()
      .includes("microsoft");
  } catch {
    wslDetected = false;
  }
  return wslDetected;
}

let cachedYtDlp: string | null = null;

/**
 * Prefers `YTDLP_PATH`, then a system `yt-dlp` on PATH (uv/pip install),
 * then the optional vendored binary at `bin/yt-dlp`.
 */
export async function resolveYtDlpPath(): Promise<string> {
  if (cachedYtDlp && existsSync(cachedYtDlp)) return cachedYtDlp;

  const envPath = process.env.YTDLP_PATH;
  if (envPath && existsSync(envPath)) {
    await chmod(envPath, 0o755).catch(() => undefined);
    cachedYtDlp = envPath;
    return envPath;
  }

  const onPath = await capture("which", ["yt-dlp"]);
  const found = onPath.stdout.trim().split("\n")[0];
  if (onPath.code === 0 && found && existsSync(found)) {
    cachedYtDlp = found;
    return found;
  }

  const vendoredCandidates = [
    path.join(process.cwd(), "bin", "yt-dlp"),
    path.join(process.cwd(), "syr", "bin", "yt-dlp"),
  ];
  for (const vendored of vendoredCandidates) {
    if (existsSync(vendored)) {
      await chmod(vendored, 0o755).catch(() => undefined);
      cachedYtDlp = vendored;
      return vendored;
    }
  }

  throw new Error(
    "yt-dlp was not found. Install it on PATH (e.g. `uv tool install yt-dlp`), set YTDLP_PATH, or place a binary at bin/yt-dlp.",
  );
}

export async function ytDlpVersion(): Promise<string> {
  const binary = await resolveYtDlpPath();
  const result = await capture(binary, ["--version"]);
  return result.stdout.trim() || "unknown";
}

/**
 * Netscape cookies file for login-walled sites.
 *
 * `YTDLP_COOKIES_PATH` wins when set. Otherwise the newest of the usual
 * drop-in files is used: people typically refresh `bin/cookies.txt`, while
 * `bin/cookies.source.txt` is an older immutable copy. yt-dlp is always
 * handed a temp copy, so neither file is rewritten.
 */
export function resolveCookiesPath(): string | null {
  const envPath = process.env.YTDLP_COOKIES_PATH?.trim();
  if (envPath && existsSync(envPath)) return envPath;

  const candidates = [
    path.join(process.cwd(), "bin", "cookies.txt"),
    path.join(process.cwd(), "bin", "cookies.source.txt"),
    path.join(process.cwd(), "syr", "bin", "cookies.txt"),
    path.join(process.cwd(), "syr", "bin", "cookies.source.txt"),
  ].filter((candidate) => existsSync(candidate));

  if (candidates.length === 0) return null;

  return candidates.sort((a, b) => {
    try {
      return statSync(b).mtimeMs - statSync(a).mtimeMs;
    } catch {
      return 0;
    }
  })[0];
}

/** Path relative to cwd when possible, for UI copy. */
export function cookiesDisplayName(cookiesPath: string | null): string | null {
  if (!cookiesPath) return null;
  const cwd = process.cwd();
  if (cookiesPath.startsWith(`${cwd}${path.sep}`)) {
    return cookiesPath.slice(cwd.length + 1);
  }
  return path.basename(cookiesPath);
}

/** Turns yt-dlp's terse Facebook failures into something actionable. */
export function explainYtDlpFailure(stderr: string, host: string): string {
  const tail = stderr.replace(/\s+/g, " ").trim().slice(-700);
  const facebook = hostNeedsImpersonation(host) && !host.includes("instagram");

  if (
    facebook &&
    /cannot parse data|login required|log in to facebook|not available/i.test(
      stderr,
    )
  ) {
    const which = cookiesDisplayName(resolveCookiesPath());
    return [
      "Facebook would not give yt-dlp the video page.",
      "Private group videos need a logged-in Netscape cookies file exported while facebook.com is open in the browser.",
      which
        ? `Tried ${which} — if that export is stale, replace bin/cookies.txt and retry.`
        : "No cookies file was found. Save one as bin/cookies.txt and retry.",
      tail ? `yt-dlp: ${tail}` : "",
    ]
      .filter(Boolean)
      .join(" ");
  }

  return tail ? `yt-dlp failed: ${tail}` : "yt-dlp failed with no output";
}

/**
 * yt-dlp always writes cookie updates back to the `--cookies` path, which
 * clobbers carefully exported files. Hand it a disposable copy instead.
 */
export async function prepareCookiesForYtDlp(): Promise<string | null> {
  const source = resolveCookiesPath();
  if (!source) return null;

  const dir = await mkdtemp(path.join(os.tmpdir(), "hudra-cookies-"));
  const dest = path.join(dir, "cookies.txt");
  await copyFile(source, dest);
  await chmod(dest, 0o644).catch(() => undefined);
  return dest;
}

const IMPERSONATE_HOSTS = [
  "facebook.com",
  "fb.com",
  "fb.watch",
  "instagram.com",
];

function hostNeedsImpersonation(host: string): boolean {
  const normalised = host.replace(/^www\./, "");
  return IMPERSONATE_HOSTS.some(
    (candidate) =>
      normalised === candidate || normalised.endsWith(`.${candidate}`),
  );
}

/**
 * Cookies + Facebook/Instagram TLS impersonation. Do not mix a custom
 * User-Agent with `--impersonate` - that breaks fingerprinting.
 */
export async function appendSiteAccessArgs(
  args: string[],
  host: string,
): Promise<string | null> {
  const cookiesPath = await prepareCookiesForYtDlp();
  if (cookiesPath) {
    args.push("--cookies", cookiesPath);
  }

  // Provide a JavaScript runtime so yt-dlp can solve YouTube JS challenges
  if (process.execPath) {
    args.push("--js-runtimes", `node:${process.execPath}`);
  }

  if (hostNeedsImpersonation(host)) {
    args.push(
      "--impersonate",
      process.env.YTDLP_IMPERSONATE?.trim() || "Chrome-99:Windows-10",
    );
  } else if (!host.includes("youtu")) {
    args.push(
      "--user-agent",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    );
  }

  return cookiesPath;
}

/** Best-effort cleanup of the disposable cookies dir from prepareCookiesForYtDlp. */
export async function cleanupPreparedCookies(
  cookiesPath: string | null,
): Promise<void> {
  if (!cookiesPath) return;
  await rm(path.dirname(cookiesPath), { recursive: true, force: true }).catch(
    () => undefined,
  );
}

function isWindowsAbsPath(p: string): boolean {
  return /^[A-Za-z]:[\\/]/.test(p);
}

function psQuote(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

function powershell(
  command: string,
  options: { timeoutMs?: number } = {},
): Promise<CaptureResult> {
  return capture(
    "powershell.exe",
    ["-NoProfile", "-Command", command],
    { cwd: existsSync("/mnt/c") ? "/mnt/c" : undefined, timeoutMs: options.timeoutMs },
  );
}

/** Converts a path this process can see into its Windows equivalent. */
export async function toWindowsPath(linuxPath: string): Promise<string | null> {
  if (isWindowsAbsPath(linuxPath)) return linuxPath.replace(/\//g, "\\");
  if (!isWsl()) return null;
  const result = await capture("wslpath", ["-w", linuxPath]);
  const converted = result.stdout.trim();
  return result.code === 0 && converted ? converted : null;
}

/**
 * Asks Windows where Downloads actually lives, so a relocated folder still
 * works, and falls back to the profile directory if the registry read fails.
 */
async function windowsDownloadsDir(): Promise<string | null> {
  // reg.exe warns when the working directory is a Linux path it cannot map.
  const cwd = existsSync("/mnt/c") ? "/mnt/c" : undefined;

  const registry = await capture(
    "reg.exe",
    [
      "query",
      "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Shell Folders",
      "/v",
      DOWNLOADS_FOLDER_GUID,
    ],
    { cwd },
  );

  let windowsPath = registry.stdout
    .replace(/\r/g, "")
    .match(/REG_SZ\s+(.+)$/m)?.[1]
    ?.trim();

  if (!windowsPath) {
    const profile = await capture("cmd.exe", ["/c", "echo %USERPROFILE%"], {
      cwd,
    });
    const home = profile.stdout.replace(/\r/g, "").trim();
    if (!home || home.includes("%")) return null;
    windowsPath = `${home}\\Downloads`;
  }

  const converted = await capture("wslpath", ["-u", windowsPath]);
  const linuxPath = converted.stdout.trim();
  if (converted.code !== 0 || !linuxPath || !existsSync(linuxPath)) return null;
  return linuxPath;
}

let cachedDownloadsDir: string | null = null;

/** Finished files land here so they do not refill C:. WSL cannot mount F: without sudo. */
const CRUCIAL_DOWNLOADS_WIN = "F:\\Videos\\Downloads";
const CRUCIAL_DOWNLOADS_LINUX = [
  "/mnt/f/Videos/Downloads",
  "/mnt/crucial/Videos/Downloads",
];

async function crucialDownloadsWin(): Promise<string | null> {
  if (!isWsl()) return null;
  const probe = await powershell(
    `if (Get-Volume -DriveLetter F -ErrorAction SilentlyContinue) { New-Item -ItemType Directory -Force -Path ${psQuote(CRUCIAL_DOWNLOADS_WIN)} | Out-Null; ${psQuote(CRUCIAL_DOWNLOADS_WIN)} }`,
  );
  const line = probe.stdout.replace(/\r/g, "").trim().split("\n").pop()?.trim();
  return line === CRUCIAL_DOWNLOADS_WIN ? CRUCIAL_DOWNLOADS_WIN : null;
}

export async function resolveDownloadsDir(): Promise<string> {
  if (cachedDownloadsDir) return cachedDownloadsDir;

  const override = process.env.WINDOWS_DOWNLOADS_DIR;
  if (override && existsSync(override)) {
    cachedDownloadsDir = override;
    return override;
  }

  for (const linux of CRUCIAL_DOWNLOADS_LINUX) {
    if (existsSync(linux)) {
      cachedDownloadsDir = linux;
      return linux;
    }
  }

  const crucial = await crucialDownloadsWin();
  if (crucial) {
    cachedDownloadsDir = crucial;
    return crucial;
  }

  if (isWsl()) {
    const windows = await windowsDownloadsDir();
    if (windows) {
      cachedDownloadsDir = windows;
      return windows;
    }
  }

  cachedDownloadsDir = path.join(os.homedir(), "Downloads");
  return cachedDownloadsDir;
}

async function describeDir(
  id: string,
  label: string,
  dir: string,
): Promise<DownloadLocationOption> {
  return {
    id,
    label,
    dir,
    windowsDir: (await toWindowsPath(dir)) ?? (isWindowsAbsPath(dir) ? dir : null),
    freeBytes: await freeBytes(dir),
  };
}

/** Preset folders the download UI can offer. */
export async function listDownloadLocations(): Promise<DownloadLocationOption[]> {
  const locations: DownloadLocationOption[] = [];
  const seen = new Set<string>();
  const add = async (option: DownloadLocationOption) => {
    const key = option.dir.replace(/[/\\]+$/, "").toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    locations.push(option);
  };

  const crucial = await crucialDownloadsWin();
  if (crucial) {
    await add(await describeDir("crucial-downloads", "Crucial SSD · Downloads", crucial));
    await add(await describeDir("crucial-videos", "Crucial SSD · Videos", "F:\\Videos"));
  }

  const windows = await windowsDownloadsDir();
  if (windows) {
    await add(await describeDir("windows-downloads", "Windows Downloads", windows));
  }

  // On a Mac (or plain Linux) none of the Windows folders exist.
  if (!isWsl()) {
    await add(await describeDir("downloads", "Downloads", await resolveDownloadsDir()));
  }

  return locations;
}

/**
 * Resolves a user-supplied folder to a path this process can write to.
 * Windows paths (F:\\Videos\\…) stay as Windows paths so the copy can go
 * through PowerShell when F: is not mounted in WSL.
 */
export async function resolveUserDestinationDir(
  input: string | undefined,
): Promise<string> {
  const trimmed = input?.trim();
  if (!trimmed) return resolveDownloadsDir();
  if (trimmed.length > 400) {
    throw new Error("Folder path is too long");
  }

  if (isWindowsAbsPath(trimmed)) {
    const normalised = trimmed.replace(/\//g, "\\").replace(/\\+$/, "");
    const probe = await powershell(
      `New-Item -ItemType Directory -Force -Path ${psQuote(normalised)} | Out-Null; if (Test-Path -LiteralPath ${psQuote(normalised)} -PathType Container) { 'ok' } else { 'missing' }`,
    );
    if (probe.stdout.replace(/\r/g, "").trim() !== "ok") {
      throw new Error(`Could not create or access folder: ${normalised}`);
    }
    return normalised;
  }

  if (!path.isAbsolute(trimmed)) {
    throw new Error("Folder must be an absolute path");
  }

  await mkdir(trimmed, { recursive: true });
  const info = statSync(trimmed);
  if (!info.isDirectory()) {
    throw new Error("Destination is not a folder");
  }
  return trimmed;
}

const WINDOWS_ILLEGAL = /[<>:"/\\|?*\u0000-\u001f]/g;
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
const VIDEO_EXTENSIONS = new Set([".mp4", ".mkv", ".webm", ".mov", ".m4v", ".avi"]);

/**
 * Turns a user-supplied name into a legal file name, keeping or adding the
 * extension of the staged download.
 */
export function sanitiseDownloadFileName(
  raw: string,
  fallbackExt: string,
): string {
  const wantedExt = fallbackExt.startsWith(".")
    ? fallbackExt
    : `.${fallbackExt || "mp4"}`;

  let name = raw.trim().replace(/[/\\]/g, " ");
  name = name.replace(WINDOWS_ILLEGAL, "").replace(/[. ]+$/g, "");
  if (!name) {
    throw new Error("File name is empty after removing invalid characters");
  }

  const ext = path.extname(name);
  if (!ext) {
    name = `${name}${wantedExt}`;
  } else if (!VIDEO_EXTENSIONS.has(ext.toLowerCase())) {
    name = `${name}${wantedExt}`;
  }

  const base = path.basename(name, path.extname(name));
  if (WINDOWS_RESERVED.test(base)) {
    name = `_${name}`;
  }

  if (name.length > 180) {
    const keptExt = path.extname(name);
    name = `${name.slice(0, Math.max(1, 180 - keptExt.length))}${keptExt}`;
  }

  return name;
}

export async function freeBytes(dir: string): Promise<number | null> {
  if (isWindowsAbsPath(dir)) {
    const letter = dir[0].toUpperCase();
    const result = await powershell(
      `(Get-Volume -DriveLetter ${letter} -ErrorAction SilentlyContinue).SizeRemaining`,
    );
    const n = Number(result.stdout.replace(/\r/g, "").trim());
    return Number.isFinite(n) ? n : null;
  }
  try {
    const stats = await statfs(dir);
    return Number(stats.bavail) * Number(stats.bsize);
  } catch {
    return null;
  }
}

export function createStagingDir(): Promise<string> {
  return mkdtemp(path.join(os.tmpdir(), "hudra-video-"));
}

async function windowsPathExists(winPath: string): Promise<boolean> {
  const result = await powershell(`Test-Path -LiteralPath ${psQuote(winPath)}`);
  return result.stdout.replace(/\r/g, "").trim().toLowerCase() === "true";
}

/** Picks a name that does not clash with a file already sitting in `dir`. */
export async function uniqueDestination(
  dir: string,
  fileName: string,
): Promise<string> {
  const ext = path.extname(fileName);
  const base = path.basename(fileName, ext);
  const join = isWindowsAbsPath(dir)
    ? (folder: string, name: string) =>
        `${folder.replace(/[\\/]+$/, "")}\\${name}`
    : path.join;

  let candidate = join(dir, fileName);
  let counter = 1;
  while (
    isWindowsAbsPath(candidate)
      ? await windowsPathExists(candidate)
      : existsSync(candidate)
  ) {
    candidate = join(dir, `${base} (${counter})${ext}`);
    counter += 1;
  }
  return candidate;
}

/**
 * Moves the staged file to its final home, reporting progress when the two
 * live on different filesystems and the bytes have to be copied.
 */
async function moveIntoPlaceViaWindows(
  source: string,
  destination: string,
  size: number,
  onProgress: (copied: number, total: number) => void,
): Promise<void> {
  const winSrc = await toWindowsPath(source);
  if (!winSrc) {
    throw new Error(`Cannot map ${source} to a Windows path`);
  }

  onProgress(0, size);

  const copy = await powershell(
    `Copy-Item -LiteralPath ${psQuote(winSrc)} -Destination ${psQuote(destination)} -Force`,
    { timeoutMs: 2 * 60 * 60 * 1000 },
  );
  if (copy.code !== 0) {
    throw new Error(
      (copy.stderr || copy.stdout || "Copy to the Crucial SSD failed").trim(),
    );
  }

  const copied = await powershell(
    `(Get-Item -LiteralPath ${psQuote(destination)}).Length`,
  );
  const destSize = Number(copied.stdout.replace(/\r/g, "").trim());
  if (!Number.isFinite(destSize) || destSize !== size) {
    throw new Error(
      `Copy to the Crucial SSD was incomplete (${destSize} of ${size} bytes)`,
    );
  }

  await rm(source, { force: true });
  onProgress(size, size);
}

export async function moveIntoPlace(
  source: string,
  destination: string,
  onProgress: (copied: number, total: number) => void,
): Promise<void> {
  const { size } = await stat(source);

  if (isWindowsAbsPath(destination)) {
    await moveIntoPlaceViaWindows(source, destination, size, onProgress);
    return;
  }

  try {
    await rename(source, destination);
    onProgress(size, size);
    return;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EXDEV") throw error;
  }

  let copied = 0;
  const reader = createReadStream(source, { highWaterMark: COPY_CHUNK_BYTES });
  reader.on("data", (chunk) => {
    copied += chunk.length;
    onProgress(copied, size);
  });

  try {
    await pipeline(
      reader,
      createWriteStream(destination, { highWaterMark: COPY_CHUNK_BYTES }),
    );
  } catch (error) {
    await rm(destination, { force: true });
    throw error;
  }

  await rm(source, { force: true });
}
