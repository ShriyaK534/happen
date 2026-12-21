
import { db } from "../../firebase/config";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "firebase/firestore";

// Create a customer profile
export const createUserProfile = async (uid, userData) => {
  const userRef = doc(db, "users", uid);

  await setDoc(userRef, {
    uid,
    name: userData.name,
    email: userData.email,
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
