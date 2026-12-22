
import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  getDocs,
  getDoc,
  writeBatch,
  serverTimestamp,
  increment
} from "firebase/firestore";

import { db } from "../../firebase/config";

/**
 * HAPPEN — Inspiration Board service (moodboards, items, favourites).
 *
 * Firestore layout (adapted to the existing HAPPEN project):
 *   users/{uid}/inspirationBoards/{boardId}
 *   users/{uid}/inspirationBoards/{boardId}/items/{itemId}
 *   users/{uid}/favorites/{inspirationId}
 *
 * Every function is scoped to an explicit uid — ownership is enforced both
 * here and in firestore.rules (the rules are the real gate).
 */

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_LINKS_PER_BOARD = 20;

const boardsCol = (uid) => collection(db, "users", uid, "inspirationBoards");
const boardDoc = (uid, boardId) => doc(db, "users", uid, "inspirationBoards", boardId);
const itemsCol = (uid, boardId) =>
  collection(db, "users", uid, "inspirationBoards", boardId, "items");
const itemDoc = (uid, boardId, itemId) =>
  doc(db, "users", uid, "inspirationBoards", boardId, "items", itemId);
const favoritesCol = (uid) => collection(db, "users", uid, "favorites");
const favoriteDoc = (uid, inspirationId) => doc(db, "users", uid, "favorites", inspirationId);

const millis = (value) =>
  value && typeof value.toMillis === "function" ? value.toMillis() : value || null;

const clean = (value, max) => String(value || "").trim().slice(0, max);

/* ── Boards ─────────────────────────────────────────────────────────── */

/** Real-time stream of the signed-in customer's own moodboards. */
export function subscribeBoards(uid, onData, onError) {
  const q = query(boardsCol(uid), orderBy("updatedAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const boards = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          createdAt: millis(data.createdAt),
          updatedAt: millis(data.updatedAt),
          sharedAt: millis(data.sharedAt),
          feedbackAt: millis(data.feedbackAt),
          adminFeedback: Array.isArray(data.adminFeedback) ? data.adminFeedback : [],
          palettes: Array.isArray(data.palettes) ? data.palettes : [],
          links: Array.isArray(data.links) ? data.links : []
        };
      });
      onData(boards);
    },
    (error) => {
      console.error("Error loading moodboards:", error);
      if (onError) onError(error);
    }
  );
}

/** Create a new private moodboard. Always starts unshared. */
export async function createBoard(uid, ownerName, { name, eventType, description }) {
  const boardName = clean(name, 80);
  if (!boardName) throw new Error("Please give your board a name.");

  const ref = await addDoc(boardsCol(uid), {
    ownerId: uid,
    ownerName: clean(ownerName, 120),
    name: boardName,
    eventType: clean(eventType, 60) || "Other",
    description: clean(description, 300),
    coverImage: "",
    palettes: [],
    notes: "",
    links: [],
    adminFeedback: [],
    isShared: false,
    sharedAt: null,
    budgetExpectation: "",
    specialRequirements: "",
    itemCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  return ref.id;
}

/** Rename / re-type / annotate a board (owner only). */
export async function updateBoard(uid, boardId, patch) {
  const safe = {};

  if ("name" in patch) {
    const name = clean(patch.name, 80);
    if (!name) throw new Error("Board name cannot be empty.");
    safe.name = name;
  }
  if ("eventType" in patch) safe.eventType = clean(patch.eventType, 60) || "Other";
  if ("description" in patch) safe.description = clean(patch.description, 300);
  if ("notes" in patch) safe.notes = clean(patch.notes, 4000);
  if ("palettes" in patch) safe.palettes = Array.isArray(patch.palettes) ? patch.palettes : [];
  if ("links" in patch) safe.links = Array.isArray(patch.links) ? patch.links : [];
  if ("coverImage" in patch) safe.coverImage = String(patch.coverImage || "");

  safe.updatedAt = serverTimestamp();

  await updateDoc(boardDoc(uid, boardId), safe);
}

/** Delete a board and everything inside it (owner only, confirmed in UI). */
export async function deleteBoard(uid, boardId) {
  const itemsSnapshot = await getDocs(itemsCol(uid, boardId));

  // Firestore batches support up to 500 operations.
  const docs = itemsSnapshot.docs;
  for (let i = 0; i < docs.length; i += 500) {
    const batch = writeBatch(db);
    docs.slice(i, i + 500).forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }

  await deleteDoc(boardDoc(uid, boardId));
}

/* ── Board items (saved inspirations & uploads) ────────────────────── */

export function subscribeBoardItems(uid, boardId, onData, onError) {
  const q = query(itemsCol(uid, boardId), orderBy("position", "asc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          addedAt: millis(data.addedAt)
        };
      });
      onData(items);
    },
    (error) => {
      console.error("Error loading board items:", error);
      if (onError) onError(error);
    }
  );
}

const writeItem = async (uid, boardId, itemId, item) => {
  const existing = await getDoc(itemDoc(uid, boardId, itemId));
  if (existing.exists()) {
    throw new Error("This inspiration is already saved to this board.");
  }

  const boardSnapshot = await getDoc(boardDoc(uid, boardId));
  if (!boardSnapshot.exists()) throw new Error("Board not found.");
  const position = Number(boardSnapshot.data().itemCount) || 0;

  await setDoc(itemDoc(uid, boardId, itemId), {
    ...item,
    position,
    addedAt: serverTimestamp()
  });

  await updateDoc(boardDoc(uid, boardId), {
    itemCount: increment(1),
    updatedAt: serverTimestamp(),
    ...(boardSnapshot.data().coverImage ? {} : { coverImage: item.imageUrl || "" })
  });

  return itemId;
};

/** Save a catalogue inspiration into a board (duplicate-safe). */
export async function addCatalogueItem(uid, boardId, inspiration) {
  if (!inspiration?.id) throw new Error("Missing inspiration.");

  return writeItem(uid, boardId, inspiration.id, {
    source: "catalogue",
    inspirationId: inspiration.id,
    title: clean(inspiration.title, 120),
    category: clean(inspiration.category, 60),
    imageUrl: String(inspiration.imageUrl || ""),
    description: clean(inspiration.description, 400),
    palette: Array.isArray(inspiration.palette) ? inspiration.palette : [],
    elements: Array.isArray(inspiration.elements) ? inspiration.elements : [],
    notes: ""
  });
}

/** Save a customer's own uploaded reference image into a board. */
export async function addUploadedReference(uid, boardId, { url, title, description }) {
  const itemId = `up_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return writeItem(uid, boardId, itemId, {
    source: "upload",
    inspirationId: itemId,
    title: clean(title, 120) || "My reference",
    category: "My Upload",
    imageUrl: String(url || ""),
    description: clean(description, 400),
    palette: [],
    elements: [],
    notes: ""
  });
}

export async function removeBoardItem(uid, boardId, itemId) {
  await deleteDoc(itemDoc(uid, boardId, itemId));
  await updateDoc(boardDoc(uid, boardId), {
    itemCount: increment(-1),
    updatedAt: serverTimestamp()
  });
}

/** Personal note attached to a single saved image. */
export async function updateBoardItem(uid, boardId, itemId, patch) {
  const safe = {};
  if ("notes" in patch) safe.notes = clean(patch.notes, 600);
  if ("title" in patch) safe.title = clean(patch.title, 120);
  safe.updatedAt = serverTimestamp();

  await updateDoc(itemDoc(uid, boardId, itemId), safe);
}

/** Persist a new arrangement order (drag & drop or move buttons). */
export async function reorderBoardItems(uid, boardId, orderedIds) {
  const batch = writeBatch(db);
  orderedIds.forEach((id, index) => {
    batch.update(itemDoc(uid, boardId, id), { position: index });
  });
  await batch.commit();
}

/* ── Favourites (heart button) ─────────────────────────────────────── */

export function subscribeFavorites(uid, onData, onError) {
  return onSnapshot(
    favoritesCol(uid),
    (snapshot) => {
      onData(new Set(snapshot.docs.map((d) => d.id)));
    },
    (error) => {
      console.error("Error loading favourites:", error);
      if (onError) onError(error);
    }
  );
}

export async function setFavorite(uid, inspirationId, favorite) {
  if (favorite) {
    await setDoc(favoriteDoc(uid, inspirationId), {
      inspirationId,
      addedAt: serverTimestamp()
    });
  } else {
    await deleteDoc(favoriteDoc(uid, inspirationId));
  }
}

/* ── Board-level extras ────────────────────────────────────────────── */

export async function saveBoardNotes(uid, boardId, notes) {
  await updateBoard(uid, boardId, { notes });
}

export async function saveBoardPalettes(uid, boardId, palettes) {
  await updateBoard(uid, boardId, { palettes });
}

export async function saveBoardLinks(uid, boardId, links) {
  if (links.length > MAX_LINKS_PER_BOARD) {
    throw new Error(`A board can hold up to ${MAX_LINKS_PER_BOARD} reference links.`);
  }
  await updateBoard(uid, boardId, { links });
}
