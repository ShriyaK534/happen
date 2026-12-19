import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyC5Tw1SAi6M9ZNgQbTV13r8afBxTQHRVSM",
    authDomain: "happen-38171.firebaseapp.com",
    projectId: "happen-38171",
    storageBucket: "happen-38171.firebasestorage.app",
    messagingSenderId: "91598955190",
    appId: "1:91598955190:web:b46d8ba1bcd12c6eb6bc17"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

export default app;