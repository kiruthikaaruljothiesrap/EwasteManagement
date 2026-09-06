"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminAuth = exports.getFirebaseAdmin = void 0;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
let firebaseAdminApp = null;
try {
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
        firebaseAdminApp = firebase_admin_1.default.initializeApp({
            credential: firebase_admin_1.default.credential.cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            }),
        });
        console.log('🔥 Firebase Admin SDK initialized successfully');
    }
    else {
        console.warn('⚠️ Firebase credentials missing in environment. Auth middleware will operate in fallback mode.');
    }
}
catch (error) {
    console.error('❌ Failed to initialize Firebase Admin SDK:', error);
}
const getFirebaseAdmin = () => firebaseAdminApp;
exports.getFirebaseAdmin = getFirebaseAdmin;
const adminAuth = () => (firebaseAdminApp ? firebase_admin_1.default.auth() : null);
exports.adminAuth = adminAuth;
