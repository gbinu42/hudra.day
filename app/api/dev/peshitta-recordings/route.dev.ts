import { NextRequest, NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { randomUUID } from "crypto";
import { getPeshittaBook } from "@/lib/peshitta";
import {
  getRecordings,
  RECORDINGS_FILE,
} from "@/lib/peshitta-recordings-data";
import type { PeshittaRecording } from "@/lib/peshitta-recordings";

/**
 * Keeps data/peshitta-recordings.json while running `npm run dev`. The audio itself is uploaded to Firebase Storage
 * by the dev page; this only writes the list, which the static build reads. Not part of the production export.
 */

const save = (list: PeshittaRecording[]) =>
  writeFile(RECORDINGS_FILE, JSON.stringify(list, null, 2) + "\n");

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function GET() {
  return NextResponse.json(getRecordings());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const book = getPeshittaBook(text(body.book));
  const chapter = Number(body.chapter);
  if (!book || !(chapter >= 1 && chapter <= book.chapters))
    return NextResponse.json({ error: "No such chapter" }, { status: 400 });
  if (!text(body.voice) || !text(body.url) || !text(body.path))
    return NextResponse.json(
      { error: "Voice and file are needed" },
      { status: 400 },
    );
  const recording: PeshittaRecording = {
    id: randomUUID(),
    book: book.slug,
    chapter,
    voice: text(body.voice),
    description: text(body.description),
    ...(text(body.courtesy) && { courtesy: text(body.courtesy) }),
    url: text(body.url),
    path: text(body.path),
    type: text(body.type) || "audio/mpeg",
    ...(Number(body.duration) > 0 && { duration: Number(body.duration) }),
    size: Number(body.size) || 0,
    added: new Date().toISOString(),
  };
  await save([...getRecordings(), recording]);
  return NextResponse.json(recording);
}

/** change voice, description or courtesy */
export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const list = getRecordings();
  const r = list.find((x) => x.id === body.id);
  if (!r) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (typeof body.voice === "string" && text(body.voice))
    r.voice = text(body.voice);
  if (typeof body.description === "string")
    r.description = text(body.description);
  if (typeof body.courtesy === "string") {
    if (text(body.courtesy)) r.courtesy = text(body.courtesy);
    else delete r.courtesy;
  }
  await save(list);
  return NextResponse.json(r);
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  const list = getRecordings();
  if (!list.some((r) => r.id === id))
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  await save(list.filter((r) => r.id !== id));
  return NextResponse.json({ ok: true });
}
