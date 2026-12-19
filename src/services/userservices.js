import { db } from "../../firebase/config";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "firebase/firestore";

// Create a user profile
export const createUserProfile = async (uid, userData) => {
  await setDoc(doc(db, "users", uid), {
    ...userData,
    role: "customer",
    createdAt: serverTimestamp()
  });
};

// Get a user profile
export const getUserProfile = async (uid) => {
  const userRef = doc(db, "users", uid);
  const userSnapshot = await getDoc(userRef);

  if (userSnapshot.exists()) {
    return userSnapshot.data();
  }

  return null;
};