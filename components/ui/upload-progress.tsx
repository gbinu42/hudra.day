"use client";

/** A thin bar and a line of text while a file is being uploaded. */
export function UploadProgress({
  percent,
  fileName,
}: {
  percent: number;
  fileName?: string;
}) {
  return (
    <div className="space-y-1" role="status" aria-live="polite">
      <div
        className="h-2 w-full rounded bg-muted overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {percent < 100
          ? `Uploading${fileName ? ` “${fileName}”` : ""}: ${percent}%. Please keep this page open until it finishes.`
          : "Upload finished, saving…"}
      </p>
    </div>
  );
}

/** An error that stays in the form (a toast disappears after a few seconds). */
export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-2"
      role="alert"
    >
      {message}
    </p>
  );
}
