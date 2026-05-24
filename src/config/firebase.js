// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyALKK5NFaqKtNhmI5cT03I8GsfEfgRxzxw",
  authDomain: "sree-admin.firebaseapp.com",
  projectId: "sree-admin",
  storageBucket: "sree-admin.firebasestorage.app",
  messagingSenderId: "107881941792",
  appId: "1:107881941792:web:42fb2b916b94e312cba545",
  measurementId: "G-G2MQ4EM610"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);