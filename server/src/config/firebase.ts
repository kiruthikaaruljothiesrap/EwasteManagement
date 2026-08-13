import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

let firebaseAdminApp: admin.app.App | null = null;

try {
  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    firebaseAdminApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    });
    console.log('🔥 Firebase Admin SDK initialized successfully');
  } else {
    console.warn('⚠️ Firebase credentials missing in environment. Auth middleware will operate in fallback mode.');
  }
} catch (error) {
  console.error('❌ Failed to initialize Firebase Admin SDK:', error);
}

export const getFirebaseAdmin = () => firebaseAdminApp;
export const adminAuth = () => (firebaseAdminApp ? admin.auth() : null);
