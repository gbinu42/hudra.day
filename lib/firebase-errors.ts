/**
 * Plain-language messages for errors from Firebase (Auth, Firestore, Storage)
 * and from the browser, so that people see why something failed instead of
 * "Failed to submit recording" or "Firebase: Error (auth/invalid-credential).".
 */

function errorCode(error: unknown): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === "string") return code;
  }
  // Some wrapped errors only carry the code in the message, e.g.
  // "Firebase: Error (auth/invalid-credential)."
  const message = error instanceof Error ? error.message : String(error ?? "");
  const match = message.match(/\(([a-z-]+\/[a-z0-9-]+)\)/);
  return match ? match[1] : "";
}

function isOffline(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

const AUTH_MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "The email or password is not correct.",
  "auth/wrong-password": "The email or password is not correct.",
  "auth/user-not-found": "There is no account with this email address.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/missing-password": "Please enter your password.",
  "auth/email-already-in-use":
    "An account with this email address already exists. Sign in instead, or use “Forgot password”.",
  "auth/weak-password": "Please choose a longer password (at least 6 characters).",
  "auth/user-disabled": "This account has been disabled. Please contact us.",
  "auth/too-many-requests":
    "Too many attempts. Please wait a few minutes and try again.",
  "auth/network-request-failed":
    "Could not reach the server. Check your internet connection and try again.",
  "auth/popup-closed-by-user": "The Google sign-in window was closed before signing in finished.",
  "auth/cancelled-popup-request": "The Google sign-in window was closed before signing in finished.",
  "auth/popup-blocked":
    "Your browser blocked the Google sign-in window. Allow pop-ups for hudra.day and try again.",
  "auth/account-exists-with-different-credential":
    "This email address is already registered with a password. Sign in with your email and password.",
  "auth/operation-not-allowed": "This way of signing in is not enabled. Please contact us.",
  "auth/requires-recent-login": "Please sign out, sign in again and repeat this.",
  "auth/unauthorized-domain":
    "Signing in is not allowed from this address. Please use https://hudra.day.",
};

/** Message for a failed sign-in, sign-up or password reset. */
export function authErrorMessage(error: unknown, fallback: string): string {
  const code = errorCode(error);
  if (AUTH_MESSAGES[code]) return AUTH_MESSAGES[code];
  if (code === "permission-denied") {
    return "Your account was created, but your profile could not be saved. Please sign out, sign in again, and contact us if this keeps happening.";
  }
  if (isOffline()) return AUTH_MESSAGES["auth/network-request-failed"];
  return fallback;
}

/**
 * Message for a failed upload or save.
 * `action` completes the sentence "Could not …", e.g. "upload the recording".
 */
export function saveErrorMessage(error: unknown, action: string): string {
  const code = errorCode(error);
  const message = error instanceof Error ? error.message : "";

  if (error instanceof UploadTooLargeError) return error.message;

  switch (code) {
    case "storage/unauthorized":
    case "permission-denied":
      return `Could not ${action}: your account is not allowed to do this. If the file is very large, try a smaller one; otherwise sign out and in again, and contact us if it still fails.`;
    case "storage/unauthenticated":
    case "unauthenticated":
      return `Could not ${action}: you are no longer signed in. Please sign in again and retry.`;
    case "storage/canceled":
      return "The upload was cancelled.";
    case "storage/retry-limit-exceeded":
    case "unavailable":
    case "deadline-exceeded":
      return `Could not ${action}: the connection was lost or too slow. Check your internet connection and try again.`;
    case "storage/quota-exceeded":
    case "resource-exhausted":
      return `Could not ${action}: the site's storage limit has been reached. Please contact us.`;
    case "storage/invalid-checksum":
    case "storage/server-file-wrong-size":
      return `Could not ${action}: the file was damaged on the way. Please try again.`;
    case "not-found":
      return `Could not ${action}: it no longer exists. Reload the page and try again.`;
    case "invalid-argument":
      return `Could not ${action}: some of the details were not accepted. Please check the form and try again.`;
  }

  if (isOffline()) {
    return `Could not ${action}: you are offline. Check your internet connection and try again.`;
  }
  if (message && !message.startsWith("Firebase")) {
    return `Could not ${action}: ${message}`;
  }
  return `Could not ${action}. Please try again.`;
}

/** Thrown before uploading when a file is over the size limit. */
export class UploadTooLargeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UploadTooLargeError";
  }
}
