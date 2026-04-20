// ─── FIREBASE CONFIGURATION ────────────────────────────────────
// Replace these values with your own Firebase project config.
// Get them from: Firebase Console → Project Settings → Your Apps
// The app runs in DEMO MODE (mock data) when these are placeholders.

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth }       from 'firebase/auth';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY            || 'DEMO',
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN        || 'demo.firebaseapp.com',
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID         || 'cartel-demo',
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET     || 'cartel-demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID|| '000000000000',
  appId:             import.meta.env.VITE_FIREBASE_APP_ID             || '1:000:web:000',
};

export const IS_DEMO = firebaseConfig.apiKey === 'DEMO';

let app, db, auth;

if (!IS_DEMO) {
  app  = initializeApp(firebaseConfig);
  db   = getFirestore(app);
  auth = getAuth(app);
}

export { db, auth };
