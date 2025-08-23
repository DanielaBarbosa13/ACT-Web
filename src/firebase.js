// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZq4J23PijgTLuCuwEnEuP9Br-0nbCKwo",
  authDomain: "act-web-project.firebaseapp.com",
  projectId: "act-web-project",
  storageBucket: "act-web-project.firebasestorage.app",
  messagingSenderId: "251143188515",
  appId: "1:251143188515:web:625a6d26635b1dbdfb8196"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);