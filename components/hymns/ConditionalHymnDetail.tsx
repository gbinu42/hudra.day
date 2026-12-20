"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/hooks/useAuth";
import HymnDetail from "@/components/hymns/HymnDetail";
import RecordingsClient from "@/components/hymns/RecordingsClient";
import ImagesClient from "@/components/hymns/ImagesClient";
import CommentsSection from "@/components/CommentsSection";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { Hymn, HymnImageGroup, HymnRecording } from "@/lib/types/hymn";
import { hymnService } from "@/lib/hymn-services";

type LiveParts = {
  recordings: HymnRecording[];
  hymnImageGroups: HymnImageGroup[];
};

function toDate(value: unknown): Date {
  if (value && typeof value === "object" && "toDate" in value) {
    return (value as { toDate: () => Date }).toDate();
  }
  return new Date(value as string | number | Date);
}

interface ConditionalHymnDetailProps {
  hymn: Hymn;
  hymnId: string;
}

export default function ConditionalHymnDetail({
  hymn,
  hymnId,
}: ConditionalHymnDetailProps) {
  const { user, userProfile } = useAuth();
  const isAdmin = userProfile?.role === "admin";
  const [isClient, setIsClient] = useState(false);
  // The page is built ahead of time, so its recordings and images can be
  // out of date. Signed-in people (who can add to them) get the current ones,
  // which also lets contributors see their own recording waiting for review.
  const [live, setLive] = useState<LiveParts | null>(null);

  const refreshHymn = useCallback(async () => {
    try {
      const snapshot = await hymnService.getHymnById(hymnId);
      if (!snapshot.exists()) return;
      const data = snapshot.data();
      setLive({
        recordings: (data.recordings || []).map((rec: HymnRecording) => ({
          ...rec,
          createdAt: toDate(rec.createdAt),
        })),
        hymnImageGroups: data.hymnImageGroups || [],
      });
    } catch (error) {
      console.error("Error loading the current hymn:", error);
    }
  }, [hymnId]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (user) void refreshHymn();
  }, [user, refreshHymn]);

  const recordings = live?.recordings ?? hymn.recordings;
  const imageGroups = live?.hymnImageGroups ?? hymn.hymnImageGroups;

  if (!isClient) {
    // Server-side rendering: show recordings for everyone
    return (
      <>
        <HymnDetail
          hymn={hymn}
          showEditButton={false}
          hideImages={false}
          hideRecordings={false}
          currentUserId={undefined}
          userRole={undefined}
        />
        {/* Comments section visible on SSR */}
        <div className="mt-8">
          <CommentsSection resourceType="hymn" resourceId={hymnId} />
        </div>
      </>
    );
  }

  // Client-side: show recordings for non-logged-in users, manager for logged-in users
  return (
    <>
      {isAdmin && (
        <div className="mb-4 flex justify-end">
          <Button asChild variant="outline">
            <Link href={`/hymns/${hymnId}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Hymn
            </Link>
          </Button>
        </div>
      )}
      <HymnDetail
        hymn={hymn}
        showEditButton={false}
        hideImages={false}
        hideRecordings={!!user} // Hide recordings if user is logged in
        currentUserId={undefined}
        userRole={undefined}
      />

      {/* Show management interfaces only for logged-in users */}
      {user && (
        <div className="mt-8 space-y-8">
          <ImagesClient
            hymnId={hymnId}
            imageGroups={imageGroups}
            onUpdate={refreshHymn}
          />
          <RecordingsClient
            hymnId={hymnId}
            recordings={recordings}
            onUpdate={refreshHymn}
            hymnName={hymn.titles.find((t) => t.language?.toLowerCase() === "english")?.title || "Untitled"}
          />
        </div>
      )}

      {/* Comments section always visible */}
      <div className="mt-8">
        <CommentsSection resourceType="hymn" resourceId={hymnId} />
      </div>
    </>
  );
}
