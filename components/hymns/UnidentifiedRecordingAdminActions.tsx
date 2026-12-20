"use client";

import { toast } from "sonner";
import { RecordingStatus, UnidentifiedRecording } from "@/lib/types/hymn";
import {
  recordingStatus,
  unidentifiedRecordingService,
} from "@/lib/unidentified-recording-services";
import { saveErrorMessage } from "@/lib/firebase-errors";
import { useAuth } from "@/lib/hooks/useAuth";
import { useUnidentifiedRecordingsEdit } from "@/components/hymns/UnidentifiedRecordingsClient";
import { Button } from "@/components/ui/button";
import { Check, Edit, Trash2, XCircle } from "lucide-react";

export default function UnidentifiedRecordingAdminActions({
  recording,
}: {
  recording: UnidentifiedRecording;
}) {
  const { userProfile } = useAuth();
  const { startEdit, refresh } = useUnidentifiedRecordingsEdit();
  const isAdmin = userProfile?.role === "admin";

  if (!isAdmin) {
    return null;
  }

  const status = recordingStatus(recording);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this recording?")) {
      return;
    }

    try {
      await unidentifiedRecordingService.delete(recording.id, recording.url);
      toast.success("Recording deleted.");
      await refresh();
    } catch (error) {
      console.error("Error deleting recording:", error);
      toast.error(saveErrorMessage(error, "delete the recording"));
    }
  };

  const handleStatus = async (next: RecordingStatus) => {
    try {
      await unidentifiedRecordingService.setStatus(recording.id, next);
      toast.success(
        next === "approved"
          ? "Recording approved. Everyone can see it now."
          : "Recording rejected. Only its contributor and admins can see it."
      );
      await refresh();
    } catch (error) {
      console.error("Error changing recording status:", error);
      toast.error(
        saveErrorMessage(
          error,
          next === "approved" ? "approve the recording" : "reject the recording"
        )
      );
    }
  };

  return (
    <div className="flex gap-1">
      {status !== "approved" && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleStatus("approved")}
          aria-label="Approve recording"
          title="Approve"
        >
          <Check className="h-4 w-4 text-green-600" />
        </Button>
      )}
      {status === "pending" && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleStatus("rejected")}
          aria-label="Reject recording"
          title="Reject"
        >
          <XCircle className="h-4 w-4 text-red-600" />
        </Button>
      )}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => startEdit(recording)}
        aria-label="Edit recording"
      >
        <Edit className="h-4 w-4 text-blue-500" />
      </Button>
      <Button variant="ghost" size="sm" onClick={handleDelete} aria-label="Delete recording">
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
}
