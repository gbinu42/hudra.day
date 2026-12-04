"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DEFAULT_FONTS, readerFont } from "@/lib/peshitta-fonts";
import {
  reportService,
  type Report,
  type ReportStatus,
} from "@/lib/report-services";
import { cn } from "@/lib/utils";

const STATUS: Record<ReportStatus, string> = {
  open: "Open",
  fixed: "Fixed",
  rejected: "Not a mistake",
};

/** Splits both texts into the words before, in and after the part where they differ */
function difference(a: string, b: string) {
  const x = a.split(/\s+/);
  const y = b.split(/\s+/);
  let start = 0;
  while (start < Math.min(x.length, y.length) && x[start] === y[start]) start++;
  let end = 0;
  while (
    end < Math.min(x.length, y.length) - start &&
    x[x.length - 1 - end] === y[y.length - 1 - end]
  )
    end++;
  return [x, y].map((w) => [
    w.slice(0, start).join(" "),
    w.slice(start, w.length - end).join(" "),
    w.slice(w.length - end).join(" "),
  ]);
}

export default function ReportsManager() {
  const [reports, setReports] = useState<Report[]>();
  const [filter, setFilter] = useState<ReportStatus>("open");
  const [error, setError] = useState("");

  const attempt = async (action: () => Promise<unknown>) => {
    setError("");
    try {
      await action();
      setReports(await reportService.getAll());
    } catch (e) {
      console.error("Reports:", e);
      setError(e instanceof Error ? e.message : String(e));
    }
  };
  useEffect(() => {
    attempt(async () => {});
  }, []);

  const shown = reports?.filter((r) => r.status === filter);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(STATUS) as ReportStatus[]).map((s) => (
          <Button
            key={s}
            size="sm"
            variant={s === filter ? "default" : "outline"}
            aria-pressed={s === filter}
            onClick={() => setFilter(s)}
          >
            {STATUS[s]}
            {reports && ` (${reports.filter((r) => r.status === s).length})`}
          </Button>
        ))}
      </div>
      {error && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {error}
        </p>
      )}
      {!shown && !error && <p className="text-muted-foreground">Loading...</p>}
      {shown?.length === 0 && (
        <p className="text-muted-foreground">No reports here.</p>
      )}
      <ul className="divide-y divide-gray-200">
        {shown?.map((r) => {
          const syriac = r.column === "s";
          const changed = r.correction !== r.text;
          const [old, corrected] = difference(r.text, r.correction);
          const line = (label: string, parts: string[], mark: string) => (
            <div>
              <div className="text-xs text-muted-foreground">{label}</div>
              <p
                lang={syriac ? "syc" : "ml"}
                dir={syriac ? "rtl" : "ltr"}
                className={cn(
                  "whitespace-pre-wrap break-words text-black",
                  readerFont(r.column, DEFAULT_FONTS[r.column]).className,
                  syriac ? "text-2xl leading-relaxed" : "leading-relaxed",
                )}
              >
                {parts[0]}{" "}
                {parts[1] && (
                  <mark className={cn("rounded px-1", mark)}>{parts[1]}</mark>
                )}{" "}
                {parts[2]}
              </p>
            </div>
          );
          return (
            <li key={r.id} className="space-y-3 py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <Link
                  href={r.path.startsWith("/peshitta/") ? r.path : "/peshitta"}
                  target="_blank"
                  className="text-primary hover:underline"
                >
                  {r.place}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {r.name && `${r.name}, `}
                  {r.createdAt.toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
              {line("Text", changed ? old : [r.text, "", ""], "bg-red-100")}
              {changed && line("Correction", corrected, "bg-green-100")}
              {r.note && (
                <div>
                  <div className="text-xs text-muted-foreground">Note</div>
                  <p className="whitespace-pre-wrap break-words">{r.note}</p>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {(Object.keys(STATUS) as ReportStatus[])
                  .filter((s) => s !== r.status)
                  .map((s) => (
                    <Button
                      key={s}
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        attempt(() => reportService.setStatus(r.id, s))
                      }
                    >
                      {STATUS[s]}
                    </Button>
                  ))}
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => {
                    if (confirm("Delete this report?"))
                      attempt(() => reportService.delete(r.id));
                  }}
                >
                  Delete
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
