import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoKeyForEcoLoopEwastePlatform2026',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'ecoloop-ewaste.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'ecoloop-ewaste',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'ecoloop-ewaste.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '987654321012',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:987654321012:web:demo123456789',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const storage = getStorage(app);
export default app;
