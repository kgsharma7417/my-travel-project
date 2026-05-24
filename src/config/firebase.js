// Firebase initialization (client SDK)
//
// IMPORTANT:
// - Replace the firebaseConfig placeholders with real values.
// - For production, also configure FCM Web Push (VAPID key) and the service worker.
//
// This file is created as a stub so the app can compile.

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

// Messaging only works in supported contexts (HTTPS, proper SW setup)
export const messaging = (() => {
  try {
    if (typeof window !== "undefined") return getMessaging(app);
  } catch {
    // Ignore if messaging is not supported
  }
  return null;
})();
