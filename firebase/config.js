
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC5Tw1SAi6M9ZNgQbTV13r8afBxTQHRVSM",
  authDomain: "happen-38171.firebaseapp.com",
  projectId: "happen-38171",
  storageBucket: "happen-38171.firebasestorage.app",
  messagingSenderId: "91598955190",
  appId: "1:91598955190:web:b46d8ba1bcd12c6eb6bc17"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Used only by the Inspiration Board reference uploader. If Firebase Storage
// is not enabled for this project, uploads fail with a clear, honest error
// (see src/services/storageService.js) instead of pretending to work.
export const storage = getStorage(app);

export default app;
