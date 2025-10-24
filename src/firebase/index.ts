'use client';

import { FirebaseOptions, initializeApp, getApps } from 'firebase/app';
import { Auth, getAuth, connectAuthEmulator } from 'firebase/auth';
import {
  Firestore,
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';

let app;
const firebaseConfig: FirebaseOptions = process.env.NEXT_PUBLIC_FIREBASE_CONFIG
  ? JSON.parse(process.env.NEXT_PUBLIC_FIREBASE_CONFIG)
  : {};

if (getApps().length === 0 && firebaseConfig.projectId) {
  app = initializeApp(firebaseConfig);
}

const firestore: Firestore = getFirestore();
const auth: Auth = getAuth();

if (process.env.NEXT_PUBLIC_EMULATOR_HOST) {
  // We don't have this set, but it's good to keep it here for local development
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
