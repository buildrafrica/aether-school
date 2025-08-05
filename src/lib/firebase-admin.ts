import { initializeApp, getApps, getApp, cert, App } from "firebase-admin/app";

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

function getFirebaseAdminApp(): App {
    if (getApps().length > 0) {
        return getApp();
    }
    
    if (!serviceAccount) {
      throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_KEY for Firebase Admin SDK");
    }

    return initializeApp({
        credential: cert(serviceAccount)
    });
}

export const app = getFirebaseAdminApp;
