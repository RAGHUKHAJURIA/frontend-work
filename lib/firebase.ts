// Firebase configuration — replace with real values when ready.
// The app runs in mock mode if these are not set.

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY            || '',
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN        || '',
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID         || '',
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET     || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID|| '',
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID             || '',
};

// Only initialise Firebase if an API key is present
let app: import('firebase/app').FirebaseApp;
let auth: import('firebase/auth').Auth;
let db: import('firebase/firestore').Firestore;
let storage: import('firebase/storage').FirebaseStorage;

if (firebaseConfig.apiKey) {
  const { initializeApp, getApps, getApp } = require('firebase/app');
  const { getAuth }       = require('firebase/auth');
  const { getFirestore }  = require('firebase/firestore');
  const { getStorage }    = require('firebase/storage');

  app     = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  auth    = getAuth(app);
  db      = getFirestore(app);
  storage = getStorage(app);
} else {
  // Provide stubs so dynamic imports don't throw at module level
  app     = {} as any;
  auth    = {} as any;
  db      = {} as any;
  storage = {} as any;
}

export { app, auth, db, storage };
