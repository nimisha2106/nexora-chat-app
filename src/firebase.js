import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzNKsWSbeLYz7FbnfGrx-XG9Dv-4Ivcxk",
  authDomain: "nexora--the-chatapp.firebaseapp.com",
  projectId: "nexora--the-chatapp",
  storageBucket: "nexora--the-chatapp.firebasestorage.app",
  messagingSenderId: "490318359766",
  appId: "1:490318359766:web:2115e81adedd6995566d77",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app); 
export default app;