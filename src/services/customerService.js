
import {
  collection,
  doc,
  onSnapshot
} from "firebase/firestore";

import { db } from "../../firebase/config";

const USERS_COLLECTION = "users";

const stripProfile = (data) => {
  if (!data) return null;

  // Only expose safe fields — never anything authentication related.
  const {
    uid = "",
    name = "",
    email = "",
    role = "customer",
    createdAt = null
  } = data;

  return {
    uid,
    name,
    email,
    role,
    createdAt: createdAt?.toMillis ? createdAt.toMillis() : createdAt
  };
};

/** Live list of registered customers (admin only — enforced by rules). */
export function subscribeCustomers(onCustomers, onError) {
  return onSnapshot(
    collection(db, USERS_COLLECTION),
    (snapshot) => {
      const customers = snapshot.docs
        .map((d) => stripProfile(d.data()))
        .filter(Boolean);

      customers.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      onCustomers(customers);
    },
    (error) => {
      console.error("Error loading customers:", error);
      if (onError) onError(error);
    }
  );
}

/** Live stream of a single customer profile. */
export function subscribeCustomer(uid, onCustomer, onError) {
  if (!uid) return () => {};

  return onSnapshot(
    doc(db, USERS_COLLECTION, uid),
    (snapshot) => {
      onCustomer(snapshot.exists() ? stripProfile(snapshot.data()) : null);
    },
    (error) => {
      console.error("Error loading customer:", error);
      if (onError) onError(error);
    }
  );
}
