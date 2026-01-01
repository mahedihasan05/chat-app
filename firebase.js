import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCh5k7vBLgh57cIjPZzUNhqB0oWRz92L4o",
  authDomain: "chat-app-61109.firebaseapp.com",
  projectId: "chat-app-61109",
  storageBucket: "chat-app-61109.firebasestorage.app",
  messagingSenderId: "82335904442",
  appId: "1:82335904442:web:0b1e38446329b614560883"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
