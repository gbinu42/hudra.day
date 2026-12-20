"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Comment } from "@/lib/types/comment";
import { UnidentifiedRecording } from "@/lib/types/hymn";
import { useAuth } from "@/lib/hooks/useAuth";
import {
  recordingStatus,
  unidentifiedRecordingService,
} from "@/lib/unidentified-recording-services";
import UnidentifiedRecordingCard from "@/components/hymns/UnidentifiedRecordingCard";
import UnidentifiedRecordingSubmitCard from "@/components/hymns/UnidentifiedRecordingSubmitCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UnidentifiedRecordingsEditContextValue {
  startEdit: (recording: UnidentifiedRecording) => void;
  /** Reload the list after an admin approves, rejects or deletes. */
  refresh: () => Promise<void>;
}

const UnidentifiedRecordingsEditContext =
  createContext<UnidentifiedRecordingsEditContextValue | null>(null);

export function useUnidentifiedRecordingsEdit() {
  const context = useContext(UnidentifiedRecordingsEditContext);
  if (!context) {
    throw new Error(
      "useUnidentifiedRecordingsEdit must be used within UnidentifiedRecordingsClient"
    );
  }
  return context;
}

interface UnidentifiedRecordingsClientProps {
  recordings: UnidentifiedRecording[];
  commentsByRecordingId: Record<string, Comment[]>;
}

export default function UnidentifiedRecordingsClient({
  recordings: initialRecordings,
  commentsByRecordingId,
}: UnidentifiedRecordingsClientProps) {
  const { user, userProfile } = useAuth();
  const isAdmin = userProfile?.role === "admin";
  const [editingRecording, setEditingRecording] =
    useState<UnidentifiedRecording | null>(null);
  // The page is built ahead of time; the list is read again in the browser so
  // that recordings added since the last build show up.
  const [recordings, setRecordings] =
    useState<UnidentifiedRecording[]>(initialRecordings);

  const refresh = useCallback(async () => {
    try {
      setRecordings(await unidentifiedRecordingService.getAll());
    } catch (error) {
      console.error("Error loading unidentified recordings:", error);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Approved recordings are for everyone; a recording waiting for review (or
  // not approved) only for the person who sent it and for admins.
  const visibleRecordings = recordings.filter(
    (recording) =>
      recordingStatus(recording) === "approved" ||
      isAdmin ||
      (!!user && recording.contributorId === user.uid)
  );

  return (
    <UnidentifiedRecordingsEditContext.Provider
      value={{
        startEdit: (recording) => {
          setEditingRecording(recording);
          document
            .getElementById("unidentified-recording-submit")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        },
        refresh,
      }}
    >
      <div className="space-y-4">
        <Card>
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-lg">Recordings</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            {visibleRecordings.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No unidentified recordings yet. Be the first to submit one!
              </p>
            ) : (
              <div className="space-y-4">
                {visibleRecordings.map((recording, index) => (
                  <UnidentifiedRecordingCard
                    key={recording.id}
                    number={visibleRecordings.length - index}
                    recording={recording}
                    isOwn={!!user && recording.contributorId === user.uid}
                    initialComments={
                      commentsByRecordingId[recording.id] || []
                    }
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div id="unidentified-recording-submit">
          <UnidentifiedRecordingSubmitCard
            editingRecording={editingRecording}
            onEditingRecordingChange={setEditingRecording}
            onSaved={async (saved) => {
              if (saved) {
                // Show it at once, even before the list has been read again.
                setRecordings((current) => [
                  saved,
                  ...current.filter((r) => r.id !== saved.id),
                ]);
              }
              await refresh();
              if (saved) {
                document
                  .getElementById(`recording-${saved.id}`)
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }}
          />
        </div>
      </div>
    </UnidentifiedRecordingsEditContext.Provider>
  );
}
