
import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// This function is for server-side use only.
export function initializeFirebase() {
  if (!getApps().length) {
    // This is the regular initialization for server components
    const firebaseApp = initializeApp(firebaseConfig);
    return {
      firebaseApp,
      firestore: getFirestore(firebaseApp),
    };
  }

  const app = getApp();
  return {
    firebaseApp: app,
    firestore: getFirestore(app),
  };
}
