
import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  arrayUnion,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../../firebase/config";
import { createAdminNotification } from "./notificationService";

/**
 * HAPPEN — Moodboard sharing & admin feedback.
 *
 * A board becomes visible to administrators only when the customer sets
 * `isShared: true`. firestore.rules enforces this: admins can read
 * inspiration boards exclusively when `isShared == true`, and only admins
 * may write `adminFeedback` (customers can never alter it).
 */

const boardDoc = (ownerUid, boardId) =>
  doc(db, "users", ownerUid, "inspirationBoards", boardId);

/** Share a moodboard with the HAPPEN admins (+ raise a notification). */
export async function shareBoard(
  ownerUid,
  boardId,
  { ownerName = "", boardName = "", eventType = "", budgetExpectation = "", specialRequirements = "" }
) {
  await updateDoc(boardDoc(ownerUid, boardId), {
    isShared: true,
    sharedAt: serverTimestamp(),
    budgetExpectation: String(budgetExpectation || "").trim().slice(0, 120),
    specialRequirements: String(specialRequirements || "").trim().slice(0, 1200),
    updatedAt: serverTimestamp()
  });

  // A failed notification must never block the share itself.
  try {
    await createAdminNotification({
      type: "shared_board",
      planId: boardId,
      title: "Moodboard shared",
      body: `${ownerName || "A customer"} shared "${boardName || "a moodboard"}"${
        eventType ? ` (${eventType})` : ""
      } with the HAPPEN team.`,
      actorId: ownerUid,
      actorName: ownerName || ""
    });
  } catch (error) {
    console.warn("Share notification failed:", error);
  }

  return true;
}

/** Stop sharing — the board instantly disappears from the admin view. */
export async function unshareBoard(ownerUid, boardId) {
  await updateDoc(boardDoc(ownerUid, boardId), {
    isShared: false,
    sharedAt: null,
    updatedAt: serverTimestamp()
  });
  return true;
}

/** Admin: real-time list of every explicitly shared moodboard. */
export function subscribeSharedBoards(onData, onError) {
  const sharedQuery = query(
    collectionGroup(db, "inspirationBoards"),
    where("isShared", "==", true)
  );

  return onSnapshot(
    sharedQuery,
    (snapshot) => {
      const boards = snapshot.docs.map((d) => {
        const data = d.data();
        const path = d.ref.path.split("/"); // users/{uid}/inspirationBoards/{id}
        return {
          id: d.id,
          ownerUid: path[1],
          ...data,
          createdAt:
            data.createdAt && typeof data.createdAt.toMillis === "function"
              ? data.createdAt.toMillis()
              : data.createdAt || null,
          sharedAt:
            data.sharedAt && typeof data.sharedAt.toMillis === "function"
              ? data.sharedAt.toMillis()
              : data.sharedAt || null,
          feedbackAt:
            data.feedbackAt && typeof data.feedbackAt.toMillis === "function"
              ? data.feedbackAt.toMillis()
              : data.feedbackAt || null,
          adminFeedback: Array.isArray(data.adminFeedback) ? data.adminFeedback : [],
          palettes: Array.isArray(data.palettes) ? data.palettes : [],
          links: Array.isArray(data.links) ? data.links : []
        };
      });

      boards.sort((a, b) => (b.sharedAt || 0) - (a.sharedAt || 0));
      onData(boards);
    },
    (error) => {
      console.error("Error loading shared moodboards:", error);
      if (onError) onError(error);
    }
  );
}

/** Admin: real-time items of a shared board the admin has opened. */
export function subscribeSharedBoardItems(ownerUid, boardId, onData, onError) {
  const itemsQuery = query(
    collection(db, "users", ownerUid, "inspirationBoards", boardId, "items"),
    orderBy("position", "asc")
  );

  return onSnapshot(
    itemsQuery,
    (snapshot) => {
      const items = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          addedAt:
            data.addedAt && typeof data.addedAt.toMillis === "function"
              ? data.addedAt.toMillis()
              : data.addedAt || null
        };
      });
      onData(items);
    },
    (error) => {
      console.error("Error loading shared board items:", error);
      if (onError) onError(error);
    }
  );
}

/** Admin: append feedback to a shared board (admins only by rule). */
export async function addBoardFeedback(ownerUid, boardId, { text, author }) {
  const cleanText = String(text || "").trim().slice(0, 1200);
  if (!cleanText) throw new Error("Feedback cannot be empty.");

  await updateDoc(boardDoc(ownerUid, boardId), {
    adminFeedback: arrayUnion({
      id: `fb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      text: cleanText,
      author: String(author || "HAPPEN Team").slice(0, 80),
      createdAt: Date.now()
    }),
    feedbackAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

/** Admin: remove one feedback entry (customers can never write this field). */
export async function removeBoardFeedback(ownerUid, boardId, feedbackId) {
  const snapshot = await getDoc(boardDoc(ownerUid, boardId));
  if (!snapshot.exists()) throw new Error("Board not found.");

  const remaining = (snapshot.data().adminFeedback || []).filter(
    (entry) => entry.id !== feedbackId
  );

  await updateDoc(boardDoc(ownerUid, boardId), {
    adminFeedback: remaining,
    feedbackAt: serverTimestamp()
  });
}
