
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../../firebase/config";

const COLLECTION_NAME = "adminNotifications";

export const NOTIFICATION_TYPES = [
  "new_request",
  "customer_message",
  "modification_request"
];

/**
 * Create a persistent admin notification (Module 8).
 * Written by customers (and by the request service) — Firestore rules
 * restrict the shape so clients cannot abuse the collection.
 */
export async function createAdminNotification({
  type,
  planId = "",
  title,
  body,
  actorId = "",
  actorName = ""
}) {
  if (!NOTIFICATION_TYPES.includes(type)) {
    throw new Error("Invalid notification type.");
  }

  const cleanTitle = String(title || "").trim().slice(0, 140);
  const cleanBody = String(body || "").trim().slice(0, 500);

  if (!cleanTitle) throw new Error("Notification title is required.");

  const ref = await addDoc(collection(db, COLLECTION_NAME), {
    type,
    planId: String(planId || ""),
    title: cleanTitle,
    body: cleanBody,
    actorId: String(actorId || ""),
    actorName: String(actorName || ""),
    forRole: "admin",
    read: false,
    createdAt: serverTimestamp()
  });

  return ref.id;
}

/** Real-time stream of the most recent admin notifications. */
export function subscribeAdminNotifications(onNotifications, onError) {
  const notificationsQuery = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc"),
    limit(60)
  );

  return onSnapshot(
    notificationsQuery,
    (snapshot) => {
      const items = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          createdAt: data.createdAt?.toMillis
            ? data.createdAt.toMillis()
            : data.createdAt || null
        };
      });
      onNotifications(items);
    },
    (error) => {
      console.error("Error loading notifications:", error);
      if (onError) onError(error);
    }
  );
}

export async function markNotificationRead(id) {
  if (!id) return;
  await updateDoc(doc(db, COLLECTION_NAME, id), { read: true });
}

export async function markNotificationsRead(ids) {
  const valid = (ids || []).filter(Boolean);
  // Firestore batches support up to 500 operations — handled by callers
  // for larger sets; the admin UI marks at most 60 at a time.
  const { writeBatch } = await import("firebase/firestore");
  const batch = writeBatch(db);

  valid.slice(0, 500).forEach((id) => {
    batch.update(doc(db, COLLECTION_NAME, id), { read: true });
  });

  await batch.commit();
  return valid.length;
}
