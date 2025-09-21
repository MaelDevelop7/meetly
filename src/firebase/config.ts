import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCQwzxq8CSsif_9C5lBveqAPh5BSfiEYEI",
  authDomain: "meetly-2025.firebaseapp.com",
  projectId: "meetly-2025",
  storageBucket: "meetly-2025.firebasestorage.app",
  messagingSenderId: "354216093792",
  appId: "1:354216093792:web:fb10095be69a09de6fbb05",
  measurementId: "G-KJ3D3J87DW"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
