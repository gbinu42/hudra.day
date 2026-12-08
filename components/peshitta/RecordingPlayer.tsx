"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

/**
 * An audio player that fetches nothing until play is pressed: some browsers ignore preload="none" and still read the
 * start of the file, so the audio element gets its address only on the first press of the play button standing in for it.
 * Without the browser's download button or "Save audio as" menu; this only hides the ways to save, the file's address
 * is still in the page. The files are served with "public, max-age=31536000, immutable", so a browser keeps what it has
 * played.
 */
export default function RecordingPlayer({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);

  // address and play() in the same click, so that browsers that allow sound only after a tap allow it here
  const start = () => {
    const a = audio.current;
    if (!a) return;
    a.src = src;
    a.play().catch(() => {});
    setStarted(true);
  };

  return (
    <>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the recording"
          className="flex h-10 w-full items-center gap-2.5 rounded-full bg-gray-100 px-3 text-sm text-gray-700 transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Play className="ms-0.5 size-3.5 fill-current" aria-hidden />
          </span>
          Play
        </button>
      )}
      <audio
        ref={audio}
        controls
        controlsList="nodownload"
        preload="none"
        hidden={!started}
        onContextMenu={(e) => e.preventDefault()}
        className="h-10 w-full"
      />
    </>
  );
}
