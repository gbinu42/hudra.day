"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  deleteObject,
  getDownloadURL,
  ref,
  updateMetadata,
  uploadBytesResumable,
} from "firebase/storage";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { storage } from "@/lib/firebase";
import { useAuth } from "@/lib/hooks/useAuth";
import { chapterPath, peshittaBooks, peshittaName } from "@/lib/peshitta";
import {
  formatDuration,
  type PeshittaRecording,
} from "@/lib/peshitta-recordings";

const API = "/api/dev/peshitta-recordings";

const VOICES = ["Malpan Koonammakkal Thoma Kathanar"];
const COURTESIES = ["Beth Aprem Nasrani Dayra"];
// the file never changes under its name, so browsers may keep it for a year
const CACHE = "public, max-age=31536000, immutable";

/** length of an audio file, read by the browser */
function audioDuration(file: File): Promise<number | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const audio = new Audio();
    audio.preload = "metadata";
    const done = (d?: number) => {
      URL.revokeObjectURL(url);
      resolve(d && isFinite(d) ? d : undefined);
    };
    audio.onloadedmetadata = () => done(audio.duration);
    audio.onerror = () => done();
    audio.src = url;
  });
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "voice";

export function PeshittaRecordingsTool() {
  const { user, loading } = useAuth();
  const [list, setList] = useState<PeshittaRecording[]>([]);
  const [book, setBook] = useState("mark");
  const [chapter, setChapter] = useState(1);
  const [voice, setVoice] = useState(VOICES[0]);
  const [courtesy, setCourtesy] = useState(COURTESIES[0]);
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [fileKey, setFileKey] = useState(0);

  const load = () =>
    fetch(API)
      .then((r) => r.json())
      .then(setList);
  useEffect(() => {
    load();
  }, []);

  const current = peshittaBooks.find((b) => b.slug === book)!;
  const voices = useMemo(
    () => [...new Set([...VOICES, ...list.map((r) => r.voice)])],
    [list],
  );
  const courtesies = useMemo(
    () => [
      ...new Set([
        ...COURTESIES,
        ...list.flatMap((r) => (r.courtesy ? [r.courtesy] : [])),
      ]),
    ],
    [list],
  );

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !voice.trim()) return;
    setError("");
    setProgress(0);
    try {
      const ext = (file.name.split(".").pop() || "mp3").toLowerCase();
      const path = `peshitta/recordings/${book}/${chapter}/${Date.now()}-${slugify(voice)}.${ext}`;
      const duration = await audioDuration(file);
      const task = uploadBytesResumable(ref(storage, path), file, {
        contentType: file.type || "audio/mpeg",
        cacheControl: CACHE,
      });
      task.on("state_changed", (s) =>
        setProgress(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      );
      await task;
      const url = await getDownloadURL(task.snapshot.ref);
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book,
          chapter,
          voice,
          courtesy,
          description,
          url,
          path,
          type: file.type || "audio/mpeg",
          duration,
          size: file.size,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      setFile(null);
      setFileKey((k) => k + 1);
      setDescription("");
      await load();
    } catch (err) {
      const code = (err as { code?: string }).code;
      const message = err instanceof Error ? err.message : String(err);
      console.error("Peshitta recording upload failed", err);
      setError(
        code === "storage/unauthorized"
          ? `Firebase Storage refused the upload. The Storage rules in the Firebase console need to let you write to peshitta/recordings/ (see the note below). Firebase says: ${message}`
          : message,
      );
    } finally {
      setProgress(null);
    }
  }

  async function update(
    r: PeshittaRecording,
    fields: Partial<PeshittaRecording>,
  ) {
    await fetch(API, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: r.id, ...fields }),
    });
    await load();
  }

  // files uploaded before the cache header was set are served with "private, max-age=0"; this sets it on every file
  const [caching, setCaching] = useState("");
  async function cacheAll() {
    setCaching("Setting…");
    const failed: string[] = [];
    for (const r of list)
      try {
        await updateMetadata(ref(storage, r.path), { cacheControl: CACHE });
      } catch (err) {
        console.error("Cache header not set", r.path, err);
        failed.push(r.path);
      }
    setCaching(
      failed.length
        ? `Not set on ${failed.join(", ")} (see the console)`
        : `Set on all ${list.length} files.`,
    );
  }

  async function remove(r: PeshittaRecording) {
    if (
      !window.confirm(
        `Delete ${r.voice}, ${peshittaName(
          peshittaBooks.find((b) => b.slug === r.book)!,
          "en",
          r.chapter,
        )}? The file is deleted from Firebase Storage too.`,
      )
    )
      return;
    try {
      await deleteObject(ref(storage, r.path));
    } catch (err) {
      // already gone is fine
      if ((err as { code?: string }).code !== "storage/object-not-found") {
        setError(err instanceof Error ? err.message : String(err));
        return;
      }
    }
    await fetch(`${API}?id=${r.id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-muted-foreground">
        The audio goes to Firebase Storage (peshitta/recordings/). The list is
        written to <code>data/peshitta-recordings.json</code>; the site shows
        the recordings after the next build, so commit and push that file. On
        the home page the voices are shown in the order they were first added.
      </p>

      {user && list.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Button type="button" variant="outline" size="sm" onClick={cacheAll}>
            Set the cache header on all files
          </Button>
          <span className="text-muted-foreground">
            {caching || `Browsers keep each file for a year: ${CACHE}.`}
          </span>
        </div>
      )}

      {!loading && !user && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
          Uploading needs a Firebase login.{" "}
          <Link href="/signin" className="text-primary underline">
            Sign in
          </Link>{" "}
          on this local site first.
        </p>
      )}

      <form
        onSubmit={add}
        className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
      >
        <h2 className="font-medium">Add a recording</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="book">Book</Label>
            <select
              id="book"
              value={book}
              onChange={(e) => {
                setBook(e.target.value);
                setChapter(1);
              }}
              className="h-9 w-full rounded-md border bg-white px-2 text-sm"
            >
              {peshittaBooks.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {peshittaName(b, "en")}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="chapter">Chapter</Label>
            <select
              id="chapter"
              value={chapter}
              onChange={(e) => setChapter(+e.target.value)}
              className="h-9 w-full rounded-md border bg-white px-2 text-sm"
            >
              {Array.from({ length: current.chapters }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="voice">Voice</Label>
            <Input
              id="voice"
              list="voices"
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              required
            />
            <datalist id="voices">
              {voices.map((v) => (
                <option key={v} value={v} />
              ))}
            </datalist>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="courtesy">Courtesy of (optional)</Label>
            <Input
              id="courtesy"
              list="courtesies"
              value={courtesy}
              onChange={(e) => setCourtesy(e.target.value)}
            />
            <datalist id="courtesies">
              {courtesies.map((v) => (
                <option key={v} value={v} />
              ))}
            </datalist>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Short description</Label>
          <Textarea
            id="description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="file">Audio file</Label>
          <Input
            key={fileKey}
            id="file"
            type="file"
            accept="audio/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            required
          />
          {file && (
            <p className="text-xs text-muted-foreground">
              {(file.size / 1e6).toFixed(1)} MB
            </p>
          )}
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <Button type="submit" disabled={!user || !file || progress !== null}>
          {progress !== null && <Loader2 className="animate-spin" />}
          {progress !== null ? `Uploading ${progress}%` : "Upload and add"}
        </Button>
      </form>

      <section className="space-y-3">
        <h2 className="font-medium">Recordings ({list.length})</h2>
        {list.map((r) => {
          const b = peshittaBooks.find((x) => x.slug === r.book)!;
          return (
            <div
              key={r.id}
              className="space-y-2 rounded-xl border bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link
                  href={chapterPath(r.book, r.chapter)}
                  className="font-medium text-primary hover:underline"
                >
                  {peshittaName(b, "en", r.chapter)}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {formatDuration(r.duration)} · {(r.size / 1e6).toFixed(1)} MB
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Input
                  defaultValue={r.voice}
                  aria-label="Voice"
                  onBlur={(e) =>
                    e.target.value !== r.voice &&
                    update(r, { voice: e.target.value })
                  }
                />
                <Input
                  defaultValue={r.courtesy ?? ""}
                  placeholder="Courtesy of"
                  aria-label="Courtesy of"
                  onBlur={(e) =>
                    e.target.value !== (r.courtesy ?? "") &&
                    update(r, { courtesy: e.target.value })
                  }
                />
              </div>
              <Textarea
                rows={2}
                defaultValue={r.description}
                placeholder="Short description"
                aria-label="Short description"
                onBlur={(e) =>
                  e.target.value !== r.description &&
                  update(r, { description: e.target.value })
                }
              />
              <div className="flex items-center gap-2">
                <audio
                  controls
                  preload="none"
                  src={r.url}
                  className="h-9 flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(r)}
                  aria-label="Delete"
                  title="Delete"
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          );
        })}
      </section>

      <p className="text-xs leading-relaxed text-muted-foreground">
        If the upload is refused, add to the Storage rules in the Firebase
        console (inside <code>match /b/&#123;bucket&#125;/o</code>), so that
        anyone can listen and only admins can upload:
      </p>
      <pre className="overflow-x-auto rounded-lg border bg-white p-3 text-xs">
        {`match /peshitta/recordings/{all=**} {
  allow read;
  allow write: if request.auth != null &&
    firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'admin';
}`}
      </pre>
    </div>
  );
}
