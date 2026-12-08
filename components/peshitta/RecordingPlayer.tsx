"use client";

/** An audio player without the browser's download button or "Save audio as" menu. preload="none": nothing is fetched until play is pressed. This only hides the ways to save; the file's address is still in the page. */
export default function RecordingPlayer({ src }: { src: string }) {
  return (
    <audio
      controls
      controlsList="nodownload"
      preload="none"
      src={src}
      onContextMenu={(e) => e.preventDefault()}
      className="h-10 w-full"
    />
  );
}
