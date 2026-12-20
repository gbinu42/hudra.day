import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  type DocumentData,
  type QuerySnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import { deleteFileByUrl, fileExtension, uploadFileWithProgress } from "./storage-upload";
import {
  CreateUnidentifiedRecordingData,
  RecordingStatus,
  UnidentifiedRecording,
} from "./types/hymn";

function parseRecordingDoc(
  docId: string,
  data: DocumentData
): UnidentifiedRecording {
  return {
    id: docId,
    ...data,
    createdAt:
      data.createdAt?.toDate?.() || new Date(data.createdAt || Date.now()),
  } as UnidentifiedRecording;
}

/** Recordings from before reviews began have no status: they count as approved. */
export function recordingStatus(recording: { status?: RecordingStatus }): RecordingStatus {
  return recording.status || "approved";
}

function withoutUndefined<T extends object>(data: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined)
  ) as Partial<T>;
}

export const unidentifiedRecordingService = {
  async getAll(): Promise<UnidentifiedRecording[]> {
    const recordingsQuery = query(
      collection(db, "unidentifiedRecordings"),
      orderBy("createdAt", "desc")
    );
    const snapshot: QuerySnapshot<DocumentData> =
      await getDocs(recordingsQuery);
    return snapshot.docs.map((docSnap) =>
      parseRecordingDoc(docSnap.id, docSnap.data())
    );
  },

  /**
   * Save a new recording. A file, if any, is uploaded first and the record is
   * written once, with the file's address, so a failed upload leaves nothing
   * half-made behind. Returns the saved recording.
   */
  async submit(
    recordingData: CreateUnidentifiedRecordingData,
    file?: File | null,
    onProgress?: (percent: number) => void
  ): Promise<UnidentifiedRecording> {
    const docRef = doc(collection(db, "unidentifiedRecordings"));
    let url = recordingData.url;

    if (file && (recordingData.type === "audio" || recordingData.type === "video")) {
      url = await this.uploadFile(docRef.id, file, recordingData.type, onProgress);
    }

    const createdAt = new Date();
    const newRecording = withoutUndefined({ ...recordingData, url, createdAt });

    try {
      await setDoc(docRef, newRecording);
    } catch (error) {
      // Don't leave an orphaned file behind when the record can't be saved.
      if (url !== recordingData.url) {
        await deleteFileByUrl(url).catch(() => undefined);
      }
      throw error;
    }

    return { id: docRef.id, ...newRecording, createdAt } as UnidentifiedRecording;
  },

  async updateFields(
    recordingId: string,
    fields: Partial<CreateUnidentifiedRecordingData>
  ): Promise<void> {
    await updateDoc(
      doc(db, "unidentifiedRecordings", recordingId),
      withoutUndefined(fields)
    );
  },

  async setStatus(recordingId: string, status: RecordingStatus): Promise<void> {
    await updateDoc(doc(db, "unidentifiedRecordings", recordingId), { status });
  },

  async uploadFile(
    recordingId: string,
    file: File,
    folder: "audio" | "video",
    onProgress?: (percent: number) => void
  ): Promise<string> {
    const path = `unidentified-recordings/${recordingId}/${folder}/${Date.now()}.${fileExtension(file, folder === "audio" ? "mp3" : "mp4")}`;
    return uploadFileWithProgress(path, file, folder, onProgress);
  },

  async deleteStorageFile(fileUrl?: string): Promise<void> {
    try {
      await deleteFileByUrl(fileUrl);
    } catch (error) {
      console.error("Error deleting storage file:", error);
    }
  },

  async delete(recordingId: string, fileUrl?: string): Promise<void> {
    await deleteDoc(doc(db, "unidentifiedRecordings", recordingId));
    await this.deleteStorageFile(fileUrl);
  },
};
