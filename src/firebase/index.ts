'use client';

import { FirebaseOptions, initializeApp, getApps } from 'firebase/app';
import { Auth, getAuth, connectAuthEmulator } from 'firebase/auth';
import {
  Firestore,
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';

let app;
let firebaseConfig: FirebaseOptions = {};

if (process.env.NEXT_PUBLIC_FIREBASE_CONFIG) {
  try {
    const raw = process.env.NEXT_PUBLIC_FIREBASE_CONFIG.trim();

    // detect if it’s double-stringified
    const parsed =
      raw.startsWith('"') && raw.endsWith('"')
        ? JSON.parse(JSON.parse(raw))
        : JSON.parse(raw);

    firebaseConfig = parsed;
  } catch (err) {
    console.error('Invalid Firebase config:', err, process.env.NEXT_PUBLIC_FIREBASE_CONFIG);
  }
}

if (getApps().length === 0 && firebaseConfig.projectId) {
  app = initializeApp(firebaseConfig);
}

const firestore: Firestore = getFirestore();
const auth: Auth = getAuth();

if (process.env.NEXT_PUBLIC_EMULATOR_HOST) {
  connectFirestoreEmulator(
    firestore,
    process.env.NEXT_PUBLIC_EMULATOR_HOST,
    8080
  );
  connectAuthEmulator(
    auth,
    `http://${process.env.NEXT_PUBLIC_EMULATOR_HOST}:9099`,
    { disableWarnings: true }
  );
}

export { app, auth, firestore };
