import { Mic } from "lucide-react";
import {
  formatDuration,
  type PeshittaRecording,
} from "@/lib/peshitta-recordings";
import { cn } from "@/lib/utils";
import RecordingPlayer from "./RecordingPlayer";

/** The recordings of a chapter, above its text. Nothing is downloaded until a reader presses play (see RecordingPlayer). */
export default function ChapterRecordings({
  recordings,
  className,
}: {
  recordings: PeshittaRecording[];
  className?: string;
}) {
  if (!recordings.length) return null;
  return (
    <section
      aria-label="Audio recordings"
      className={cn(
        "space-y-4 rounded-xl border border-gray-200 bg-white px-4 py-4 shadow-sm sm:px-6",
        className,
      )}
    >
      <h2 className="flex items-center gap-2 font-medium">
        <Mic className="size-4 text-primary" aria-hidden />
        Audio recordings
      </h2>
      {recordings.map((r) => (
        <div key={r.id} className="space-y-2">
          <RecordingPlayer src={r.url} />
          <div className="px-1">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-medium">{r.voice}</span>
              {r.courtesy && (
                <span className="text-sm text-muted-foreground">
                  Courtesy of {r.courtesy}
                </span>
              )}
              {r.duration && (
                <span className="ms-auto text-sm text-muted-foreground">
                  {formatDuration(r.duration)}
                </span>
              )}
            </p>
            {r.description && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {r.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
