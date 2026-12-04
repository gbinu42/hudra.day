import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import app, { db } from "@/lib/firebase";
import type { Column } from "@/lib/peshitta-fonts";

/*
 * Mistakes that readers report in the texts, in the collection "reports".
 * Anyone may send one, without an account; only admins may read them. The rules in the Firebase console need:
 *
 *   match /reports/{id} {
 *     function admin() {
 *       return request.auth != null &&
 *         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
 *     }
 *     function short(field, size) {
 *       return request.resource.data[field] is string && request.resource.data[field].size() <= size;
 *     }
 *     allow create: if request.resource.data.keys().hasOnly(
 *         ['path', 'place', 'column', 'text', 'correction', 'note', 'name', 'status', 'createdAt'])
 *       && short('path', 100) && short('place', 100) && short('column', 1)
 *       && short('text', 3000) && short('correction', 3000)
 *       && short('note', 1000) && short('name', 100)
 *       && request.resource.data.status == 'open'
 *       && request.resource.data.createdAt is timestamp;
 *     allow read, update, delete: if admin();
 *   }
 */

export type ReportStatus = "open" | "fixed" | "rejected";

export interface NewReport {
  /** "/peshitta/mark/1#v5" */
  path: string;
  /** "Mark 1:5, Mosul Peshitta" */
  place: string;
  /** Which of the texts */
  column: Column;
  /** The words as they stand, a whole verse or a part of it */
  text: string;
  /** The same as the reader would have them; not changed if the reader only says what is wrong */
  correction: string;
  note: string;
  name: string;
}

export interface Report extends NewReport {
  id: string;
  status: ReportStatus;
  createdAt: Date;
}

export const reportService = {
  /**
   * Sent with fetch and not with the SDK, whose addDoc never ends without a connection.
   * `id` stays the same when a report is sent again, so that it is stored once.
   */
  async send(id: string, report: NewReport): Promise<void> {
    const { projectId, apiKey } = app.options;
    const response = await fetch(
      `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/reports?documentId=${id}&key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          fields: {
            ...Object.fromEntries(
              Object.entries({ ...report, status: "open" }).map(([k, v]) => [
                k,
                { stringValue: v.trim() },
              ]),
            ),
            createdAt: { timestampValue: new Date().toISOString() },
          },
        }),
      },
    );
    // 409: stored already, only the answer was lost
    if (!response.ok && response.status !== 409)
      throw new Error(`${response.status} ${await response.text()}`);
  },

  /** All reports, newest first (admins only) */
  async getAll(): Promise<Report[]> {
    const snapshot = await getDocs(
      query(collection(db, "reports"), orderBy("createdAt", "desc")),
    );
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        ...data,
        id: d.id,
        createdAt: data.createdAt.toDate(),
      } as Report;
    });
  },

  async setStatus(id: string, status: ReportStatus): Promise<void> {
    await updateDoc(doc(db, "reports", id), { status });
  },

  async delete(id: string): Promise<void> {
    await deleteDoc(doc(db, "reports", id));
  },
};
