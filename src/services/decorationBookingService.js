import {
  collection,
  addDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../../firebase/config";
import { createAdminNotification } from "./notificationService";

/* ═══════════════════════════════════════════════════════════════════
 * Decoration Bookings — independent of event packages / PlanEvent.
 * Collection: decorationBookings/{bookingId}
 * Security: Firestore rules enforce owner-read / admin-decide; the
 * client never decides its own status or another customer's data.
 * ═══════════════════════════════════════════════════════════════════ */

const COLLECTION_NAME = "decorationBookings";

export const DECORATION_STATUSES = ["pending", "approved", "rejected"];

const clean = (v, max = 200) => String(v || "").trim().slice(0, max);

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const isPhone = (v) => /^[+]?[\d\s-]{7,15}$/.test(v);

/**
 * Validate the decoration booking form.
 * Returns { ok, error, value } — never throws.
 */
export function validateDecorationBooking(input = {}) {
  const name = clean(input.customerName, 120);
  if (!name) return { ok: false, error: "Please enter your name." };

  const email = clean(input.customerEmail, 160);
  if (!email || !isEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const phone = clean(input.customerPhone, 20);
  if (!phone || !isPhone(phone)) {
    return { ok: false, error: "Please enter a valid phone number (7–15 digits)." };
  }

  const eventDate = clean(input.eventDate, 40);
  if (!eventDate) return { ok: false, error: "Please choose your event date." };
  const chosen = new Date(`${eventDate}T00:00:00`);
  if (Number.isNaN(chosen.getTime())) {
    return { ok: false, error: "Please choose a valid event date." };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (chosen < today) {
    return { ok: false, error: "The event date cannot be in the past." };
  }

  const eventLocation = clean(input.eventLocation, 200);
  if (!eventLocation) return { ok: false, error: "Please enter the event location." };

  const guestCount = Number(input.guestCount);
  if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 100000) {
    return { ok: false, error: "Please enter a valid guest count." };
  }

  const additionalRequirements = clean(input.additionalRequirements, 600);

  if (!input.decorationId || !input.decorationName || !input.category) {
    return { ok: false, error: "Missing decoration selection. Please pick a decoration first." };
  }
  if (!["low", "moderate", "high"].includes(input.budgetLevel)) {
    return { ok: false, error: "Invalid budget level." };
  }

  return {
    ok: true,
    value: {
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      decorationId: clean(input.decorationId, 120),
      decorationName: clean(input.decorationName, 160),
      category: clean(input.category, 80),
      budgetLevel: input.budgetLevel,
      estimatedPrice: Math.max(0, Math.round(Number(input.estimatedPrice) || 0)),
      eventDate,
      eventLocation,
      guestCount: Math.round(guestCount),
      additionalRequirements
    }
  };
}

/**
 * Create a decoration booking. Always status "pending" — the customer
 * can never approve their own booking (enforced by rules too).
 */
export async function createDecorationBooking({ user, booking }) {
  if (!user?.id) throw new Error("You must be signed in to book a decoration.");

  const validated = validateDecorationBooking({
    ...booking,
    customerName: booking?.customerName || user.name,
    customerEmail: booking?.customerEmail || user.email
  });
  if (!validated.ok) throw new Error(validated.error);

  const payload = {
    ...validated.value,
    customerId: user.id,
    status: "pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  const ref = await addDoc(collection(db, COLLECTION_NAME), payload);

  // Admin inbox alert — never fails the booking if it cannot be written.
  try {
    await createAdminNotification({
      type: "new_decoration_booking",
      planId: ref.id,
      title: "New decoration booking",
      body: `${payload.customerName} requested ${payload.decorationName} (${payload.category}).`,
      actorId: user.id,
      actorName: payload.customerName
    });
  } catch (error) {
    console.warn("Admin notification for decoration booking failed:", error);
  }

  return { id: ref.id, ...payload };
}

/** Live stream of ONE customer's decoration bookings. */
export function subscribeUserBookings(uid, onBookings, onError) {
  if (!uid) return () => {};

  // Only a single-field filter here (no orderBy) so the query needs
  // no composite index — sorting happens client-side below.
  const q = query(
    collection(db, COLLECTION_NAME),
    where("customerId", "==", uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => normalize(d));
      items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      onBookings(items);
    },
    (error) => {
      console.error("Error loading decoration bookings:", error);
      if (onError) onError(error);
    }
  );
}

/** Live stream of ALL decoration bookings (admin only — rules enforce). */
export function subscribeAllDecorationBookings(onBookings, onError) {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onBookings(snapshot.docs.map((d) => normalize(d)));
    },
    (error) => {
      console.error("Error loading decoration bookings:", error);
      if (onError) onError(error);
    }
  );
}

/** Admin approves or rejects. Customers can never call this (rules). */
export async function setDecorationBookingStatus(bookingId, status, decidedBy = {}) {
  if (!bookingId) throw new Error("Missing booking id.");
  if (!DECORATION_STATUSES.includes(status) || status === "pending") {
    throw new Error("Invalid booking status.");
  }

  await updateDoc(doc(db, COLLECTION_NAME, bookingId), {
    status,
    decidedAt: serverTimestamp(),
    decidedBy: clean(decidedBy.id, 128) || "",
    decidedByName: clean(decidedBy.name, 120) || "",
    updatedAt: serverTimestamp()
  });
}

function normalize(snapshotDoc) {
  const data = snapshotDoc.data();
  const millis = (ts) => (ts?.toMillis ? ts.toMillis() : ts || null);
  return {
    id: snapshotDoc.id,
    ...data,
    createdAt: millis(data.createdAt),
    updatedAt: millis(data.updatedAt),
    decidedAt: millis(data.decidedAt)
  };
}
