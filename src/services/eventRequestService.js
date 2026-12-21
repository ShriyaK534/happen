
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../../firebase/config";
import { createAdminNotification } from "./notificationService";

const PLAN_COLLECTION = "eventPlans";
const MESSAGE_COLLECTION = "messages";

// Every status a request can hold inside the HAPPEN admin system.
export const REQUEST_STATUSES = [
  "pending",
  "accepted",
  "rejected",
  "changes_requested"
];

const GST_RATE = 0.18;

const toAmount = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
};

/**
 * Compute totals for an admin revised quotation.
 * Kept identical in shape to the customer's `estimate` object so both
 * can be rendered by the same UI.
 */
export function computeQuoteTotals({
  guests = 0,
  venue = 0,
  catering = 0,
  decoration = 0,
  services = 0,
  other = 0,
  taxes = null
}) {
  const safeGuests = Math.max(0, Number(guests) || 0);
  const base =
    toAmount(venue) +
    toAmount(catering) +
    toAmount(decoration) +
    toAmount(services) +
    toAmount(other);

  // Taxes default to 18% GST but the admin can override them.
  const computedTaxes =
    taxes === null || taxes === undefined
      ? Math.round(base * GST_RATE)
      : toAmount(taxes);

  const total = base + computedTaxes;

  return {
    guests: safeGuests,
    venue: toAmount(venue),
    catering: toAmount(catering),
    decoration: toAmount(decoration),
    services: toAmount(services),
    other: toAmount(other),
    subtotal: base,
    taxes: computedTaxes,
    total,
    perGuest: safeGuests > 0 ? Math.round(total / safeGuests) : 0
  };
}

/**
 * Validate + normalise a quotation coming from the admin form.
 * Returns { ok, error, value } so callers can show friendly errors.
 */
export function validateQuotation(quote = {}) {
  const fields = ["venue", "catering", "decoration", "services", "other"];

  for (const field of fields) {
    if (quote[field] !== undefined && quote[field] !== "") {
      const n = Number(quote[field]);
      if (!Number.isFinite(n) || n < 0) {
        return {
          ok: false,
          error: `Please enter a valid amount for ${field}.`
        };
      }
    }
  }

  const note = String(quote.note || "").trim();
  if (note.length > 600) {
    return { ok: false, error: "Admin note must be 600 characters or fewer." };
  }

  const totals = computeQuoteTotals({
    guests: quote.guests,
    venue: quote.venue,
    catering: quote.catering,
    decoration: quote.decoration,
    services: quote.services,
    other: quote.other,
    taxes: quote.taxes === "" || quote.taxes === undefined ? null : quote.taxes
  });

  return {
    ok: true,
    value: {
      ...totals,
      note,
      revisedAt: serverTimestamp(),
      revisedBy: quote.revisedBy || ""
    }
  };
}

/**
 * Persist the admin's revised quotation on the request document.
 * The customer's original `estimate` field is never touched.
 */
export async function saveQuotation(planId, quote) {
  if (!planId) throw new Error("Missing request id.");

  const validated = validateQuotation(quote);
  if (!validated.ok) throw new Error(validated.error);

  await updateDoc(doc(db, PLAN_COLLECTION, planId), {
    adminQuote: validated.value,
    adminQuoteAt: serverTimestamp()
  });

  return validated.value;
}

/** Change a request's status (admin only — enforced by Firestore rules too). */
export async function setRequestStatus(planId, status, extra = {}) {
  if (!planId) throw new Error("Missing request id.");
  if (!REQUEST_STATUSES.includes(status)) {
    throw new Error("Invalid request status.");
  }

  await updateDoc(doc(db, PLAN_COLLECTION, planId), {
    status,
    decidedAt: serverTimestamp(),
    ...extra
  });
}

/**
 * Ask the customer to revise their requirements.
 * Status becomes `changes_requested` and the note is stored on the doc.
 */
export async function requestModification(planId, note, requestedBy = "") {
  const cleanNote = String(note || "").trim();

  if (!cleanNote) {
    throw new Error("Please describe the changes you need.");
  }
  if (cleanNote.length > 600) {
    throw new Error("The modification note must be 600 characters or fewer.");
  }

  await updateDoc(doc(db, PLAN_COLLECTION, planId), {
    status: "changes_requested",
    decidedAt: serverTimestamp(),
    modificationRequest: {
      note: cleanNote,
      requestedBy,
      requestedAt: serverTimestamp()
    }
  });
}

/* ── Request messages (conversation history) ───────────────────── */

const MAX_MESSAGE_LENGTH = 2000;

export function subscribeToMessages(planId, onMessages, onError) {
  if (!planId) return () => {};

  const messagesRef = collection(db, PLAN_COLLECTION, planId, MESSAGE_COLLECTION);
  const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          createdAt: data.createdAt?.toMillis
            ? data.createdAt.toMillis()
            : data.createdAt || null
        };
      });
      onMessages(messages);
    },
    (error) => {
      console.error("Error loading messages:", error);
      if (onError) onError(error);
    }
  );
}

/**
 * Send a message about a request.
 * When the sender is the customer, an admin notification is created too.
 */
export async function sendRequestMessage(planId, { text, sender }) {
  if (!planId) throw new Error("Missing request id.");

  const cleanText = String(text || "").trim();
  if (!cleanText) throw new Error("Message cannot be empty.");
  if (cleanText.length > MAX_MESSAGE_LENGTH) {
    throw new Error(`Messages are limited to ${MAX_MESSAGE_LENGTH} characters.`);
  }

  const senderRole = sender?.role || "customer";
  if (senderRole !== "admin" && senderRole !== "organizer" && senderRole !== "customer") {
    throw new Error("Invalid sender.");
  }

  const payload = {
    text: cleanText,
    senderId: sender?.id || "",
    senderName: sender?.name || "Guest",
    senderRole,
    createdAt: serverTimestamp()
  };

  const docRef = await addDoc(
    collection(db, PLAN_COLLECTION, planId, MESSAGE_COLLECTION),
    payload
  );

  // Customer replies notify the admin (Module 8).
  if (senderRole === "customer") {
    try {
      await createAdminNotification({
        type: "customer_message",
        planId,
        title: "Customer replied",
        body: `${payload.senderName} sent a message on a request.`,
        actorId: payload.senderId,
        actorName: payload.senderName
      });
    } catch (error) {
      // Never fail the message because the notification could not be written.
      console.warn("Admin notification failed:", error);
    }
  }

  return { id: docRef.id, ...payload };
}

/** Customer asks the admin to revisit the request → admin notification. */
export async function notifyModificationRequest(planId, sender, summary) {
  const cleanSummary = String(summary || "").trim().slice(0, 400);

  await createAdminNotification({
    type: "modification_request",
    planId,
    title: "Modification requested",
    body: cleanSummary
      ? `${sender?.name || "A customer"} requested changes: ${cleanSummary}`
      : `${sender?.name || "A customer"} requested changes to their request.`,
    actorId: sender?.id || "",
    actorName: sender?.name || ""
  });
}
