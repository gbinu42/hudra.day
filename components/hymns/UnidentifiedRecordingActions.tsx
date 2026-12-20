"use client";

import { UnidentifiedRecording } from "@/lib/types/hymn";
import UnidentifiedRecordingAdminActions from "@/components/hymns/UnidentifiedRecordingAdminActions";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { isHttpUrl, openExternal } from "@/lib/safe-url";

export default function UnidentifiedRecordingActions({
  recording,
}: {
  recording: UnidentifiedRecording;
}) {
  const showOpen =
    (recording.type === "audio" || recording.type === "video") &&
    isHttpUrl(recording.originalUrl) &&
    !recording.originalUrl!.includes("firebasestorage.googleapis.com");

  return (
    <div className="flex gap-2 shrink-0">
      {recording.type === "youtube" && isHttpUrl(recording.url) && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openExternal(recording.url)}
        >
          Watch
        </Button>
      )}
      {recording.type === "link" && isHttpUrl(recording.url) && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openExternal(recording.url)}
        >
          Visit
        </Button>
      )}
      {showOpen && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openExternal(recording.originalUrl)}
          className="flex items-center gap-1"
        >
          <ExternalLink className="h-4 w-4" />
          Open
        </Button>
      )}
      <UnidentifiedRecordingAdminActions recording={recording} />
    </div>
  );
}
