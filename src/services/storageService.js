
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

import { storage } from "../../firebase/config";
import { MAX_IMAGE_BYTES } from "./inspirationService";

/**
 * HAPPEN — Firebase Storage uploads for personal reference images.
 *
 * Storage is part of the configured Firebase project (storageBucket is set),
 * but the Storage product + its rules must be enabled in the Firebase Console
 * for this project. If it is not, uploads fail with an explicit, actionable
 * error instead of silently pretending to succeed — see `friendlyStorageError`.
 */

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export function validateImageFile(file) {
  if (!file) throw new Error("Please choose an image first.");
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Please upload a JPEG, PNG, WebP or AVIF image.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    const mb = (MAX_IMAGE_BYTES / (1024 * 1024)).toFixed(0);
    throw new Error(`Image is too large (max ${mb} MB). Please resize it first.`);
  }
  return true;
}

function friendlyStorageError(error) {
  const code = error?.code || "";
  const message = String(error?.message || "");

  if (code === "storage/unauthorized" || code === "storage/retry-limit-exceeded") {
    return new Error(
      "Upload blocked. Check your sign-in session and the Storage rules (storage.rules)."
    );
  }

  if (
    code === "storage/bucket-not-found" ||
    code === "storage/project-not-found" ||
    code === "storage/unknown" ||
    code === "storage/canceled" ||
    /bucket|service account|permission|403|401/i.test(message)
  ) {
    return new Error(
      "Firebase Storage is not available for this project yet. Enable it in " +
        "Firebase Console → Storage (and deploy storage.rules), then try again. " +
        "Your image was NOT saved."
    );
  }

  return new Error(error?.message || "Upload failed. Please try again.");
}

/** Upload a validated reference image and return its download URL. */
export async function uploadReferenceImage(uid, file) {
  validateImageFile(file);

  if (!uid) throw new Error("Please sign in to upload images.");

  const extension = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const safeExtension = ["jpg", "jpeg", "png", "webp", "avif"].includes(extension)
    ? extension
    : "jpg";

  const path = `users/${uid}/inspiration/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}.${safeExtension}`;

  const storageRef = ref(storage, path);

  try {
    const snapshot = await uploadBytes(storageRef, file, { contentType: file.type });
    return await getDownloadURL(snapshot.ref);
  } catch (error) {
    console.error("Reference upload failed:", error);
    throw friendlyStorageError(error);
  }
}

/** Best-effort cleanup of a previously uploaded reference image. */
export async function deleteReferenceImage(url) {
  if (!url || !url.includes("firebasestorage")) return;
  try {
    await deleteObject(ref(storage, url));
  } catch (error) {
    console.warn("Could not delete stored image:", error);
  }
}
