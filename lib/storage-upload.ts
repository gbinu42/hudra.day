import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { auth, storage } from "./firebase";
import { UploadTooLargeError } from "./firebase-errors";
import { formatFileSize } from "./format-file-size";

/** Largest file a visitor may upload, by kind. Keep in step with the Storage rules. */
export const MAX_UPLOAD_BYTES = {
  audio: 200 * 1024 * 1024,
  video: 500 * 1024 * 1024,
  images: 25 * 1024 * 1024,
  // Book page scans (the Storage rules have allowed at most 20 MB).
  pages: 20 * 1024 * 1024,
} as const;

export type UploadKind = keyof typeof MAX_UPLOAD_BYTES;

const TYPE_BY_EXTENSION: Record<string, string> = {
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  wav: "audio/wav",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  opus: "audio/ogg",
  flac: "audio/flac",
  webm: "audio/webm",
  mka: "audio/x-matroska",
  amr: "audio/amr",
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  mkv: "video/x-matroska",
  avi: "video/x-msvideo",
  ogv: "video/ogg",
  "3gp": "video/3gpp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
};

export function fileExtension(file: File, fallback = "bin"): string {
  const parts = file.name.split(".");
  const ext = parts.length > 1 ? parts.pop()!.toLowerCase() : "";
  return /^[a-z0-9]{1,5}$/.test(ext) ? ext : fallback;
}

/**
 * The content type stored with the file. Browsers leave File.type empty for
 * some formats (.opus, .mkv, .amr on many systems), and the Storage rules and
 * players both go by it, so fill it in from the extension.
 */
export function contentTypeOf(file: File, kind: UploadKind): string {
  const ext = fileExtension(file, "");
  // A WebM file chosen as audio is audio, even if the browser calls it video/webm.
  if (kind === "audio" && ext === "webm") return "audio/webm";
  if (file.type) return file.type;
  return TYPE_BY_EXTENSION[ext] || "application/octet-stream";
}

export function checkUploadSize(file: File, kind: UploadKind): void {
  const max = MAX_UPLOAD_BYTES[kind];
  if (file.size > max) {
    throw new UploadTooLargeError(
      `“${file.name}” is ${formatFileSize(file.size)}. Files of this kind can be at most ${formatFileSize(max)}. Please ${kind === "audio" || kind === "video" ? "shorten or compress it" : "save it at a smaller size"} and try again.`
    );
  }
  if (file.size === 0) {
    throw new UploadTooLargeError(`“${file.name}” is empty. Please choose another file.`);
  }
}

/**
 * Upload a file to Firebase Storage and return its download URL.
 * `onProgress` gets the share uploaded so far, 0 to 100.
 */
export function uploadFileWithProgress(
  path: string,
  file: File,
  kind: UploadKind,
  onProgress?: (percent: number) => void
): Promise<string> {
  checkUploadSize(file, kind);
  const uid = auth.currentUser?.uid;
  const task = uploadBytesResumable(ref(storage, path), file, {
    contentType: contentTypeOf(file, kind),
    // Lets the Storage rules allow people to remove their own uploads.
    ...(uid ? { customMetadata: { uploadedBy: uid } } : {}),
  });
  return new Promise((resolve, reject) => {
    task.on(
      "state_changed",
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          onProgress(
            Math.floor((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
          );
        }
      },
      reject,
      () => {
        getDownloadURL(task.snapshot.ref).then(resolve, reject);
      }
    );
  });
}

/**
 * Delete a file in Firebase Storage given its download URL. Anything that is
 * not one of our Storage URLs (YouTube, outside links, "pending") is ignored.
 */
export async function deleteFileByUrl(fileUrl?: string | null): Promise<void> {
  if (!fileUrl || !fileUrl.startsWith("https://firebasestorage.googleapis.com/")) {
    return;
  }
  try {
    await deleteObject(ref(storage, fileUrl));
  } catch (error) {
    // A file that is already gone is not a problem.
    if ((error as { code?: string })?.code === "storage/object-not-found") return;
    throw error;
  }
}
