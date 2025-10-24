'use client';

import {FirebaseOptions, initializeApp, getApps} from 'firebase/app';
import {Auth, getAuth, connectAuthEmulator} from 'firebase/auth';
import {
  Firestore,
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';

let app;
const firebaseConfig: FirebaseOptions = JSON.parse(
  process.env.NEXT_PUBLIC_FIREBASE_CONFIG || '{}'
);

if (getApps().length === 0) {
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
    {disableWarnings: true}
  );
}

export {app, auth, firestore};