// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "aether-studio-3h64a",
  appId: "1:359927596413:web:99ce82cb7cd06b37843814",
  storageBucket: "aether-studio-3h64a.firebasestorage.app",
  apiKey: "AIzaSyBd7h38Qsg_a4vp9IZiVlY6H9lv_9_9d5g",
  authDomain: "aether-studio-3h64a.firebaseapp.com",
  messagingSenderId: "359927596413",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
